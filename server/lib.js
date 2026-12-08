'use strict';
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { promisify } = require('node:util');
const scrypt = promisify(crypto.scrypt);

class ApiError extends Error {
  constructor(status, code, message, extra) { super(message || code); this.status = status; this.code = code; this.extra = extra; }
}
const now = () => Date.now();
const rid = (n = 16) => crypto.randomBytes(n).toString('base64url');
const sha256 = s => crypto.createHash('sha256').update(String(s)).digest('hex');

/* ---------- Pepper (server sirli kaliti): DB oqib ketsa ham PIN/parolni terib bo‘lmasin ---------- */
let PEPPER = null;
function loadPepper(dataDir) {
  if (process.env.SECRET_PEPPER) { PEPPER = Buffer.from(process.env.SECRET_PEPPER); return 'env'; }
  const f = path.join(dataDir, '.pepper');
  try { PEPPER = fs.readFileSync(f); return 'file'; } catch (e) { /* yangi */ }
  PEPPER = crypto.randomBytes(32);
  try { fs.mkdirSync(dataDir, { recursive: true }); fs.writeFileSync(f, PEPPER, { mode: 0o600 }); } catch (e) { /* xotirada */ }
  return 'generated';
}
const prep = secret => crypto.createHmac('sha256', PEPPER).update(String(secret)).digest();
async function hashSecret(secret) {
  const salt = crypto.randomBytes(16);
  const key = await scrypt(prep(secret), salt, 32, { N: 16384, r: 8, p: 1 });
  return 's1$' + salt.toString('base64') + '$' + key.toString('base64');
}
const DUMMY = { v: null };
async function verifySecret(secret, stored) {
  if (!stored || !String(stored).startsWith('s1$')) {
    if (!DUMMY.v) DUMMY.v = await hashSecret('dummy');
    await verifySecret(secret, DUMMY.v); return false; // vaqt farqini yashirish
  }
  const [, s, k] = stored.split('$');
  const key = await scrypt(prep(secret), Buffer.from(s, 'base64'), 32, { N: 16384, r: 8, p: 1 });
  const exp = Buffer.from(k, 'base64');
  return exp.length === key.length && crypto.timingSafeEqual(exp, key);
}

/* ---------- Tekshiruvlar ---------- */
function normPhone(v) {
  let d = String(v == null ? '' : v).replace(/\D/g, '');
  if (d.length === 9) d = '998' + d;
  return /^998\d{9}$/.test(d) ? '+' + d : null;
}
const EMAIL_RE = /^[a-z0-9._%+-]{1,64}@[a-z0-9.-]{1,190}\.[a-z]{2,24}$/;
function normEmail(v) { const e = String(v == null ? '' : v).trim().toLowerCase(); return e.length <= 254 && EMAIL_RE.test(e) ? e : null; }
function cleanStr(v, max, min = 0) {
  if (v == null) v = '';
  if (typeof v !== 'string') throw new ApiError(400, 'BAD_INPUT', 'Noto‘g‘ri qiymat');
  const s = v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
  if (s.length > max) throw new ApiError(400, 'TOO_LONG', 'Matn juda uzun');
  if (s.length < min) throw new ApiError(400, 'TOO_SHORT', 'Matn juda qisqa');
  return s;
}
function intIn(v, min, max, label) {
  const n = typeof v === 'string' && v.trim() !== '' ? Number(v) : v;
  if (typeof n !== 'number' || !Number.isFinite(n) || Math.floor(n) !== n || n < min || n > max) throw new ApiError(400, 'BAD_INPUT', (label || 'Son') + ' noto‘g‘ri');
  return n;
}
function numIn(v, min, max, label) {
  const n = typeof v === 'string' && v.trim() !== '' ? Number(v) : v;
  if (typeof n !== 'number' || !Number.isFinite(n) || n < min || n > max) throw new ApiError(400, 'BAD_INPUT', (label || 'Son') + ' noto‘g‘ri');
  return n;
}
const IMG_RE = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
const IMG_MAX = 450000;
function cleanImg(v) {
  if (v == null || v === '') return '';
  if (typeof v !== 'string' || v.length > IMG_MAX) throw new ApiError(400, 'BAD_IMAGE', 'Rasm juda katta (maks ~330 KB)');
  if (IMG_RE.test(v) || /^https:\/\/[^\s"'<>]{4,2000}$/.test(v)) return v;
  throw new ApiError(400, 'BAD_IMAGE', 'Rasm formati noto‘g‘ri');
}
const haversine = (a, b, c, d) => { const R = 6371, r = x => x * Math.PI / 180, dl = r(c - a), dg = r(d - b); const x = Math.sin(dl / 2) ** 2 + Math.cos(r(a)) * Math.cos(r(c)) * Math.sin(dg / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
const maskPhone = p => p ? String(p).replace(/\d(?=\d{3})/g, '*') : '';

/* ---------- Tezlik cheklovi (rate limit) ---------- */
const buckets = new Map();
function hit(key, max, windowMs) {
  const t = now(); let b = buckets.get(key);
  if (!b || b.reset <= t) { b = { n: 0, reset: t + windowMs }; buckets.set(key, b); }
  b.n++;
  return b.n <= max ? 0 : Math.max(1, Math.ceil((b.reset - t) / 1000));
}
const rlTimer = setInterval(() => { const t = now(); for (const [k, b] of buckets) if (b.reset <= t) buckets.delete(k); }, 60000);
rlTimer.unref();

/* ---------- Log ---------- */
let errSink = null;
const setErrSink = f => { errSink = f; };
function log(level, msg, meta) {
  const line = JSON.stringify(Object.assign({ t: new Date().toISOString(), level, msg }, meta || {}));
  (level === 'error' ? process.stderr : process.stdout).write(line + '\n');
  if (level === 'error' && errSink) { try { errSink(msg, meta); } catch (e) { /* log yozilmadi */ } }
}

module.exports = { ApiError, now, rid, sha256, loadPepper, hashSecret, verifySecret, normPhone, normEmail, cleanStr, intIn, numIn, cleanImg, haversine, maskPhone, hit, log, setErrSink };
