'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const L = require('./lib');
const D = require('./db');
const { createApp } = require('./routes');
const { ApiError, rid, hit, log } = L;

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8' };

function start(opts = {}) {
  const dataDir = opts.dataDir || process.env.DATA_DIR || path.join(__dirname, 'data');
  const dbFile = opts.dbFile || process.env.DB_PATH || path.join(dataDir, 'app.db');
  const wwwDir = opts.wwwDir || process.env.WWW_DIR || path.join(__dirname, '..', 'www');
  const serveWww = (opts.serveWww !== undefined ? opts.serveWww : process.env.SERVE_WWW !== '0') && fs.existsSync(wwwDir);
  const trustProxy = process.env.TRUST_PROXY === '1';
  const origins = new Set((process.env.CORS_ORIGINS || 'https://localhost,http://localhost,capacitor://localhost').split(',').map(s => s.trim()).filter(Boolean));

  const pepperSrc = L.loadPepper(dataDir);
  if (pepperSrc !== 'env') log('warn', 'SECRET_PEPPER env o‘rnatilmagan — kalit data papkada saqlanadi. Productionda SECRET_PEPPER bering');
  const db = D.open(dbFile);
  L.setErrSink((msg, meta) => db.prepare('INSERT INTO error_log(at,kind,message,meta) VALUES(?,?,?,?)').run(Date.now(), 'error', String(msg).slice(0, 300), JSON.stringify(meta || {}).slice(0, 1500)));
  const app = createApp(db);

  function clientIp(req) {
    if (trustProxy) { const x = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim(); if (x) return x; }
    return req.socket.remoteAddress || '?';
  }
  function corsFor(req) {
    const o = req.headers.origin; const h = { vary: 'Origin' };
    if (o && origins.has(o)) Object.assign(h, { 'access-control-allow-origin': o, 'access-control-allow-headers': 'authorization,content-type', 'access-control-allow-methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS', 'access-control-max-age': '600' });
    return h;
  }
  const send = (res, status, body, headers) => {
    const s = typeof body === 'string' ? body : JSON.stringify(body);
    res.writeHead(status, Object.assign({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }, headers));
    res.end(s);
  };
  function readBody(req, max) {
    return new Promise((resolve, reject) => {
      const chunks = []; let n = 0;
      req.on('data', c => { n += c.length; if (n > max) { reject(new ApiError(413, 'TOO_BIG', 'So‘rov juda katta')); req.destroy(); } else chunks.push(c); });
      req.on('end', () => { if (!n) return resolve({}); try { const j = JSON.parse(Buffer.concat(chunks).toString('utf8')); resolve(j && typeof j === 'object' && !Array.isArray(j) ? j : {}); } catch (e) { reject(new ApiError(400, 'BAD_JSON', 'JSON noto‘g‘ri')); } });
      req.on('error', reject);
    });
  }
  function serveStatic(req, res, pathname) {
    let rel = decodeURIComponent(pathname); if (rel.endsWith('/')) rel += 'index.html';
    const file = path.normalize(path.join(wwwDir, rel));
    if (!file.startsWith(path.resolve(wwwDir) + path.sep) && file !== path.resolve(wwwDir)) return send(res, 403, { error: { code: 'FORBIDDEN' } });
    fs.stat(file, (err, st) => {
      if (err || !st.isFile()) return send(res, 404, { error: { code: 'NOT_FOUND', message: 'Topilmadi' } });
      const ext = path.extname(file).toLowerCase();
      res.writeHead(200, { 'content-type': MIME[ext] || 'application/octet-stream', 'cache-control': ext === '.html' || ext === '.js' && /config/.test(file) ? 'no-cache' : 'public, max-age=86400', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer' });
      fs.createReadStream(file).pipe(res);
    });
  }

  const server = http.createServer(async (req, res) => {
    const rid8 = rid(4), ip = clientIp(req), cors = corsFor(req);
    try {
      const url = new URL(req.url, 'http://x');
      if (!url.pathname.startsWith('/api/')) {
        if (serveWww && (req.method === 'GET' || req.method === 'HEAD')) return serveStatic(req, res, url.pathname);
        return send(res, 404, { error: { code: 'NOT_FOUND', message: 'Topilmadi' } }, cors);
      }
      if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
      const gl = hit('ip:' + ip, 300, 60000);
      if (gl) throw new ApiError(429, 'RATE_LIMIT', 'Juda ko‘p so‘rov', { retryAfter: gl });
      const r = app.routes.find(x => x.method === req.method && x.re.test(url.pathname));
      if (!r) throw new ApiError(404, 'NOT_FOUND', 'Topilmadi');
      const params = (r.re.exec(url.pathname).groups) || {};
      const ctx = { req, res, url, params, ip, cors, status: 200, body: {}, user: null };
      if (r.opts.rl === 'auth') { const s = hit('auth:' + ip, parseInt(process.env.RL_AUTH_MAX || '20', 10), 60000); if (s) throw new ApiError(429, 'RATE_LIMIT', `Juda ko‘p urinish. ${s} soniyadan keyin urining`, { retryAfter: s }); }
      if (r.opts.rl === 'bootstrap') { const s = hit('boot:' + ip, 6, 3600000); if (s) throw new ApiError(429, 'RATE_LIMIT', 'Juda ko‘p urinish. Keyinroq urining', { retryAfter: s }); }
      if (r.opts.auth) {
        const u = app.authFromReq ? app.authFromReq(req) : null;
        ctx.user = u;
        if (!u) throw new ApiError(401, 'UNAUTHORIZED', 'Qaytadan kiring');
        if (r.opts.auth === 'admin' && u.role !== 'admin') throw new ApiError(403, 'FORBIDDEN', 'Ruxsat yo‘q');
      }
      if (req.method !== 'GET' && req.method !== 'HEAD' && req.method !== 'DELETE') ctx.body = await readBody(req, r.opts.big ? 4e6 : 3e6);
      const out = await r.handler(ctx);
      if (r.opts.sse) return;
      send(res, ctx.status, out === undefined ? { ok: true } : out, cors);
    } catch (e) {
      if (e instanceof ApiError) {
        const h = Object.assign({}, cors); if (e.extra && e.extra.retryAfter) h['retry-after'] = String(e.extra.retryAfter);
        return send(res, e.status, { error: { code: e.code, message: e.message, ...(e.extra || {}) } }, h);
      }
      log('error', 'unhandled', { rid: rid8, path: req.url && req.url.split('?')[0], err: String(e && e.stack || e).slice(0, 600) });
      if (!res.headersSent) send(res, 500, { error: { code: 'SERVER_ERROR', message: 'Server xatosi. Keyinroq urinib ko‘ring', rid: rid8 } }, cors);
    }
  });
  server.requestTimeout = 30000; server.headersTimeout = 15000; server.keepAliveTimeout = 5000;

  /* Texnik xizmat: eski sessiyalar, xato logi, shaxsiy ma’lumotlarni anonimlash (data minimization) */
  function maintenance() {
    try {
      const t = Date.now();
      db.prepare('DELETE FROM sessions WHERE expires_at<?').run(t);
      db.prepare('DELETE FROM error_log WHERE at<?').run(t - 90 * 86400000);
      const pii = (parseInt(process.env.PII_RETENTION_DAYS || '365', 10) || 365) * 86400000;
      const r = db.prepare("UPDATE orders SET name='', phone='', address='', note='', lat=NULL, lng=NULL, ref_code='' WHERE created_at<? AND (name<>'' OR phone<>'' OR address<>'')").run(t - pii);
      if (r.changes) log('info', 'pii_anonymized', { orders: r.changes });
    } catch (e) { log('error', 'maintenance_failed', { err: String(e && e.message) }); }
  }
  const mt = setInterval(maintenance, 6 * 3600000); mt.unref(); maintenance();

  server.on('close', () => { clearInterval(mt); try { db.close(); } catch (e) { /* yopilgan */ } });
  return { server, db, app };
}

module.exports = { start };

if (require.main === module) {
  const port = parseInt(process.env.PORT || '3000', 10);
  const { server } = start();
  server.listen(port, '0.0.0.0', () => log('info', 'listening', { port }));
  const stop = () => { log('info', 'shutting down'); server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 5000).unref(); };
  process.on('SIGTERM', stop); process.on('SIGINT', stop);
  process.on('unhandledRejection', e => log('error', 'unhandledRejection', { err: String(e && e.stack || e).slice(0, 600) }));
}
