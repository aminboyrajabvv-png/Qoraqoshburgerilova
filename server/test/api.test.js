'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { startServer, mockTelegram } = require('./helpers');

const SETUP = 'setup-key-for-tests';
const ADMIN = { email: 'owner@gmail.com', password: 'Strong-Pass-123', phone: '+998901112233', name: 'Owner', setupKey: SETUP };
const order = (o = {}) => Object.assign({ idemKey: 'k' + Math.random().toString(36).slice(2, 10), type: 'pickup', pay: 'cash', name: 'Ali', phone: '+998 97 211 09 59', items: [{ pid: 'p2', qty: 2 }] }, o);

test('asosiy oqim: auth, RBAC, buyurtma, narx tekshiruvi, holatlar', async t => {
  const tg = await mockTelegram();
  const S = await startServer({ SETUP_KEY: SETUP, TELEGRAM_BOT_TOKEN: 'TESTTOKEN', TELEGRAM_CHAT_IDS: '111,222', TELEGRAM_API_BASE: tg.url });
  t.after(async () => { await S.stop(); tg.close(); });
  const { api } = S;

  await t.test('health: bootstrap kerak', async () => {
    const r = await api('GET', '/api/health'); assert.equal(r.status, 200); assert.equal(r.body.needsBootstrap, true);
  });
  let adminTok;
  await t.test('bootstrap-admin: noto‘g‘ri kalit rad, to‘g‘risi qabul, ikkinchisi rad', async () => {
    let r = await api('POST', '/api/auth/bootstrap-admin', { ...ADMIN, setupKey: 'xxx' }); assert.equal(r.status, 403);
    r = await api('POST', '/api/auth/bootstrap-admin', { ...ADMIN, password: 'short' }); assert.equal(r.status, 400);
    r = await api('POST', '/api/auth/bootstrap-admin', ADMIN); assert.equal(r.status, 201); assert.equal(r.body.user.role, 'admin'); adminTok = r.body.token;
    r = await api('POST', '/api/auth/bootstrap-admin', { ...ADMIN, email: 'x@gmail.com', phone: '+998901112244' }); assert.equal(r.status, 409);
    r = await api('GET', '/api/health'); assert.equal(r.body.needsBootstrap, false);
  });

  let cust;
  await t.test('Gmail ro‘yxatdan o‘tish va kirish', async () => {
    let r = await api('POST', '/api/auth/register', { email: 'bad', password: '12345678', phone: '+998971234567' }); assert.equal(r.status, 400);
    r = await api('POST', '/api/auth/register', { email: 'ali@gmail.com', password: '123', phone: '+998971234567' }); assert.equal(r.status, 400);
    r = await api('POST', '/api/auth/register', { email: 'ali@gmail.com', password: 'parol1234', phone: '12345' }); assert.equal(r.status, 400);
    r = await api('POST', '/api/auth/register', { email: 'ali@gmail.com', password: 'parol1234', phone: '97 123 45 67', name: 'Ali' }); assert.equal(r.status, 201);
    assert.equal(r.body.user.role, 'customer'); assert.equal(r.body.user.phone, '+998971234567'); assert.match(r.body.user.refCode, /^[A-Z]{4}$/);
    r = await api('POST', '/api/auth/register', { email: 'ali@gmail.com', password: 'parol1234', phone: '+998971234568' }); assert.equal(r.status, 409);
    r = await api('POST', '/api/auth/login', { email: 'ali@gmail.com', password: 'wrongwrong' }); assert.equal(r.status, 401);
    r = await api('POST', '/api/auth/login', { email: 'ALI@gmail.com', password: 'parol1234' }); assert.equal(r.status, 200); cust = r.body;
    assert.ok(!JSON.stringify(r.body).includes('hash'));
  });

  await t.test('5 ta xato parol — hisob bloklanadi', async () => {
    await api('POST', '/api/auth/register', { email: 'lock@gmail.com', password: 'parol1234', phone: '+998971110000' });
    for (let i = 0; i < 5; i++) { const r = await api('POST', '/api/auth/login', { email: 'lock@gmail.com', password: 'nope-nope' + i }); assert.equal(r.status, 401); }
    let r = await api('POST', '/api/auth/login', { email: 'lock@gmail.com', password: 'parol1234' }); assert.equal(r.status, 429); assert.equal(r.body.error.code, 'LOCKED');
  });

  await t.test('telefon + 4 raqamli kod', async () => {
    let r = await api('POST', '/api/auth/phone', { phone: '+998935550011', pin: '1234' }); assert.equal(r.status, 404); assert.equal(r.body.error.code, 'NO_ACCOUNT');
    r = await api('POST', '/api/auth/phone', { phone: '+998935550011', pin: '12a4' }); assert.equal(r.status, 400);
    r = await api('POST', '/api/auth/phone', { phone: '+998935550011', pin: '1234', create: true, name: 'Vali' }); assert.equal(r.status, 201); assert.equal(r.body.user.name, 'Vali');
    r = await api('POST', '/api/auth/phone', { phone: '935550011', pin: '1234' }); assert.equal(r.status, 200);
    r = await api('POST', '/api/auth/phone', { phone: '935550011', pin: '4321' }); assert.equal(r.status, 401);
    r = await api('POST', '/api/auth/phone', { phone: ADMIN.phone, pin: '1234' }); assert.equal(r.status, 403); assert.equal(r.body.error.code, 'ADMIN_NEEDS_PASSWORD');
    r = await api('POST', '/api/auth/phone', { phone: '+998971234567', pin: '1234' }); assert.equal(r.status, 403); assert.equal(r.body.error.code, 'NO_PIN');
  });

  await t.test('RBAC: mijoz admin API ga kira olmaydi', async () => {
    assert.equal((await api('GET', '/api/admin/state')).status, 401);
    assert.equal((await api('GET', '/api/admin/state', undefined, cust.token)).status, 403);
    assert.equal((await api('PATCH', '/api/admin/orders/x/status', { status: 'accepted' }, cust.token)).status, 403);
    assert.equal((await api('PUT', '/api/admin/products/p1', { name: 'x', price: 1, cat: 'hotdog' }, cust.token)).status, 403);
    assert.equal((await api('PUT', '/api/admin/settings', { brand: 'Hack' }, cust.token)).status, 403);
    assert.equal((await api('GET', '/api/admin/state', undefined, adminTok)).status, 200);
    assert.equal((await api('GET', '/api/me', undefined, 'A'.repeat(43))).status, 401);
  });

  await t.test('menyuda tannarx (cost) ochiq emas', async () => {
    const r = await api('GET', '/api/menu'); assert.equal(r.status, 200); assert.equal(r.body.products.length, 27);
    assert.ok(!JSON.stringify(r.body).includes('"cost"')); assert.ok(!('adminIds' in r.body.settings));
  });

  let first;
  await t.test('buyurtma: narx serverda hisoblanadi (mijoz narxi e’tiborga olinmaydi)', async () => {
    let r = await api('POST', '/api/orders', order({ items: [{ pid: 'p2', qty: 2, price: 1 }], total: 1 }), cust.token);
    assert.equal(r.status, 201); first = r.body.order;
    assert.equal(first.subtotal, 30000); assert.equal(first.total, 30000); assert.equal(first.status, 'new'); assert.equal(first.items[0].price, 15000);
    assert.ok(!('cost' in first.items[0]), 'mijozga tannarx ko‘rinmasin');
  });
  await t.test('takroriy yuborish (idempotency)', async () => {
    const o = order({ idemKey: 'same-key-12345' });
    const a = await api('POST', '/api/orders', o, cust.token), b = await api('POST', '/api/orders', o, cust.token);
    assert.equal(a.status, 201); assert.equal(b.status, 200); assert.equal(b.body.duplicate, true); assert.equal(a.body.order.id, b.body.order.id);
    const list = await api('GET', '/api/orders', undefined, cust.token); assert.equal(list.body.orders.filter(x => x.id === a.body.order.id).length, 1);
  });
  await t.test('yetkazish narxi masofaga qarab', async () => {
    const near = await api('POST', '/api/orders', order({ type: 'delivery', address: 'Ko‘cha 1', coords: { lat: 41.4285, lng: 60.7325 } }), cust.token);
    assert.equal(near.status, 201); assert.equal(near.body.order.delivery, 5000);
    const far = await api('POST', '/api/orders', order({ type: 'delivery', address: 'Uzoq joy', coords: { lat: 41.52, lng: 60.9 } }), cust.token);
    assert.equal(far.status, 201); assert.equal(far.body.order.delivery, 10000);
    const noAddr = await api('POST', '/api/orders', order({ type: 'delivery', coords: { lat: 41.4285, lng: 60.7325 } }), cust.token); assert.equal(noAddr.status, 400);
    const noLoc = await api('POST', '/api/orders', order({ type: 'delivery', address: 'abc' }), cust.token); assert.equal(noLoc.status, 400);
  });
  await t.test('tekshiruvlar', async () => {
    const bad = async (patch, code) => { const r = await api('POST', '/api/orders', order(patch), cust.token); assert.equal(r.status, code, JSON.stringify(patch) + JSON.stringify(r.body)); };
    await bad({ phone: '123' }, 400); await bad({ name: '' }, 400); await bad({ items: [] }, 400); await bad({ items: [{ pid: 'p2', qty: 0 }] }, 400);
    await bad({ items: [{ pid: 'p2', qty: 100 }] }, 400); await bad({ items: [{ pid: 'nope', qty: 1 }] }, 409); await bad({ pay: 'bitcoin' }, 400);
    await bad({ items: [{ pid: 'p2', qty: 1, free: true }] }, 409); // bepul hot dog huquqi yo‘q
    await bad({ items: [{ pid: 'p9', qty: 1, free: true }] }, 400);
    await bad({ idemKey: 'x' }, 400);
    assert.equal((await api('POST', '/api/orders', order(), undefined)).status, 401);
  });
  await t.test('Telegram: buyurtma ma’lumoti yuborildi', async () => {
    await new Promise(r => setTimeout(r, 400));
    assert.ok(tg.got.length >= 2, 'ikki chatga yuborilishi kerak');
    const m = tg.got[0]; assert.match(m.url, /^\/botTESTTOKEN\/sendMessage$/);
    assert.ok(m.body.text.includes('Hot Dog Standart × 2')); assert.ok(m.body.text.includes('+998972110959')); assert.ok(m.body.text.includes('Ali'));
    assert.ok(m.body.text.includes('Olib ketish') || m.body.text.includes('Yetkazish'));
  });

  await t.test('admin: holatlar ketma-ketligi, orqaga qaytmaydi, mijoz o‘zgartira olmaydi', async () => {
    const id = first.id;
    assert.equal((await api('PATCH', `/api/admin/orders/${id}/status`, { status: 'accepted' }, cust.token)).status, 403);
    let r = await api('PATCH', `/api/admin/orders/${id}/status`, { status: 'preparing' }, adminTok); assert.equal(r.status, 200);
    r = await api('PATCH', `/api/admin/orders/${id}/status`, { status: 'accepted' }, adminTok); assert.equal(r.status, 409);
    r = await api('PATCH', `/api/admin/orders/${id}/status`, { status: 'courier' }, adminTok); assert.equal(r.status, 400, 'olib ketishda courier yo‘q');
    r = await api('PATCH', `/api/admin/orders/${id}/status`, { status: 'ready' }, adminTok); assert.equal(r.status, 200);
    r = await api('PATCH', `/api/admin/orders/${id}/status`, { status: 'delivered' }, adminTok); assert.equal(r.status, 200);
    r = await api('PATCH', `/api/admin/orders/${id}/status`, { status: 'cancelled' }, adminTok); assert.equal(r.status, 409);
    r = await api('GET', `/api/orders/${id}`, undefined, cust.token); assert.deepEqual(r.body.order.history.map(h => h.s), ['new', 'preparing', 'ready', 'delivered']);
  });
  await t.test('birinchi buyurtma 3% keshbek — faqat yetkazilgach, bir marta', async () => {
    let me = (await api('GET', '/api/me', undefined, cust.token)).body.user;
    assert.equal(me.bonusBalance, 900); assert.equal(me.cashbackUsed, true); // 30000 * 3%
    const o2 = await api('POST', '/api/orders', order({ useBonus: true }), cust.token); assert.equal(o2.body.order.bonusUsed, 900); assert.equal(o2.body.order.total, 30000 - 900);
    assert.equal(o2.body.user.bonusBalance, 0);
    await api('PATCH', `/api/admin/orders/${o2.body.order.id}/status`, { status: 'cancelled' }, adminTok);
    me = (await api('GET', '/api/me', undefined, cust.token)).body.user; assert.equal(me.bonusBalance, 900, 'bekor qilinganda keshbek qaytadi');
    const o3 = await api('POST', '/api/orders', order(), cust.token);
    for (const s of ['accepted', 'preparing', 'ready', 'delivered']) await api('PATCH', `/api/admin/orders/${o3.body.order.id}/status`, { status: s }, adminTok);
    me = (await api('GET', '/api/me', undefined, cust.token)).body.user; assert.equal(me.bonusBalance, 900, 'ikkinchi buyurtmaga keshbek yo‘q');
  });

  await t.test('referal: do‘st birinchi yetkazilgan buyurtmasida hisoblanadi; 10 ta = bepul hot dog', async () => {
    const owner = (await api('GET', '/api/me', undefined, cust.token)).body.user;
    let freeCount = 0;
    for (let i = 0; i < 10; i++) {
      const ph = '+99894000' + String(1000 + i);
      const f = await api('POST', '/api/auth/phone', { phone: ph, pin: '1111', create: true, name: 'Friend' + i });
      assert.equal((await api('POST', '/api/me/apply-ref', { code: owner.refCode }, f.body.token)).status, 200);
      assert.equal((await api('POST', '/api/me/apply-ref', { code: owner.refCode }, f.body.token)).status, 409);
      const o = await api('POST', '/api/orders', order({ phone: ph }), f.body.token);
      if (i === 0) assert.equal((await api('GET', '/api/me', undefined, cust.token)).body.user.friendCount, 0, 'buyurtma yetkazilmaguncha hisoblanmaydi');
      for (const s of ['accepted', 'ready', 'delivered']) await api('PATCH', `/api/admin/orders/${o.body.order.id}/status`, { status: s }, adminTok);
      freeCount++;
    }
    const me = (await api('GET', '/api/me', undefined, cust.token)).body.user;
    assert.equal(me.friendCount, 10); assert.equal(me.freeAvailable, 1);
    assert.equal((await api('POST', '/api/me/apply-ref', { code: owner.refCode }, cust.token)).status, 400, 'o‘z kodi');
    const free = await api('POST', '/api/orders', order({ items: [{ pid: 'p2', qty: 1, free: true }] }), cust.token);
    assert.equal(free.status, 201); assert.equal(free.body.order.total, 0); assert.equal(free.body.user.freeAvailable, 0);
    const again = await api('POST', '/api/orders', order({ items: [{ pid: 'p2', qty: 1, free: true }] }), cust.token); assert.equal(again.status, 409);
  });

  await t.test('adminlar soni 3 tadan oshmaydi', async () => {
    const mk = async (n) => { const r = await api('POST', '/api/auth/register', { email: `adm${n}@gmail.com`, password: 'parol-parol1', phone: '+99890555000' + n }); return r.body; };
    const a1 = await mk(1), a2 = await mk(2), a3 = await mk(3);
    let r = await api('POST', '/api/admin/admins', { email: 'adm1@gmail.com' }, adminTok); assert.equal(r.status, 200);
    r = await api('POST', '/api/admin/admins', { email: 'adm2@gmail.com' }, adminTok); assert.equal(r.status, 200);
    r = await api('POST', '/api/admin/admins', { email: 'adm3@gmail.com' }, adminTok); assert.equal(r.status, 409); assert.equal(r.body.error.code, 'ADMIN_LIMIT');
    r = await api('POST', '/api/admin/admins', { email: 'adm1@gmail.com' }, adminTok); assert.equal(r.status, 409);
    assert.equal((await api('POST', '/api/admin/admins', { email: 'adm3@gmail.com' }, a1.token)).status, 409, 'yangi admin ham limitdan o‘ta olmaydi');
    assert.equal((await api('GET', '/api/admin/state', undefined, a1.token)).status, 200, 'yangi admin kira oladi');
    assert.equal((await api('POST', '/api/admin/admins', { email: 'ali@gmail.com' }, cust.token)).status, 403);
    // telefon-PIN hisobi admin bo‘la olmaydi
    r = await api('DELETE', `/api/admin/admins/${a1.user.id}`, undefined, adminTok); assert.equal(r.status, 200);
    assert.equal((await api('GET', '/api/admin/state', undefined, a1.token)).status, 401, 'olib tashlangach sessiya ham yopiladi');
    r = await api('POST', '/api/admin/admins', { email: 'adm3@gmail.com' }, adminTok); assert.equal(r.status, 200);
    void a2; void a3;
  });

  await t.test('admin: mahsulot, sozlama, logo, kategoriya', async () => {
    let r = await api('PUT', '/api/admin/products/p1', { name: 'Hot Dog Mini+', cat: 'hotdog', price: 11000, cost: 6000, desc: 'yangi', active: true }, adminTok); assert.equal(r.status, 200);
    r = await api('GET', '/api/menu'); const p1 = r.body.products.find(p => p.id === 'p1'); assert.equal(p1.name, 'Hot Dog Mini+'); assert.equal(p1.price, 11000);
    const o = await api('POST', '/api/orders', order({ items: [{ pid: 'p1', qty: 1 }] }), cust.token); assert.equal(o.body.order.subtotal, 11000, 'yangi narx amal qiladi');
    r = await api('PUT', '/api/admin/products/p1', { name: 'x', cat: 'hotdog', price: -5 }, adminTok); assert.equal(r.status, 400);
    r = await api('PUT', '/api/admin/products/p1', { name: 'x', cat: 'yoq', price: 5 }, adminTok); assert.equal(r.status, 400);
    r = await api('PUT', '/api/admin/products/p1', { name: 'x', cat: 'hotdog', price: 5, img: 'javascript:alert(1)' }, adminTok); assert.equal(r.status, 400);
    r = await api('PUT', '/api/admin/products/p3', { name: 'Yashirin', cat: 'hotdog', price: 1000, active: false }, adminTok);
    assert.ok(!(await api('GET', '/api/menu')).body.products.some(p => p.id === 'p3'), 'o‘chirilgan mahsulot menyuda yo‘q');
    assert.equal((await api('POST', '/api/orders', order({ items: [{ pid: 'p3', qty: 1 }] }), cust.token)).status, 409);
    const png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
    r = await api('PUT', '/api/admin/settings', { brand: 'NEW BRAND', logo: png, heroImg1: png, catImgs: { burger: png, zzz: png }, cashbackPct: 5, open: true }, adminTok); assert.equal(r.status, 200);
    r = await api('GET', '/api/menu'); assert.equal(r.body.settings.brand, 'NEW BRAND'); assert.equal(r.body.settings.logo, png); assert.deepEqual(Object.keys(r.body.settings.catImgs), ['burger']);
    r = await api('PUT', '/api/admin/settings', { logo: 'data:text/html;base64,AAAA' }, adminTok); assert.equal(r.status, 400);
    r = await api('PUT', '/api/admin/settings', { logo: 'data:image/png;base64,' + 'A'.repeat(460000) }, adminTok); assert.equal(r.status, 400);
    r = await api('PUT', '/api/admin/settings', { cats: [{ id: 'burger', uz: 'Burger', e: '🍔' }] }, adminTok); assert.equal(r.status, 409); assert.equal(r.body.error.code, 'CAT_IN_USE');
    const cats = (await api('GET', '/api/menu')).body.settings.cats.concat([{ id: 'desert', uz: 'Desert', e: '🍰' }]);
    r = await api('PUT', '/api/admin/settings', { cats }, adminTok); assert.equal(r.status, 200);
    r = await api('PUT', '/api/admin/products/new', { name: 'Tort', cat: 'desert', price: 20000, cost: 9000 }, adminTok); assert.equal(r.status, 200); assert.ok(r.body.id.startsWith('p'));
  });

  await t.test('yopiq filial buyurtma qabul qilmaydi', async () => {
    await api('PUT', '/api/admin/settings', { open: false }, adminTok);
    const r = await api('POST', '/api/orders', order(), cust.token); assert.equal(r.status, 409); assert.equal(r.body.error.code, 'CLOSED');
    await api('PUT', '/api/admin/settings', { open: true }, adminTok);
  });

  await t.test('admin ma’lumotlari, hisobot, CSV (formula inyeksiyasiga qarshi)', async () => {
    const o = await api('POST', '/api/orders', order({ name: '=HYPERLINK("x")' }), cust.token); assert.equal(o.status, 201);
    let r = await api('GET', '/api/admin/state', undefined, adminTok);
    assert.ok(r.body.orders.length > 5); assert.ok('cost' in r.body.orders[0].items[0]); assert.ok(r.body.products.every(p => 'cost' in p)); assert.ok(r.body.customers.length > 5);
    assert.ok(!JSON.stringify(r.body).includes('pass_hash'));
    r = await api('GET', '/api/admin/report?days=7', undefined, adminTok); assert.equal(r.status, 200); assert.ok(r.body.days.length >= 1); assert.ok(r.body.days[0].revenue > 0);
    r = await api('GET', '/api/admin/export', undefined, adminTok); assert.equal(r.status, 200); assert.ok(r.body.csv.includes("'=HYPERLINK")); assert.ok(!r.body.csv.includes(',=HYPERLINK'));
    assert.equal((await api('GET', '/api/admin/export?from=bad', undefined, adminTok)).status, 400);
  });

  await t.test('ERP (ombor/xarajat/qarz) saqlanadi va tekshiriladi', async () => {
    let r = await api('PUT', '/api/admin/erp/expenses', { list: [{ id: 'e1', date: Date.now(), cat: 'Bozorlik', amount: 50000, note: 'un' }] }, adminTok); assert.equal(r.status, 200);
    assert.equal((await api('GET', '/api/admin/state', undefined, adminTok)).body.expenses[0].amount, 50000);
    assert.equal((await api('PUT', '/api/admin/erp/expenses', { list: [{ id: 'e1', date: 1, cat: 'x', amount: 'abc' }] }, adminTok)).status, 400);
    assert.equal((await api('PUT', '/api/admin/erp/hack', { list: [] }, adminTok)).status, 404);
    assert.equal((await api('PUT', '/api/admin/erp/expenses', { list: [] }, cust.token)).status, 403);
  });

  await t.test('hisobni o‘chirish shaxsiy ma’lumotni anonimlaydi', async () => {
    const f = await api('POST', '/api/auth/phone', { phone: '+998931119999', pin: '5555', create: true, name: 'Del' });
    const o = await api('POST', '/api/orders', order({ phone: '+998931119999', name: 'Del Del' }), f.body.token); assert.equal(o.status, 201);
    assert.equal((await api('POST', '/api/me/delete', { secret: '0000' }, f.body.token)).status, 401);
    assert.equal((await api('POST', '/api/me/delete', { secret: '5555' }, f.body.token)).status, 200);
    assert.equal((await api('GET', '/api/me', undefined, f.body.token)).status, 401);
    const st = (await api('GET', '/api/admin/state', undefined, adminTok)).body;
    const ord = st.orders.find(x => x.id === o.body.order.id); assert.equal(ord.customer.phone, ''); assert.equal(ord.customer.name, ''); assert.ok(ord.total > 0);
    const re = await api('POST', '/api/auth/phone', { phone: '+998931119999', pin: '5555' }); assert.equal(re.status, 404, 'raqam qayta ro‘yxatdan o‘tishi mumkin');
    void 0;
  });

  await t.test('reset parol talab qiladi', async () => {
    assert.equal((await api('POST', '/api/admin/reset', { password: 'wrong' }, adminTok)).status, 401);
    assert.equal((await api('POST', '/api/admin/reset', { password: ADMIN.password }, cust.token)).status, 403);
  });
});

