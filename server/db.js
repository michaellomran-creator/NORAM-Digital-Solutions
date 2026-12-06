import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

const dbPath = process.env.DB_PATH || path.resolve(process.cwd(), 'data', 'noram.db');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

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
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_inquiries_email_created ON contact_inquiries (email, created_at);
`);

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
    user_agent
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const recentDuplicateStmt = db.prepare(`
  SELECT id FROM contact_inquiries
  WHERE email = ? AND project_details = ? AND datetime(created_at) >= datetime('now', '-2 minutes')
  LIMIT 1
`);

export function findRecentDuplicate(email, projectDetails) {
  return recentDuplicateStmt.get(email.toLowerCase(), projectDetails);
}

export function insertInquiry(data) {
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
}
