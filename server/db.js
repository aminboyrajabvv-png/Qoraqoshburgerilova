'use strict';
const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');
const { MENU, DEFAULT_SETTINGS, DEFAULT_INVENTORY } = require('./defaults');
const { rid, now } = require('./lib');

const SCHEMA = `
CREATE TABLE users(
  id TEXT PRIMARY KEY, email TEXT UNIQUE, phone TEXT UNIQUE, name TEXT NOT NULL DEFAULT '',
  pass_hash TEXT, pin_hash TEXT,
  role TEXT NOT NULL DEFAULT 'customer' CHECK(role IN ('customer','admin')),
  ref_code TEXT UNIQUE NOT NULL, referred_by TEXT,
  bonus_balance INTEGER NOT NULL DEFAULT 0, cashback_used INTEGER NOT NULL DEFAULT 0, free_claimed INTEGER NOT NULL DEFAULT 0,
  lang TEXT NOT NULL DEFAULT 'uz', login_method TEXT,
  created_at INTEGER NOT NULL, last_login_at INTEGER,
  fail_count INTEGER NOT NULL DEFAULT 0, locked_until INTEGER NOT NULL DEFAULT 0, deleted_at INTEGER
);
CREATE TABLE sessions(
  token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL, ua TEXT
);
CREATE INDEX sessions_user ON sessions(user_id);
CREATE TABLE products(
  id TEXT PRIMARY KEY, cat TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL CHECK(price >= 0),
  cost INTEGER NOT NULL DEFAULT 0, descr TEXT NOT NULL DEFAULT '', ing TEXT NOT NULL DEFAULT '', img TEXT NOT NULL DEFAULT '',
  active INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0, updated_at INTEGER
);
CREATE TABLE settings(key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE orders(
  id TEXT PRIMARY KEY, user_id TEXT REFERENCES users(id) ON DELETE SET NULL, idem_key TEXT,
  status TEXT NOT NULL, delivery_type TEXT NOT NULL, payment TEXT NOT NULL,
  name TEXT, phone TEXT, address TEXT, lat REAL, lng REAL, distance_km REAL NOT NULL DEFAULT 0, note TEXT,
  subtotal INTEGER NOT NULL, bonus_used INTEGER NOT NULL DEFAULT 0, delivery_fee INTEGER NOT NULL DEFAULT 0, total INTEGER NOT NULL,
  free_qty INTEGER NOT NULL DEFAULT 0, cashback INTEGER NOT NULL DEFAULT 0, ref_code TEXT,
  created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, tg_status TEXT,
  UNIQUE(user_id, idem_key)
);
CREATE INDEX orders_created ON orders(created_at);
CREATE INDEX orders_user ON orders(user_id, created_at);
CREATE TABLE order_items(
  id INTEGER PRIMARY KEY AUTOINCREMENT, order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  pid TEXT, name TEXT NOT NULL, qty INTEGER NOT NULL, price INTEGER NOT NULL, cost INTEGER NOT NULL DEFAULT 0, free INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX items_order ON order_items(order_id);
CREATE TABLE order_history(
  id INTEGER PRIMARY KEY AUTOINCREMENT, order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  status TEXT NOT NULL, at INTEGER NOT NULL, by_user TEXT
);
CREATE INDEX hist_order ON order_history(order_id);
CREATE TABLE referrals(friend_id TEXT PRIMARY KEY, referrer_id TEXT NOT NULL, at INTEGER NOT NULL);
CREATE INDEX ref_referrer ON referrals(referrer_id);
CREATE TABLE erp(kind TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL, PRIMARY KEY(kind, id));
CREATE TABLE audit(id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER NOT NULL, user_id TEXT, text TEXT NOT NULL);
CREATE TABLE error_log(id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER NOT NULL, kind TEXT, message TEXT, meta TEXT);
`;

function open(file) {
  if (file !== ':memory:') fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec('PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000; PRAGMA synchronous=NORMAL;');
  const v = db.prepare('PRAGMA user_version').get().user_version;
  if (v < 1) { db.exec('BEGIN'); try { db.exec(SCHEMA); seed(db); db.exec('PRAGMA user_version=1'); db.exec('COMMIT'); } catch (e) { db.exec('ROLLBACK'); throw e; } }
  return db;
}
function seed(db) {
  const t = now();
  db.prepare('INSERT INTO settings(key,value) VALUES(?,?)').run('main', JSON.stringify(DEFAULT_SETTINGS));
  const ip = db.prepare('INSERT INTO products(id,cat,name,price,cost,descr,ing,img,active,sort,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)');
  MENU.forEach((m, i) => ip.run('p' + (i + 1), m[0], m[1], m[2], m[3], m[4], '', '', 1, i, t));
  const ie = db.prepare('INSERT INTO erp(kind,id,data) VALUES(?,?,?)');
  DEFAULT_INVENTORY.forEach(x => { const id = rid(6); ie.run('inventory', id, JSON.stringify({ id, name: x[0], unit: x[1], qty: 0, minQty: x[2], price: 0 })); });
}
function tx(db, fn) {
  db.exec('BEGIN IMMEDIATE');
  try { const r = fn(); db.exec('COMMIT'); return r; } catch (e) { try { db.exec('ROLLBACK'); } catch (x) { /* allaqachon */ } throw e; }
}
const getSettings = db => JSON.parse(db.prepare("SELECT value FROM settings WHERE key='main'").get().value);
const putSettings = (db, s) => db.prepare("UPDATE settings SET value=? WHERE key='main'").run(JSON.stringify(s));

module.exports = { open, tx, getSettings, putSettings };