test('Telegram ishlamasa ham buyurtma saqlanadi', async t => {
  const S = await startServer({ SETUP_KEY: SETUP, TELEGRAM_BOT_TOKEN: 'SECRETTOKEN', TELEGRAM_CHAT_IDS: '1', TELEGRAM_API_BASE: 'http://127.0.0.1:9' });
  t.after(() => S.stop());
  const c = await S.api('POST', '/api/auth/phone', { phone: '+998900000001', pin: '1234', create: true, name: 'Tg Test' });
  const r = await S.api('POST', '/api/orders', order(), c.body.token);
  assert.equal(r.status, 201);
  await new Promise(res => setTimeout(res, 4500));
  assert.ok(!S.logs.join('').includes('SECRETTOKEN'), 'token logga tushmasin');
  assert.ok(S.logs.join('').includes('telegram_failed'));
});

test('rate limit: buyurtma va kirish', async t => {
  const S = await startServer({ RL_AUTH_MAX: '20', RL_ORDER_MAX: '3' });
  t.after(() => S.stop());
  const c = (await S.api('POST', '/api/auth/phone', { phone: '+998900000009', pin: '1234', create: true, name: 'Rl Test' })).body;
  const codes = []; for (let i = 0; i < 5; i++) codes.push((await S.api('POST', '/api/orders', order(), c.token)).status);
  assert.deepEqual(codes, [201, 201, 201, 429, 429]);
  let last;
  for (let i = 0; i < 25; i++) last = await S.api('POST', '/api/auth/login', { email: `x${i}@gmail.com`, password: 'qwertyuiop' });
  assert.equal(last.status, 429); assert.ok(last.headers.get('retry-after'));
});

