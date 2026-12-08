'use strict';
const crypto = require('node:crypto');
const L = require('./lib');
const { ApiError, now, rid, sha256, hashSecret, verifySecret, normPhone, normEmail, cleanStr, intIn, numIn, cleanImg, haversine, hit, log } = L;
const D = require('./db');
const { notifyNewOrder } = require('./telegram');

const MAX_ADMINS = 3;
const FLOW = {
  delivery: ['new', 'accepted', 'preparing', 'ready', 'courier', 'delivered'],
  pickup: ['new', 'accepted', 'preparing', 'ready', 'delivered']
};
const TASHKENT_MS = 5 * 3600 * 1000;
const rl = (key, max, winMs, msg) => { const s = hit(key, max, winMs); if (s) throw new ApiError(429, 'RATE_LIMIT', msg || `Juda ko‘p urinish. ${s} soniyadan keyin qayta urining`, { retryAfter: s }); };

function createApp(db) {
  const routes = [];
  const clients = new Set(); // SSE
  const stmtCache = new Map();
  const q = sql => { let s = stmtCache.get(sql); if (!s) { s = db.prepare(sql); stmtCache.set(sql, s); } return s; };
  const settings = () => D.getSettings(db);
  const audit = (uid, text) => q('INSERT INTO audit(at,user_id,text) VALUES(?,?,?)').run(now(), uid || null, String(text).slice(0, 300));

  function route(method, pattern, opts, handler) {
    routes.push({ method, re: new RegExp('^' + pattern.replace(/:([a-z]+)/gi, '(?<$1>[^/]+)') + '$'), opts: opts || {}, handler });
  }
  function emit(evt, to) { // to: userId | 'admins' | 'all'
    const data = `event: ${evt.type}\ndata: ${JSON.stringify(evt)}\n\n`;
    for (const c of clients) {
      if (to === 'all' || (to === 'admins' && c.role === 'admin') || to === c.userId) {
        try { c.res.write(data); } catch (e) { clients.delete(c); }
      }
    }
  }

  /* ---------- Yordamchilar ---------- */
  const adminCount = () => q("SELECT COUNT(*) c FROM users WHERE role='admin' AND deleted_at IS NULL").get().c;
  function newRefCode() {
    for (let i = 0; i < 50; i++) {
      const c = Array.from(crypto.randomBytes(4), b => String.fromCharCode(65 + (b % 26))).join('');
      if (!q('SELECT 1 FROM users WHERE ref_code=?').get(c)) return c;
    }
    throw new ApiError(500, 'REF_CODE', 'Kod yaratib bo‘lmadi');
  }
  function profile(u) {
    const s = settings();
    const friends = q('SELECT COUNT(*) c FROM referrals WHERE referrer_id=?').get(u.id).c;
    const ordered = q("SELECT COUNT(*) c FROM orders WHERE user_id=? AND status<>'cancelled'").get(u.id).c > 0;
    return {
      id: u.id, name: u.name, email: u.email || '', phone: u.phone || '', role: u.role, refCode: u.ref_code, lang: u.lang,
      bonusBalance: u.bonus_balance, friendCount: friends, freeClaimed: u.free_claimed,
      freeAvailable: Math.max(0, Math.floor(friends / s.refTarget) - u.free_claimed),
      hasOrdered: ordered, referred: !!u.referred_by, cashbackUsed: !!u.cashback_used,
      loginMethod: u.login_method || '', loginAt: u.last_login_at || 0, createdAt: u.created_at
    };
  }
  function startSession(u, req) {
    const token = rid(32);
    const ttl = (u.role === 'admin' ? 7 : 60) * 86400000;
    q('INSERT INTO sessions(token_hash,user_id,created_at,expires_at,ua) VALUES(?,?,?,?,?)').run(sha256(token), u.id, now(), now() + ttl, String(req.headers['user-agent'] || '').slice(0, 160));
    q('UPDATE users SET last_login_at=?, fail_count=0 WHERE id=?').run(now(), u.id);
    return { token, user: profile(q('SELECT * FROM users WHERE id=?').get(u.id)) };
  }
  function authFromReq(req) {
    const h = String(req.headers.authorization || '');
    const m = /^Bearer ([A-Za-z0-9_-]{20,100})$/.exec(h);
    if (!m) return null;
    const row = q(`SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>? AND u.deleted_at IS NULL`).get(sha256(m[1]), now());
    return row ? Object.assign(row, { _token: m[1] }) : null;
  }
  function failAttempt(u) {
    const n = u.fail_count + 1;
    if (n >= 5) q('UPDATE users SET fail_count=0, locked_until=? WHERE id=?').run(now() + 15 * 60000, u.id);
    else q('UPDATE users SET fail_count=? WHERE id=?').run(n, u.id);
  }
  function checkLocked(u) {
    if (u && u.locked_until > now()) { const m = Math.ceil((u.locked_until - now()) / 60000); throw new ApiError(429, 'LOCKED', `Hisob vaqtincha bloklandi. ${m} daqiqadan keyin urinib ko‘ring`, { retryAfter: m * 60 }); }
  }
  const pwOk = (p, min) => typeof p === 'string' && p.length >= min && p.length <= 72;

  /* ---------- Buyurtma o‘qish ---------- */
  function ordersOut(rows, admin) {
    if (!rows.length) return [];
    const ids = rows.map(r => r.id), ph = ids.map(() => '?').join(',');
    const items = db.prepare(`SELECT * FROM order_items WHERE order_id IN (${ph}) ORDER BY id`).all(...ids);
    const hist = db.prepare(`SELECT * FROM order_history WHERE order_id IN (${ph}) ORDER BY id`).all(...ids);
    const byI = {}, byH = {};
    items.forEach(i => (byI[i.order_id] = byI[i.order_id] || []).push(i));
    hist.forEach(h => (byH[h.order_id] = byH[h.order_id] || []).push(h));
    return rows.map(o => {
      const out = {
        id: o.id, createdAt: o.created_at, updatedAt: o.updated_at, status: o.status,
        history: (byH[o.id] || []).map(h => ({ s: h.status, t: h.at })),
        customer: { id: o.user_id || '', name: o.name || '', phone: o.phone || '', refCode: o.ref_code || '' },
        items: (byI[o.id] || []).map(i => { const x = { pid: i.pid, name: i.name, qty: i.qty, price: i.price, free: !!i.free }; if (admin) x.cost = i.cost; return x; }),
        subtotal: o.subtotal, bonusUsed: o.bonus_used, delivery: o.delivery_fee, total: o.total,
        deliveryType: o.delivery_type, payment: o.payment, address: o.address || '',
        coords: o.lat != null ? { lat: o.lat, lng: o.lng } : null, note: o.note || '', distanceKm: o.distance_km, cashback: o.cashback
      };
      if (admin) out.tg = o.tg_status || '';
      return out;
    });
  }
  const loadOrder = (id, admin) => ordersOut([q('SELECT * FROM orders WHERE id=?').get(id)], admin)[0];

  function changeStatus(id, to, byId) {
    return D.tx(db, () => {
      const o = q('SELECT * FROM orders WHERE id=?').get(id);
      if (!o) throw new ApiError(404, 'NOT_FOUND', 'Buyurtma topilmadi');
      if (o.status === 'delivered' || o.status === 'cancelled') throw new ApiError(409, 'FINAL', 'Yakunlangan buyurtmani o‘zgartirib bo‘lmaydi');
      const flow = FLOW[o.delivery_type];
      if (to !== 'cancelled') {
        const ti = flow.indexOf(to), ci = flow.indexOf(o.status);
        if (ti < 0) throw new ApiError(400, 'BAD_STATUS', 'Noma’lum holat');
        if (ti <= ci) throw new ApiError(409, 'BAD_TRANSITION', 'Holatni orqaga qaytarib bo‘lmaydi');
      }
      q('UPDATE orders SET status=?, updated_at=? WHERE id=?').run(to, now(), id);
      q('INSERT INTO order_history(order_id,status,at,by_user) VALUES(?,?,?,?)').run(id, to, now(), byId || null);
      const u = o.user_id ? q('SELECT * FROM users WHERE id=? AND deleted_at IS NULL').get(o.user_id) : null;
      if (to === 'cancelled' && u) {
        q('UPDATE users SET bonus_balance=bonus_balance+?, free_claimed=MAX(0,free_claimed-?) WHERE id=?').run(o.bonus_used, o.free_qty, u.id);
      }
      if (to === 'delivered' && u) {
        const s = settings();
        if (!u.cashback_used && s.cashbackPct > 0) {
          const cb = Math.round(o.subtotal * s.cashbackPct / 100);
          q('UPDATE users SET bonus_balance=bonus_balance+?, cashback_used=1 WHERE id=?').run(cb, u.id);
          q('UPDATE orders SET cashback=? WHERE id=?').run(cb, id);
        }
        if (u.referred_by && !q('SELECT 1 FROM referrals WHERE friend_id=?').get(u.id) && q('SELECT 1 FROM users WHERE id=? AND deleted_at IS NULL').get(u.referred_by)) {
          q('INSERT INTO referrals(friend_id,referrer_id,at) VALUES(?,?,?)').run(u.id, u.referred_by, now());
        }
      }
      audit(byId, `Buyurtma #${id.slice(-6)} → ${to}`);
      return { userId: o.user_id };
    });
  }

  /* ================== OCHIQ ================== */
  route('GET', '/api/health', {}, ctx => ({ ok: true, version: '1.0.0', time: now(), needsBootstrap: !!process.env.SETUP_KEY && adminCount() === 0 }));

  route('GET', '/api/menu', {}, ctx => {
    const prods = q('SELECT id,cat,name,price,descr,ing,img,active FROM products WHERE active=1 ORDER BY sort,rowid').all()
      .map(p => ({ id: p.id, cat: p.cat, name: p.name, price: p.price, desc: p.descr, ing: p.ing, img: p.img, active: true }));
    return { products: prods, settings: settings() };
  });

  route('POST', '/api/auth/register', { rl: 'auth' }, async ctx => {
    const b = ctx.body;
    const email = normEmail(b.email); if (!email) throw new ApiError(400, 'BAD_EMAIL', 'Gmail manzili noto‘g‘ri');
    if (!pwOk(b.password, 8)) throw new ApiError(400, 'BAD_PASSWORD', 'Parol kamida 8 belgi bo‘lsin');
    const phone = normPhone(b.phone); if (!phone) throw new ApiError(400, 'BAD_PHONE', 'Telefon raqam noto‘g‘ri (+998 XX XXX XX XX)');
    const name = cleanStr(b.name || '', 60);
    const hash = await hashSecret(b.password);
    const id = 'u' + rid(9);
    try {
      D.tx(db, () => {
        if (q('SELECT 1 FROM users WHERE email=? OR phone=?').get(email, phone)) throw new ApiError(409, 'EXISTS', 'Bu Gmail yoki telefon raqam allaqachon ro‘yxatdan o‘tgan');
        q('INSERT INTO users(id,email,phone,name,pass_hash,ref_code,login_method,created_at) VALUES(?,?,?,?,?,?,?,?)').run(id, email, phone, name, hash, newRefCode(), 'Gmail', now());
      });
    } catch (e) { if (/UNIQUE/i.test(String(e.message))) throw new ApiError(409, 'EXISTS', 'Bu Gmail yoki telefon raqam allaqachon ro‘yxatdan o‘tgan'); throw e; }
    ctx.status = 201;
    return startSession(q('SELECT * FROM users WHERE id=?').get(id), ctx.req);
  });

  route('POST', '/api/auth/login', { rl: 'auth' }, async ctx => {
    const b = ctx.body, email = normEmail(b.email);
    const bad = new ApiError(401, 'BAD_CREDENTIALS', 'Gmail yoki parol noto‘g‘ri');
    if (!email || typeof b.password !== 'string') throw bad;
    rl('login:' + email, 10, 15 * 60000);
    const u = q('SELECT * FROM users WHERE email=? AND deleted_at IS NULL').get(email);
    checkLocked(u);
    const ok = await verifySecret(b.password, u && u.pass_hash);
    if (!u || !ok) { if (u) failAttempt(u); throw bad; }
    q("UPDATE users SET login_method='Gmail' WHERE id=?").run(u.id);
    return startSession(u, ctx.req);
  });

  route('POST', '/api/auth/phone', { rl: 'auth' }, async ctx => {
    const b = ctx.body, phone = normPhone(b.phone);
    if (!phone) throw new ApiError(400, 'BAD_PHONE', 'Telefon raqam noto‘g‘ri (+998 XX XXX XX XX)');
    if (typeof b.pin !== 'string' || !/^\d{4}$/.test(b.pin)) throw new ApiError(400, 'BAD_PIN', 'Kod 4 ta raqamdan iborat bo‘lsin');
    rl('phone:' + phone, 10, 15 * 60000);
    let u = q('SELECT * FROM users WHERE phone=? AND deleted_at IS NULL').get(phone);
    if (!u) {
      if (!b.create) throw new ApiError(404, 'NO_ACCOUNT', 'Bu raqam ro‘yxatdan o‘tmagan');
      const name = cleanStr(b.name || '', 60, 2);
      const hash = await hashSecret(b.pin), id = 'u' + rid(9);
      try {
        D.tx(db, () => {
          if (q('SELECT 1 FROM users WHERE phone=?').get(phone)) throw new ApiError(409, 'EXISTS', 'Bu raqam allaqachon ro‘yxatdan o‘tgan');
          q('INSERT INTO users(id,phone,name,pin_hash,ref_code,login_method,created_at) VALUES(?,?,?,?,?,?,?)').run(id, phone, name, hash, newRefCode(), 'Telefon', now());
        });
      } catch (e) { if (/UNIQUE/i.test(String(e.message))) throw new ApiError(409, 'EXISTS', 'Bu raqam allaqachon ro‘yxatdan o‘tgan'); throw e; }
      ctx.status = 201;
      return startSession(q('SELECT * FROM users WHERE id=?').get(id), ctx.req);
    }
    if (u.role === 'admin') throw new ApiError(403, 'ADMIN_NEEDS_PASSWORD', 'Admin Gmail va parol bilan kiradi');
    if (!u.pin_hash) throw new ApiError(403, 'NO_PIN', 'Bu raqam Gmail orqali ro‘yxatdan o‘tgan. Gmail va parol bilan kiring');
    checkLocked(u);
    if (!(await verifySecret(b.pin, u.pin_hash))) { failAttempt(u); throw new ApiError(401, 'BAD_CREDENTIALS', 'Telefon yoki kod noto‘g‘ri'); }
    q("UPDATE users SET login_method='Telefon' WHERE id=?").run(u.id);
    return startSession(u, ctx.req);
  });

  route('POST', '/api/auth/bootstrap-admin', { rl: 'bootstrap' }, async ctx => {
    const key = process.env.SETUP_KEY || '';
    if (!key) throw new ApiError(503, 'NO_SETUP_KEY', 'Serverda SETUP_KEY sozlanmagan');
    const b = ctx.body;
    if (adminCount() > 0) throw new ApiError(409, 'ALREADY', 'Admin allaqachon yaratilgan');
    const a = Buffer.from(sha256(String(b.setupKey || ''))), c = Buffer.from(sha256(key));
    if (!crypto.timingSafeEqual(a, c)) throw new ApiError(403, 'BAD_SETUP_KEY', 'Sozlash kaliti noto‘g‘ri');
    const email = normEmail(b.email); if (!email) throw new ApiError(400, 'BAD_EMAIL', 'Gmail manzili noto‘g‘ri');
    if (!pwOk(b.password, 10)) throw new ApiError(400, 'BAD_PASSWORD', 'Admin paroli kamida 10 belgi bo‘lsin');
    const phone = normPhone(b.phone); if (!phone) throw new ApiError(400, 'BAD_PHONE', 'Telefon raqam noto‘g‘ri');
    const name = cleanStr(b.name || '', 60, 2);
    const hash = await hashSecret(b.password), id = 'u' + rid(9);
    D.tx(db, () => {
      if (adminCount() > 0) throw new ApiError(409, 'ALREADY', 'Admin allaqachon yaratilgan');
      const ex = q('SELECT id FROM users WHERE email=? OR phone=?').all(email, phone);
      if (ex.length) throw new ApiError(409, 'EXISTS', 'Bu Gmail yoki telefon allaqachon ishlatilgan');
      q("INSERT INTO users(id,email,phone,name,pass_hash,role,ref_code,login_method,created_at) VALUES(?,?,?,?,?,'admin',?,?,?)").run(id, email, phone, name, hash, newRefCode(), 'Gmail', now());
      audit(id, 'Birinchi admin yaratildi');
    });
    ctx.status = 201;
    return startSession(q('SELECT * FROM users WHERE id=?').get(id), ctx.req);
  });

  /* ================== FOYDALANUVCHI ================== */
  route('GET', '/api/me', { auth: 'user' }, ctx => ({ user: profile(ctx.user) }));
  route('PATCH', '/api/me', { auth: 'user' }, ctx => {
    const b = ctx.body;
    if (b.name !== undefined) q('UPDATE users SET name=? WHERE id=?').run(cleanStr(b.name, 60), ctx.user.id);
    if (b.lang !== undefined) { if (!['uz', 'ru', 'en'].includes(b.lang)) throw new ApiError(400, 'BAD_INPUT', 'Til noto‘g‘ri'); q('UPDATE users SET lang=? WHERE id=?').run(b.lang, ctx.user.id); }
    return { user: profile(q('SELECT * FROM users WHERE id=?').get(ctx.user.id)) };
  });
  route('POST', '/api/auth/logout', { auth: 'user' }, ctx => { q('DELETE FROM sessions WHERE token_hash=?').run(sha256(ctx.user._token)); return { ok: true }; });
  route('POST', '/api/me/delete', { auth: 'user', rl: 'auth' }, async ctx => {
    const u = ctx.user, secret = ctx.body.secret;
    if (typeof secret !== 'string') throw new ApiError(400, 'BAD_INPUT', 'Parol yoki kodni kiriting');
    const ok = u.pass_hash ? await verifySecret(secret, u.pass_hash) : await verifySecret(secret, u.pin_hash);
    if (!ok) throw new ApiError(401, 'BAD_CREDENTIALS', 'Parol yoki kod noto‘g‘ri');
    D.tx(db, () => {
      if (u.role === 'admin' && adminCount() <= 1) throw new ApiError(409, 'LAST_ADMIN', 'Oxirgi adminni o‘chirib bo‘lmaydi');
      q("UPDATE orders SET name='', phone='', address='', note='', lat=NULL, lng=NULL, ref_code='' WHERE user_id=?").run(u.id);
      q("UPDATE users SET email=NULL, phone=NULL, name='', pass_hash=NULL, pin_hash=NULL, role='customer', deleted_at=?, referred_by=NULL WHERE id=?").run(now(), u.id);
      q('DELETE FROM sessions WHERE user_id=?').run(u.id);
      audit(null, 'Foydalanuvchi hisobini o‘chirdi');
    });
    return { ok: true };
  });
  route('POST', '/api/me/apply-ref', { auth: 'user' }, ctx => {
    const code = String(ctx.body.code || '').trim().toUpperCase(), u = ctx.user;
    if (!/^[A-Z]{4}$/.test(code) || code === u.ref_code) throw new ApiError(400, 'BAD_CODE', 'Kod noto‘g‘ri');
    if (u.referred_by) throw new ApiError(409, 'ALREADY', 'Taklif kodi allaqachon qo‘llangan');
    if (q("SELECT 1 FROM orders WHERE user_id=? AND status<>'cancelled'").get(u.id)) throw new ApiError(409, 'HAS_ORDERS', 'Kodni faqat birinchi buyurtmadan oldin kiritish mumkin');
    const r = q('SELECT id FROM users WHERE ref_code=? AND deleted_at IS NULL').get(code);
    if (!r) throw new ApiError(404, 'BAD_CODE', 'Kod noto‘g‘ri');
    q('UPDATE users SET referred_by=? WHERE id=?').run(r.id, u.id);
    return { user: profile(q('SELECT * FROM users WHERE id=?').get(u.id)) };
  });

  route('GET', '/api/orders', { auth: 'user' }, ctx => ({ orders: ordersOut(q('SELECT * FROM orders WHERE user_id=? ORDER BY created_at DESC LIMIT 100').all(ctx.user.id), false), user: profile(ctx.user) }));

  route('POST', '/api/orders', { auth: 'user' }, async ctx => {
    const u0 = ctx.user, b = ctx.body;
    rl('order:' + u0.id, parseInt(process.env.RL_ORDER_MAX || '8', 10), 60000, 'Juda ko‘p buyurtma. Biroz kuting');
    const idem = typeof b.idemKey === 'string' && /^[A-Za-z0-9_-]{6,64}$/.test(b.idemKey) ? b.idemKey : null;
    if (!idem) throw new ApiError(400, 'BAD_INPUT', 'Buyurtma kaliti yo‘q');
    const type = b.type === 'pickup' || b.type === 'delivery' ? b.type : null; if (!type) throw new ApiError(400, 'BAD_INPUT', 'Olish usuli noto‘g‘ri');
    const pay = b.pay === 'card' || b.pay === 'cash' ? b.pay : null; if (!pay) throw new ApiError(400, 'BAD_INPUT', 'To‘lov usuli noto‘g‘ri');
    const name = cleanStr(b.name, 60, 2);
    const phone = normPhone(b.phone); if (!phone) throw new ApiError(400, 'BAD_PHONE', 'Telefon raqam noto‘g‘ri (+998 XX XXX XX XX)');
    const note = cleanStr(b.note || '', 300);
    if (!Array.isArray(b.items) || b.items.length < 1 || b.items.length > 40) throw new ApiError(400, 'BAD_INPUT', 'Savat bo‘sh yoki juda katta');
    const s = settings();
    let address = '', lat = null, lng = null, dist = 0, fee = 0;
    if (type === 'delivery') {
      address = cleanStr(b.address, 200, 3);
      const c = b.coords || {};
      lat = numIn(c.lat, -90, 90, 'Lokatsiya'); lng = numIn(c.lng, -180, 180, 'Lokatsiya');
      dist = +haversine(+s.lat, +s.lng, lat, lng).toFixed(2);
      fee = dist <= 3 ? +s.near : +s.far;
    }
    const lines = new Map();
    for (const it of b.items) {
      if (!it || typeof it.pid !== 'string') throw new ApiError(400, 'BAD_INPUT', 'Mahsulot noto‘g‘ri');
      const qty = intIn(it.qty, 1, 99, 'Miqdor'), free = !!it.free, k = it.pid + '|' + (free ? 1 : 0);
      const prev = lines.get(k); const tq = (prev ? prev.qty : 0) + qty;
      if (tq > 99) throw new ApiError(400, 'BAD_INPUT', 'Miqdor juda katta');
      lines.set(k, { pid: it.pid, qty: tq, free });
    }
    const res = D.tx(db, () => {
      const dup = q('SELECT id FROM orders WHERE user_id=? AND idem_key=?').get(u0.id, idem);
      if (dup) return { id: dup.id, duplicate: true };
      if (!s.open) throw new ApiError(409, 'CLOSED', `Hozir yopiq. Ish vaqti: ${s.hours}`);
      const u = q('SELECT * FROM users WHERE id=? AND deleted_at IS NULL').get(u0.id);
      if (!u) throw new ApiError(401, 'UNAUTHORIZED', 'Qaytadan kiring');
      let subtotal = 0, freeQty = 0; const rows = [];
      for (const l of lines.values()) {
        const p = q('SELECT * FROM products WHERE id=? AND active=1').get(l.pid);
        if (!p) throw new ApiError(409, 'PRODUCT_UNAVAILABLE', 'Savatdagi mahsulot endi mavjud emas. Menyuni yangilang');
        if (l.free) { if (p.cat !== 'hotdog') throw new ApiError(400, 'BAD_FREE', 'Bepul mahsulot faqat Hot Dog bo‘lishi mumkin'); freeQty += l.qty; }
        else subtotal += p.price * l.qty;
        rows.push({ pid: p.id, name: p.name, qty: l.qty, price: l.free ? 0 : p.price, cost: p.cost, free: l.free ? 1 : 0 });
      }
      const friends = q('SELECT COUNT(*) c FROM referrals WHERE referrer_id=?').get(u.id).c;
      const freeAvail = Math.max(0, Math.floor(friends / s.refTarget) - u.free_claimed);
      if (freeQty > freeAvail) throw new ApiError(409, 'FREE_NOT_AVAILABLE', 'Bepul Hot Dog mavjud emas');
      const bonusUsed = b.useBonus ? Math.min(u.bonus_balance, subtotal) : 0;
      const total = subtotal - bonusUsed + fee;
      const id = 'QB' + now().toString(36).toUpperCase() + Array.from(crypto.randomBytes(5), x => '0123456789ABCDEFGHJKLMNPQRSTUVWXYZ'[x % 34]).join('');
      const t = now();
      q('INSERT INTO orders(id,user_id,idem_key,status,delivery_type,payment,name,phone,address,lat,lng,distance_km,note,subtotal,bonus_used,delivery_fee,total,free_qty,ref_code,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
        .run(id, u.id, idem, 'new', type, pay, name, phone, address, lat, lng, dist, note, subtotal, bonusUsed, fee, total, freeQty, u.ref_code, t, t);
      rows.forEach(r => q('INSERT INTO order_items(order_id,pid,name,qty,price,cost,free) VALUES(?,?,?,?,?,?,?)').run(id, r.pid, r.name, r.qty, r.price, r.cost, r.free));
      q('INSERT INTO order_history(order_id,status,at,by_user) VALUES(?,?,?,?)').run(id, 'new', t, u.id);
      q('UPDATE users SET bonus_balance=bonus_balance-?, free_claimed=free_claimed+?, name=CASE WHEN name=\'\' THEN ? ELSE name END WHERE id=?').run(bonusUsed, freeQty, name, u.id);
      return { id, duplicate: false };
    });
    const order = loadOrder(res.id, false);
    if (!res.duplicate) {
      const adminView = loadOrder(res.id, true);
      emit({ type: 'order_new', id: res.id }, 'admins');
      notifyNewOrder(adminView, st => q('UPDATE orders SET tg_status=? WHERE id=?').run(st, res.id)).catch(e => log('error', 'telegram_unhandled', { err: String(e && e.message) }));
    }
    ctx.status = res.duplicate ? 200 : 201;
    return { order, duplicate: res.duplicate, user: profile(q('SELECT * FROM users WHERE id=?').get(u0.id)) };
  });

  route('GET', '/api/orders/:id', { auth: 'user' }, ctx => {
    const o = q('SELECT * FROM orders WHERE id=? AND user_id=?').get(ctx.params.id, ctx.user.id);
    if (!o) throw new ApiError(404, 'NOT_FOUND', 'Buyurtma topilmadi');
    return { order: ordersOut([o], false)[0] };
  });

  route('GET', '/api/stream', { auth: 'user', sse: true }, ctx => {
    const { req, res } = ctx;
    res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store', connection: 'keep-alive', 'x-accel-buffering': 'no', ...ctx.cors });
    res.write('retry: 5000\n\n');
    const c = { res, userId: ctx.user.id, role: ctx.user.role };
    clients.add(c);
    const hb = setInterval(() => { try { res.write(': ping\n\n'); } catch (e) { /* yopilgan */ } }, 25000);
    req.on('close', () => { clearInterval(hb); clients.delete(c); });
    return undefined;
  });

  /* ================== ADMIN ================== */
  route('GET', '/api/admin/state', { auth: 'admin' }, ctx => {
    const days = Math.min(365, Math.max(1, parseInt(ctx.url.searchParams.get('days') || '90', 10) || 90));
    const orders = ordersOut(q('SELECT * FROM orders WHERE created_at>=? ORDER BY created_at DESC LIMIT 2000').all(now() - days * 86400000), true);
    const customers = q(`SELECT u.id,u.name,u.phone,u.email,u.ref_code,u.login_method,u.last_login_at,u.created_at,u.bonus_balance,
        (SELECT COUNT(*) FROM orders o WHERE o.user_id=u.id AND o.status<>'cancelled') n,
        (SELECT COALESCE(SUM(total),0) FROM orders o WHERE o.user_id=u.id AND o.status='delivered') spent,
        (SELECT COUNT(*) FROM referrals r WHERE r.referrer_id=u.id) friends
      FROM users u WHERE u.deleted_at IS NULL AND u.role='customer' ORDER BY COALESCE(u.last_login_at,u.created_at) DESC LIMIT 1000`).all()
      .map(c => ({ id: c.id, name: c.name, phone: c.phone || '', email: c.email || '', refCode: c.ref_code, loginMethod: c.login_method || '', loginAt: c.last_login_at || c.created_at, orders: c.n, spent: c.spent, friendCount: c.friends, bonus: c.bonus_balance }));
    const erp = k => q('SELECT data FROM erp WHERE kind=? ORDER BY rowid').all(k).map(r => JSON.parse(r.data));
    const products = q('SELECT * FROM products ORDER BY sort,rowid').all().map(p => ({ id: p.id, cat: p.cat, name: p.name, price: p.price, cost: p.cost, desc: p.descr, ing: p.ing, img: p.img, active: !!p.active }));
    const admins = q("SELECT id,name,email,phone FROM users WHERE role='admin' AND deleted_at IS NULL ORDER BY created_at").all();
    return {
      orders, customers, products, settings: settings(), inventory: erp('inventory'), expenses: erp('expenses'), debts: erp('debts'),
      audit: q('SELECT at,text FROM audit ORDER BY id DESC LIMIT 100').all().map(a => ({ t: a.at, text: a.text })),
      admins, maxAdmins: MAX_ADMINS
    };
  });

  route('PATCH', '/api/admin/orders/:id/status', { auth: 'admin' }, ctx => {
    const to = String(ctx.body.status || '');
    if (!['new', 'accepted', 'preparing', 'ready', 'courier', 'delivered', 'cancelled'].includes(to)) throw new ApiError(400, 'BAD_STATUS', 'Noma’lum holat');
    const r = changeStatus(ctx.params.id, to, ctx.user.id);
    if (r.userId) emit({ type: 'order_status', id: ctx.params.id, status: to }, r.userId);
    emit({ type: 'order_status', id: ctx.params.id, status: to }, 'admins');
    return { order: loadOrder(ctx.params.id, true) };
  });

  const PRICE_MAX = 10000000;
  route('PUT', '/api/admin/products/:id', { auth: 'admin' }, ctx => {
    const b = ctx.body, s = settings();
    const cat = String(b.cat || ''); if (!s.cats.some(c => c.id === cat)) throw new ApiError(400, 'BAD_CAT', 'Kategoriya noto‘g‘ri');
    const rec = {
      name: cleanStr(b.name, 80, 1), price: intIn(b.price, 0, PRICE_MAX, 'Narx'), cost: intIn(b.cost == null || b.cost === '' ? 0 : b.cost, 0, PRICE_MAX, 'Tannarx'),
      descr: cleanStr(b.desc || '', 300), ing: cleanStr(b.ing || '', 200), img: cleanImg(b.img), active: b.active === false || b.active === 0 || b.active === '0' ? 0 : 1
    };
    let id = ctx.params.id; const t = now();
    if (id === 'new') id = 'p' + rid(5);
    else if (!/^[A-Za-z0-9_-]{1,40}$/.test(id)) throw new ApiError(400, 'BAD_INPUT', 'ID noto‘g‘ri');
    const ex = q('SELECT 1 FROM products WHERE id=?').get(id);
    if (ex) q('UPDATE products SET cat=?,name=?,price=?,cost=?,descr=?,ing=?,img=?,active=?,updated_at=? WHERE id=?').run(cat, rec.name, rec.price, rec.cost, rec.descr, rec.ing, rec.img, rec.active, t, id);
    else q('INSERT INTO products(id,cat,name,price,cost,descr,ing,img,active,sort,updated_at) VALUES(?,?,?,?,?,?,?,?,?,(SELECT COALESCE(MAX(sort),0)+1 FROM products),?)').run(id, cat, rec.name, rec.price, rec.cost, rec.descr, rec.ing, rec.img, rec.active, t);
    audit(ctx.user.id, 'Menyu: ' + rec.name); emit({ type: 'menu' }, 'all');
    return { id };
  });
  route('DELETE', '/api/admin/products/:id', { auth: 'admin' }, ctx => {
    const p = q('SELECT name FROM products WHERE id=?').get(ctx.params.id);
    if (!p) throw new ApiError(404, 'NOT_FOUND', 'Taom topilmadi');
    q('DELETE FROM products WHERE id=?').run(ctx.params.id); // buyurtmalardagi nusxa (nom/narx) saqlanadi
    audit(ctx.user.id, 'Menyu: o‘chirildi ' + p.name); emit({ type: 'menu' }, 'all');
    return { ok: true };
  });

  route('PUT', '/api/admin/settings', { auth: 'admin' }, ctx => {
    const b = ctx.body, cur = settings(), n = Object.assign({}, cur);
    const S = (k, max, min) => { if (b[k] !== undefined) n[k] = cleanStr(b[k], max, min || 0); };
    S('brand', 60, 1); S('slogan', 120); S('address', 200, 1); S('hours', 40); S('phone1', 30); S('phone2', 30); S('card', 40);
    if (b.mapsUrl !== undefined) { const u = cleanStr(b.mapsUrl, 300); if (u && !/^https:\/\//.test(u)) throw new ApiError(400, 'BAD_INPUT', 'Havola https:// bilan boshlansin'); n.mapsUrl = u; }
    if (b.lat !== undefined) n.lat = numIn(b.lat, -90, 90, 'Lat');
    if (b.lng !== undefined) n.lng = numIn(b.lng, -180, 180, 'Lng');
    if (b.near !== undefined) n.near = intIn(b.near, 0, 1000000, 'Yaqin narx');
    if (b.far !== undefined) n.far = intIn(b.far, 0, 1000000, 'Uzoq narx');
    if (b.cashbackPct !== undefined) n.cashbackPct = numIn(b.cashbackPct, 0, 50, 'Keshbek');
    if (b.refTarget !== undefined) n.refTarget = intIn(b.refTarget, 1, 1000, 'Do‘stlar soni');
    if (b.open !== undefined) n.open = !!b.open;
    ['logo', 'splashImg', 'heroImg1', 'heroImg2'].forEach(k => { if (b[k] !== undefined) n[k] = cleanImg(b[k]); });
    if (b.cats !== undefined) {
      if (!Array.isArray(b.cats) || b.cats.length < 1 || b.cats.length > 30) throw new ApiError(400, 'BAD_INPUT', 'Kategoriyalar soni noto‘g‘ri');
      const seen = new Set();
      n.cats = b.cats.map(c => {
        const id = String(c && c.id || ''); if (!/^[a-z0-9_]{2,20}$/.test(id) || seen.has(id) || id === 'all' || id === 'fav') throw new ApiError(400, 'BAD_CAT', 'Kategoriya ID noto‘g‘ri');
        seen.add(id);
        const uz = cleanStr(c.uz || '', 30, 1);
        return { id, e: cleanStr(c.e || '🍽', 8), uz, ru: cleanStr(c.ru || uz, 30), en: cleanStr(c.en || uz, 30) };
      });
      const used = q('SELECT DISTINCT cat FROM products').all().map(r => r.cat).filter(c => !seen.has(c));
      if (used.length) throw new ApiError(409, 'CAT_IN_USE', `Kategoriyada taomlar bor: ${used.join(', ')}. Avval ularni boshqa kategoriyaga o‘tkazing`);
    }
    const ids = new Set(n.cats.map(c => c.id));
    if (b.catImgs !== undefined) {
      if (!b.catImgs || typeof b.catImgs !== 'object') throw new ApiError(400, 'BAD_INPUT', 'catImgs noto‘g‘ri');
      n.catImgs = {}; Object.keys(b.catImgs).forEach(k => { if (ids.has(k)) { const v = cleanImg(b.catImgs[k]); if (v) n.catImgs[k] = v; } });
    }
    D.putSettings(db, n); audit(ctx.user.id, 'Sozlamalar yangilandi'); emit({ type: 'menu' }, 'all');
    return { settings: n };
  });

  const ERP = {
    inventory: x => ({ id: cleanStr(x.id, 40, 1), name: cleanStr(x.name, 80, 1), unit: cleanStr(x.unit || '', 12), qty: numIn(x.qty || 0, 0, 1e7), minQty: numIn(x.minQty || 0, 0, 1e7), price: numIn(x.price || 0, 0, 1e9) }),
    expenses: x => ({ id: cleanStr(x.id, 40, 1), date: intIn(x.date, 0, 4e12), cat: cleanStr(x.cat, 40, 1), amount: numIn(x.amount, 0, 1e10), note: cleanStr(x.note || '', 200) }),
    debts: x => ({ id: cleanStr(x.id, 40, 1), date: intIn(x.date, 0, 4e12), name: cleanStr(x.name, 80, 1), phone: cleanStr(x.phone || '', 30), amount: numIn(x.amount, 0, 1e10), note: cleanStr(x.note || '', 200), paid: !!x.paid })
  };
  route('PUT', '/api/admin/erp/:kind', { auth: 'admin' }, ctx => {
    const k = ctx.params.kind, f = ERP[k];
    if (!f) throw new ApiError(404, 'NOT_FOUND', 'Bo‘lim topilmadi');
    const list = ctx.body.list; if (!Array.isArray(list) || list.length > 3000) throw new ApiError(400, 'BAD_INPUT', 'Ro‘yxat noto‘g‘ri');
    const clean = list.map(f), ids = new Set(clean.map(x => x.id));
    if (ids.size !== clean.length) throw new ApiError(400, 'BAD_INPUT', 'ID takrorlangan');
    D.tx(db, () => { q('DELETE FROM erp WHERE kind=?').run(k); clean.forEach(x => q('INSERT INTO erp(kind,id,data) VALUES(?,?,?)').run(k, x.id, JSON.stringify(x))); audit(ctx.user.id, 'Yangilandi: ' + k); });
    return { ok: true, count: clean.length };
  });

  route('POST', '/api/admin/admins', { auth: 'admin' }, ctx => {
    const email = normEmail(ctx.body.email); if (!email) throw new ApiError(400, 'BAD_EMAIL', 'Gmail manzili noto‘g‘ri');
    D.tx(db, () => {
      const t = q('SELECT * FROM users WHERE email=? AND deleted_at IS NULL').get(email);
      if (!t) throw new ApiError(404, 'NO_USER', 'Bunday foydalanuvchi topilmadi. Avval u Gmail bilan ro‘yxatdan o‘tsin');
      if (t.role === 'admin') throw new ApiError(409, 'ALREADY_ADMIN', 'Bu foydalanuvchi allaqachon admin');
      if (!t.pass_hash) throw new ApiError(400, 'NO_PASSWORD', 'Admin bo‘lish uchun Gmail va parol bilan ro‘yxatdan o‘tgan bo‘lishi kerak');
      if (adminCount() >= MAX_ADMINS) throw new ApiError(409, 'ADMIN_LIMIT', `Maksimal ${MAX_ADMINS} ta admin bo‘lishi mumkin`);
      q("UPDATE users SET role='admin' WHERE id=?").run(t.id);
      audit(ctx.user.id, 'Admin qo‘shildi: ' + email);
    });
    return { ok: true, admins: q("SELECT id,name,email,phone FROM users WHERE role='admin' AND deleted_at IS NULL ORDER BY created_at").all() };
  });
  route('DELETE', '/api/admin/admins/:id', { auth: 'admin' }, ctx => {
    D.tx(db, () => {
      const t = q("SELECT * FROM users WHERE id=? AND role='admin' AND deleted_at IS NULL").get(ctx.params.id);
      if (!t) throw new ApiError(404, 'NOT_FOUND', 'Admin topilmadi');
      if (adminCount() <= 1) throw new ApiError(409, 'LAST_ADMIN', 'Oxirgi adminni olib tashlab bo‘lmaydi');
      q("UPDATE users SET role='customer' WHERE id=?").run(t.id);
      q('DELETE FROM sessions WHERE user_id=?').run(t.id);
      audit(ctx.user.id, 'Admin olib tashlandi: ' + (t.email || t.id));
    });
    return { ok: true, admins: q("SELECT id,name,email,phone FROM users WHERE role='admin' AND deleted_at IS NULL ORDER BY created_at").all() };
  });

  route('POST', '/api/admin/customers/:id/friend-plus', { auth: 'admin' }, ctx => {
    const u = q('SELECT id FROM users WHERE id=? AND deleted_at IS NULL').get(ctx.params.id);
    if (!u) throw new ApiError(404, 'NOT_FOUND', 'Mijoz topilmadi');
    q('INSERT INTO referrals(friend_id,referrer_id,at) VALUES(?,?,?)').run('admin-' + rid(6), u.id, now());
    audit(ctx.user.id, '+1 do‘st: ' + u.id); emit({ type: 'profile' }, u.id);
    return { ok: true };
  });

  route('POST', '/api/admin/reset', { auth: 'admin', rl: 'bootstrap' }, async ctx => {
    if (typeof ctx.body.password !== 'string' || !(await verifySecret(ctx.body.password, ctx.user.pass_hash))) throw new ApiError(401, 'BAD_CREDENTIALS', 'Parol noto‘g‘ri');
    D.tx(db, () => {
      ['order_history', 'order_items', 'orders', 'referrals', 'audit'].forEach(t => db.exec('DELETE FROM ' + t));
      q("DELETE FROM erp WHERE kind IN ('expenses','debts')").run();
      q("SELECT id,data FROM erp WHERE kind='inventory'").all().forEach(r => { const d = JSON.parse(r.data); d.qty = 0; q('UPDATE erp SET data=? WHERE kind=? AND id=?').run(JSON.stringify(d), 'inventory', r.id); });
      q('UPDATE users SET bonus_balance=0, cashback_used=0, free_claimed=0, referred_by=NULL').run();
      audit(ctx.user.id, 'Hammasi 0 dan boshlandi');
    });
    emit({ type: 'reset' }, 'all');
    return { ok: true };
  });

  route('GET', '/api/admin/report', { auth: 'admin' }, ctx => {
    const days = Math.min(365, Math.max(1, parseInt(ctx.url.searchParams.get('days') || '30', 10) || 30));
    const from = now() - days * 86400000;
    const rows = q(`SELECT date((o.created_at+${TASHKENT_MS})/1000,'unixepoch') d, COUNT(*) n, SUM(o.total) revenue,
        SUM((SELECT COALESCE(SUM(i.cost*i.qty),0) FROM order_items i WHERE i.order_id=o.id AND i.free=0)) cogs
      FROM orders o WHERE o.status='delivered' AND o.created_at>=? GROUP BY d ORDER BY d DESC`).all(from);
    return { days: rows.map(r => ({ date: r.d, orders: r.n, revenue: r.revenue, cogs: r.cogs, profit: r.revenue - r.cogs })) };
  });

  const csvCell = v => { let s = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  route('GET', '/api/admin/export', { auth: 'admin' }, ctx => {
    const par = k => ctx.url.searchParams.get(k);
    const parse = (v, def) => { if (!v) return def; if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) throw new ApiError(400, 'BAD_INPUT', 'Sana formati YYYY-MM-DD'); return Date.parse(v + 'T00:00:00+05:00'); };
    const from = parse(par('from'), now() - 30 * 86400000), to = parse(par('to'), now()) + 86400000;
    const orders = ordersOut(q('SELECT * FROM orders WHERE created_at>=? AND created_at<? ORDER BY created_at LIMIT 20000').all(from, to), true);
    const head = ['ID', 'Sana', 'Holat', 'Turi', 'To‘lov', 'Mijoz', 'Telefon', 'Manzil', 'Mahsulotlar', 'Mahsulot summasi', 'Keshbek ishlatildi', 'Yetkazish', 'Jami', 'Tannarx'];
    const stamp = ts => new Date(ts + TASHKENT_MS).toISOString().replace('T', ' ').slice(0, 16);
    const lines = [head.join(',')].concat(orders.map(o => [o.id, stamp(o.createdAt), o.status, o.deliveryType, o.payment, o.customer.name, o.customer.phone, o.address,
      o.items.map(i => `${i.name} x${i.qty}`).join('; '), o.subtotal, o.bonusUsed, o.delivery, o.total, o.items.reduce((s, i) => s + (i.free ? 0 : i.cost * i.qty), 0)].map(csvCell).join(',')));
    return { csv: '﻿' + lines.join('\n'), count: orders.length };
  });

  return { routes, clients, emit, settings, db, q, authFromReq };
}

module.exports = { createApp, MAX_ADMINS };
