'use strict';
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');

async function startServer(env = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'qb-test-'));
  const port = 20000 + Math.floor(Math.random() * 20000);
  const child = spawn(process.execPath, ['--no-warnings', path.join(__dirname, '..', 'server.js')], {
    env: Object.assign({}, process.env, { PORT: String(port), DATA_DIR: dir, SERVE_WWW: '0', SECRET_PEPPER: 'test-pepper', RL_AUTH_MAX: '1000', RL_ORDER_MAX: '1000' }, env),
    stdio: ['ignore', 'pipe', 'pipe']
  });
  const logs = [];
  await new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('server did not start')), 8000);
    child.stdout.on('data', d => { logs.push(String(d)); if (String(d).includes('listening')) { clearTimeout(t); resolve(); } });
    child.stderr.on('data', d => logs.push(String(d)));
    child.on('exit', c => { clearTimeout(t); reject(new Error('server exited ' + c + ' ' + logs.join(''))); });
  });
  const base = `http://127.0.0.1:${port}`;
  const api = async (method, p, body, token, headers) => {
    const r = await fetch(base + p, { method, headers: Object.assign({ 'content-type': 'application/json' }, token ? { authorization: 'Bearer ' + token } : {}, headers || {}), body: body === undefined ? undefined : JSON.stringify(body) });
    let j = null; try { j = await r.json(); } catch (e) { /* bo‘sh */ }
    return { status: r.status, body: j, headers: r.headers };
  };
  return { base, api, logs, dir, stop: () => new Promise(r => { child.once('exit', r); child.kill('SIGTERM'); }) };
}

function mockTelegram(fail) {
  const got = [];
  const srv = http.createServer((req, res) => {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      if (fail) { res.writeHead(500); return res.end('{}'); }
      got.push({ url: req.url, body: JSON.parse(b) }); res.writeHead(200, { 'content-type': 'application/json' }); res.end('{"ok":true}');
    });
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r({ got, url: `http://127.0.0.1:${srv.address().port}`, close: () => srv.close() })));
}
module.exports = { startServer, mockTelegram };