test('CORS: faqat ruxsat etilgan originlar; noto‘g‘ri JSON; katta so‘rov', async t => {
  const S = await startServer({});
  t.after(() => S.stop());
  let r = await fetch(S.base + '/api/menu', { headers: { origin: 'https://localhost' } }); assert.equal(r.headers.get('access-control-allow-origin'), 'https://localhost');
  r = await fetch(S.base + '/api/menu', { headers: { origin: 'https://evil.example' } }); assert.equal(r.headers.get('access-control-allow-origin'), null);
  r = await fetch(S.base + '/api/auth/login', { method: 'POST', body: '{bad' }); assert.equal(r.status, 400);
  r = await fetch(S.base + '/api/auth/login', { method: 'POST', body: 'x'.repeat(3.2e6) }).catch(() => ({ status: 'closed' })); assert.ok(r.status === 413 || r.status === 'closed');
  r = await fetch(S.base + '/api/nope'); assert.equal(r.status, 404);
});

test('SSE: admin yangi buyurtma haqida real vaqtda xabar oladi', async t => {
  const S = await startServer({ SETUP_KEY: SETUP });
  t.after(() => S.stop());
  const adm = (await S.api('POST', '/api/auth/bootstrap-admin', ADMIN)).body;
  const cust = (await S.api('POST', '/api/auth/phone', { phone: '+998900000002', pin: '1234', create: true, name: 'Sse Test' })).body;
  const ctrl = new AbortController();
  const res = await fetch(S.base + '/api/stream', { headers: { authorization: 'Bearer ' + adm.token }, signal: ctrl.signal });
  assert.equal(res.status, 200);
  const reader = res.body.getReader(); let buf = '';
  const got = (async () => { for (;;) { const { value, done } = await reader.read(); if (done) return ''; buf += Buffer.from(value).toString(); if (buf.includes('order_new')) return buf; } })();
  await new Promise(r => setTimeout(r, 200));
  const o = await S.api('POST', '/api/orders', order(), cust.token);
  const txt = await Promise.race([got, new Promise(r => setTimeout(() => r('TIMEOUT'), 3000))]);
  ctrl.abort();
  assert.ok(txt.includes('order_new') && txt.includes(o.body.order.id));
  const noAuth = await fetch(S.base + '/api/stream'); assert.equal(noAuth.status, 401);
});
