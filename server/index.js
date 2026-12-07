import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createInquiryStore } from './db.js';
import { sanitizeSmtpError, sendInquiryEmail } from './email.js';
import { validateContactPayload } from './validation.js';

// Load local .env automatically when present (never fails if absent)
const envPath = path.resolve(process.cwd(), '.env');
if (fs.existsSync(envPath) && typeof process.loadEnvFile === 'function') {
  try {
    process.loadEnvFile(envPath);
  } catch {
    // Ignore malformed or unreadable .env; runtime environment variables still apply
  }
}

const SUCCESS_MESSAGE =
  "Thank you for contacting NORAM DIGITAL SOLUTIONS. Your project inquiry has been successfully submitted. We'll be in touch soon.";
const DELIVERY_FAILURE_MESSAGE =
  "We couldn't deliver your inquiry right now. Please try again in a moment.";

const DEFAULT_ALLOWED_ORIGINS = [
  'https://noramdigitalsolutions.vercel.app',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

export function resolveAllowedOrigins(env = process.env) {
  const raw = (env.ALLOWED_ORIGINS || '').trim();
  const candidates = raw
    ? raw.split(',')
    : DEFAULT_ALLOWED_ORIGINS;

  const allowed = new Set();
  for (const item of candidates) {
    const normalized = item.trim().replace(/\/+$/, '');
    if (normalized && normalized !== '*') {
      allowed.add(normalized);
    }
  }
  return allowed;
}

function hashIp(ip) {
  return crypto.createHash('sha256').update(String(ip || 'unknown')).digest('hex').slice(0, 16);
}

export function createApp({
  store = createInquiryStore(),
  emailSender = sendInquiryEmail,
  allowedOrigins = resolveAllowedOrigins(),
  rateLimitMax = 5,
  rateWindowMs = 15 * 60 * 1000,
} = {}) {
  const app = express();
  const rateBuckets = new Map();

  function isRateLimited(ipHash) {
    const now = Date.now();
    const timestamps = (rateBuckets.get(ipHash) || []).filter((ts) => now - ts < rateWindowMs);
    if (timestamps.length >= rateLimitMax) {
      rateBuckets.set(ipHash, timestamps);
      return true;
    }
    timestamps.push(now);
    rateBuckets.set(ipHash, timestamps);
    return false;
  }

  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

    const rawOrigin = req.headers.origin;
    if (rawOrigin) {
      const normalizedOrigin = String(rawOrigin).trim().replace(/\/+$/, '');
      if (allowedOrigins.has(normalizedOrigin)) {
        res.setHeader('Access-Control-Allow-Origin', normalizedOrigin);
        res.setHeader('Vary', 'Origin');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
        res.setHeader('Access-Control-Max-Age', '86400');

        if (req.method === 'OPTIONS') {
          return res.status(204).end();
        }
      } else if (req.method === 'OPTIONS' || req.path.startsWith('/api/')) {
        return res.status(403).json({
          ok: false,
          message: 'Origin not allowed.',
        });
      }
    }

    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'noram-api' });
  });

  app.post('/api/contact', async (req, res) => {
    try {
      const clientIp =
        req.headers['x-forwarded-for']?.toString().split(',')[0]?.trim() ||
        req.socket.remoteAddress;
      const ipHash = hashIp(clientIp);

      if (isRateLimited(ipHash)) {
        return res.status(429).json({
          ok: false,
          message:
            'Too many submissions from your network. Please wait a few minutes before trying again.',
        });
      }

      const validation = validateContactPayload(req.body);
      if (validation.isSpam) {
        console.warn('Contact request rejected by honeypot filter.');
        // Return generic 400 without revealing spam heuristics
        return res.status(400).json({
          ok: false,
          message: 'Unable to process this request.',
        });
      }

      if (!validation.valid || !validation.data) {
        console.warn(
          'Contact request failed validation:',
          Object.keys(validation.errors || {}).join(', ')
        );
        return res.status(400).json({
          ok: false,
          message: 'Please review the highlighted fields and try again.',
          errors: validation.errors,
        });
      }

      // Prevent duplicate email notifications for already-delivered inquiries
      const recentSent = store.findRecentSentDuplicate(
        validation.data.email,
        validation.data.projectDetails
      );
      if (recentSent) {
        return res.status(409).json({
          ok: false,
          message: 'We already received this inquiry moments ago. Thank you for your patience.',
        });
      }

      // Reuse an existing failed/pending inquiry on safe retry instead of duplicating rows
      const retryable = store.findRecentRetryableInquiry(
        validation.data.email,
        validation.data.projectDetails
      );

      const inquiryId = retryable
        ? retryable.id
        : store.insertInquiry({
            ...validation.data,
            ipHash,
            userAgent: String(req.headers['user-agent'] || '').slice(0, 240),
          });

      try {
        await emailSender({ inquiryId, data: validation.data });
        store.markEmailSent(inquiryId);
      } catch (emailErr) {
        const safeErr = sanitizeSmtpError(emailErr);
        store.markEmailFailed(inquiryId, safeErr);
        console.error(`Inquiry #${inquiryId} saved to SQLite, but SMTP delivery failed: ${safeErr}`);

        return res.status(503).json({
          ok: false,
          message: DELIVERY_FAILURE_MESSAGE,
        });
      }

      return res.status(201).json({
        ok: true,
        id: inquiryId,
        message: SUCCESS_MESSAGE,
      });
    } catch (err) {
      console.error('Contact endpoint error:', err?.message || 'Unexpected error');
      return res.status(500).json({
        ok: false,
        message: DELIVERY_FAILURE_MESSAGE,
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

  return app;
}

const isMainModule =
  process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMainModule) {
  const PORT = Number(process.env.PORT) || 3001;
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`NORAM API server listening on http://localhost:${PORT}`);
  });
}
