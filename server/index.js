import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import nodemailer from 'nodemailer';
import { findRecentDuplicate, insertInquiry } from './db.js';
import { validateContactPayload } from './validation.js';

const app = express();
const PORT = Number(process.env.PORT) || 3001;

// Basic sliding-window rate limiter per IP (no external dependency required)
const rateBuckets = new Map();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

function isRateLimited(ipHash) {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ipHash) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ipHash, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ipHash, timestamps);
  return false;
}

function hashIp(ip) {
  return crypto.createHash('sha256').update(String(ip || 'unknown')).digest('hex').slice(0, 16);
}

async function sendEmailNotification(inquiryId, data) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL;

  if (!host || !user || !pass || !recipient) {
    return { sent: false, reason: 'SMTP not configured' };
  }

  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM || user,
    to: recipient,
    replyTo: data.email,
    subject: `[NORAM Inquiry #${inquiryId}] ${data.serviceOfInterest} — ${data.fullName}`,
    text: [
      `New Project Inquiry (#${inquiryId})`,
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Organization: ${data.organization || 'Not provided'}`,
      `Phone: ${data.phone || 'Not provided'}`,
      `Service of Interest: ${data.serviceOfInterest}`,
      `Project Budget: ${data.projectBudget || 'Not specified'}`,
      '',
      'Project Details:',
      data.projectDetails,
    ].join('\n'),
  });

  return { sent: true };
}

app.disable('x-powered-by');
app.use(express.json({ limit: '32kb' }));

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'noram-api' });
});

app.post('/api/contact', async (req, res) => {
  try {
    const clientIp = req.headers['x-forwarded-for']?.toString().split(',')[0]?.trim() || req.socket.remoteAddress;
    const ipHash = hashIp(clientIp);

    if (isRateLimited(ipHash)) {
      return res.status(429).json({
        ok: false,
        message: 'Too many submissions from your network. Please wait a few minutes before trying again.',
      });
    }

    const validation = validateContactPayload(req.body);
    if (validation.isSpam) {
      // Return generic 400 without revealing spam heuristics
      return res.status(400).json({
        ok: false,
        message: 'Unable to process this request.',
      });
    }

    if (!validation.valid || !validation.data) {
      return res.status(400).json({
        ok: false,
        message: 'Please review the highlighted fields and try again.',
        errors: validation.errors,
      });
    }

    const duplicate = findRecentDuplicate(validation.data.email, validation.data.projectDetails);
    if (duplicate) {
      return res.status(409).json({
        ok: false,
        message: 'We already received this inquiry moments ago. Thank you for your patience.',
      });
    }

    const inquiryId = insertInquiry({
      ...validation.data,
      ipHash,
      userAgent: String(req.headers['user-agent'] || '').slice(0, 240),
    });

    try {
      await sendEmailNotification(inquiryId, validation.data);
    } catch (emailErr) {
      console.error('Inquiry saved to database, but email notification failed:', emailErr?.message);
    }

    return res.status(201).json({
      ok: true,
      id: inquiryId,
      message: 'Your inquiry has been received. Our team will review your details and follow up with you shortly.',
    });
  } catch (err) {
    console.error('Contact endpoint error:', err);
    return res.status(500).json({
      ok: false,
      message: 'Something went wrong while submitting your inquiry. Please try again later.',
    });
  }
});

// Serve static production build when dist/ exists and not running API-only dev mode
const distDir = path.resolve(process.cwd(), 'dist');
if (process.env.NODE_ENV === 'production' && fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`NORAM API server listening on http://localhost:${PORT}`);
});
