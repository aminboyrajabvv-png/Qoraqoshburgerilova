'use strict';
/* SQLite zaxira nusxasi: `node server/backup.js [maqsad_papka]`
   VACUUM INTO — server ishlab turganda ham izchil (consistent) nusxa beradi.
   Cron/Render Cron Job orqali kuniga 1 marta ishga tushiring va nusxani serverdan tashqariga (S3, Drive, boshqa disk) ko'chiring. */
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const dataDir = process.env.DATA_DIR || path.join(__dirname, 'data');
const dbFile = process.env.DB_PATH || path.join(dataDir, 'app.db');
const outDir = path.resolve(process.argv[2] || process.env.BACKUP_DIR || path.join(dataDir, 'backups'));
const keep = parseInt(process.env.BACKUP_KEEP || '14', 10) || 14;

function backup() {
  if (!fs.existsSync(dbFile)) throw new Error('Baza topilmadi: ' + dbFile);
  fs.mkdirSync(outDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:T]/g, '-').slice(0, 19);
  const out = path.join(outDir, `app-${stamp}.db`);
  const db = new DatabaseSync(dbFile);
  try {
    db.exec('PRAGMA busy_timeout=5000');
    db.exec(`VACUUM INTO '${out.replace(/'/g, "''")}'`);
  } finally { db.close(); }
  const chk = new DatabaseSync(out, { readOnly: true });
  try { const r = chk.prepare('PRAGMA integrity_check').get(); if (Object.values(r)[0] !== 'ok') throw new Error('Nusxa buzilgan: ' + JSON.stringify(r)); } finally { chk.close(); }
  const old = fs.readdirSync(outDir).filter(f => /^app-.*\.db$/.test(f)).sort().slice(0, -keep);
  for (const f of old) fs.unlinkSync(path.join(outDir, f));
  return out;
}

if (require.main === module) {
  try { console.log('Zaxira tayyor:', backup()); } catch (e) { console.error('Zaxira xatosi:', e.message); process.exit(1); }
}
module.exports = { backup };
