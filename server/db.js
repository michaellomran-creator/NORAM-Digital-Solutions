import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

export function createInquiryStore(customDbPath) {
  const dbPath =
    customDbPath || process.env.DB_PATH || path.resolve(process.cwd(), 'data', 'noram.db');
  const dbDir = path.dirname(dbPath);
  fs.mkdirSync(dbDir, { recursive: true });
  try {
    fs.accessSync(dbDir, fs.constants.W_OK);
  } catch {
    throw new Error(`SQLite database directory is not writable: ${dbDir}`);
  }

  const db = new DatabaseSync(dbPath);

  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS contact_inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      organization TEXT,
      phone TEXT,
      service_of_interest TEXT NOT NULL,
      project_budget TEXT,
      project_details TEXT NOT NULL,
      ip_hash TEXT,
      user_agent TEXT,
      email_status TEXT NOT NULL DEFAULT 'pending',
      email_sent_at TEXT,
      email_error TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_inquiries_email_created ON contact_inquiries (email, created_at);
  `);

  // Safe migration for pre-existing databases created before email delivery tracking columns
  const existingColumns = new Set(
    db.prepare('PRAGMA table_info(contact_inquiries)').all().map((col) => col.name)
  );
  if (!existingColumns.has('email_status')) {
    db.exec("ALTER TABLE contact_inquiries ADD COLUMN email_status TEXT NOT NULL DEFAULT 'pending'");
  }
  if (!existingColumns.has('email_sent_at')) {
    db.exec('ALTER TABLE contact_inquiries ADD COLUMN email_sent_at TEXT');
  }
  if (!existingColumns.has('email_error')) {
    db.exec('ALTER TABLE contact_inquiries ADD COLUMN email_error TEXT');
  }

  const insertStmt = db.prepare(`
    INSERT INTO contact_inquiries (
      full_name,
      email,
      organization,
      phone,
      service_of_interest,
      project_budget,
      project_details,
      ip_hash,
      user_agent,
      email_status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
  `);

  const recentSentStmt = db.prepare(`
    SELECT id, email_status FROM contact_inquiries
    WHERE email = ? AND project_details = ? AND email_status = 'sent'
      AND datetime(created_at) >= datetime('now', '-2 minutes')
    ORDER BY id DESC
    LIMIT 1
  `);

  const recentPendingOrFailedStmt = db.prepare(`
    SELECT id, email_status FROM contact_inquiries
    WHERE email = ? AND project_details = ? AND email_status != 'sent'
      AND datetime(created_at) >= datetime('now', '-15 minutes')
    ORDER BY id DESC
    LIMIT 1
  `);

  const markSentStmt = db.prepare(`
    UPDATE contact_inquiries
    SET email_status = 'sent',
        email_sent_at = datetime('now'),
        email_error = NULL
    WHERE id = ?
  `);

  const markFailedStmt = db.prepare(`
    UPDATE contact_inquiries
    SET email_status = 'failed',
        email_error = ?
    WHERE id = ?
  `);

  const getByIdStmt = db.prepare(`
    SELECT * FROM contact_inquiries WHERE id = ? LIMIT 1
  `);

  return {
    findRecentSentDuplicate(email, projectDetails) {
      return recentSentStmt.get(email.toLowerCase(), projectDetails);
    },
    findRecentRetryableInquiry(email, projectDetails) {
      return recentPendingOrFailedStmt.get(email.toLowerCase(), projectDetails);
    },
    insertInquiry(data) {
      const result = insertStmt.run(
        data.fullName,
        data.email.toLowerCase(),
        data.organization || null,
        data.phone || null,
        data.serviceOfInterest,
        data.projectBudget || null,
        data.projectDetails,
        data.ipHash || null,
        data.userAgent || null
      );
      return Number(result.lastInsertRowid);
    },
    markEmailSent(id) {
      markSentStmt.run(id);
    },
    markEmailFailed(id, errorMessage) {
      markFailedStmt.run(String(errorMessage || 'Unknown delivery error').slice(0, 500), id);
    },
    getInquiryById(id) {
      return getByIdStmt.get(id);
    },
    close() {
      db.close();
    },
  };
}
