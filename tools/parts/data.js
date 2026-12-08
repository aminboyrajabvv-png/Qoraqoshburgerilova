/* ---------- Server bilan ishlash: menyu, buyurtmalar, real vaqt ---------- */
function setNet(msg) { const el = $('#net'); if (!el) return; if (msg) { el.textContent = msg; el.classList.add('on'); } else el.classList.remove('on'); }
window.addEventListener('offline', () => setNet(t('offline')));
window.addEventListener('online', () => { setNet(''); if (U.loggedIn) { startStream(); refreshData(); } });
function applyBranding() {
  const lg = $('#splashLogo'), br = $('#splashBrand'), sl = $('#splashSlogan');
  if (lg) lg.src = S.settings.splashImg || logoSrc();
  if (br) br.textContent = S.settings.brand; if (sl) sl.textContent = S.settings.slogan;
  document.title = S.settings.brand;
}
async function loadMenu() {
  const r = await api('GET', '/api/menu');
  if (U.role !== 'admin') S.products = r.products;
  S.settings = Object.assign({}, S.settings, r.settings);
  saveS(); rebuildCats(); applyBranding();
}
async function loadAdmin() {
  const r = await api('GET', '/api/admin/state?days=90');
  Object.assign(S, { orders: r.orders, customers: r.customers, products: r.products, inventory: r.inventory, expenses: r.expenses, debts: r.debts, audit: r.audit, admins: r.admins, maxAdmins: r.maxAdmins });
  S.settings = Object.assign({}, S.settings, r.settings);
  rebuildCats(); applyBranding();
}
const stLabel = (o, s) => s === 'delivered' && o.deliveryType === 'pickup' ? t('st_picked') : t('st_' + s);
function notify(text) { U.notifs.unshift({ t: Date.now(), text, read: false }); U.notifs = U.notifs.slice(0, 50); saveU(); }
async function loadOrders() {
  const r = await api('GET', '/api/orders');
  const old = Object.fromEntries(S.orders.map(o => [o.id, o.status]));
  r.orders.forEach(o => { if (old[o.id] && old[o.id] !== o.status) { notify('#' + o.id.slice(-6).toUpperCase() + ' — ' + stLabel(o, o.status)); toast('🔔 ' + stLabel(o, o.status)); } });
  S.orders = r.orders; applyProfile(r.user); refresh();
}
let _rfBusy = false;
async function refreshData() {
  if (!U.loggedIn || _rfBusy) return; _rfBusy = true;
  try {
    if (U.role === 'admin') { await loadAdmin(); if (!isTyping() && !UI.dirty) renderAdmin(); }
    else { await Promise.all([loadMenu(), loadOrders()]); }
    setNet(navigator.onLine === false ? t('offline') : '');
  } catch (e) { if (e.code === 'NETWORK') setNet(navigator.onLine === false ? t('offline') : ''); }
  finally { _rfBusy = false; }
}
const isTyping = () => { const a = document.activeElement; return !!(a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && $('#admin').contains(a)); };
function beep() {
  try { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = new C(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.value = 0.15; o.connect(g); g.connect(c.destination); o.start(); setTimeout(() => { o.stop(); c.close(); }, 260); } catch (e) { /* ovoz ruxsati yo‘q */ }
}
let STREAM = { ctl: null, run: false, retry: 0 }, _rfT = 0;
function startStream() { if (STREAM.run || !TOKEN) return; STREAM.run = true; streamLoop(); }
function stopStream() { STREAM.run = false; try { if (STREAM.ctl) STREAM.ctl.abort(); } catch (e) { /* yopilgan */ } STREAM.ctl = null; }
async function streamLoop() {
  while (STREAM.run && TOKEN) {
    try {
      STREAM.ctl = new AbortController();
      const r = await fetch(API_BASE + '/api/stream', { headers: { authorization: 'Bearer ' + TOKEN }, signal: STREAM.ctl.signal });
      if (r.status === 401) { STREAM.run = false; sessionExpired(); return; }
      if (!r.ok || !r.body) throw new Error('stream ' + r.status);
      STREAM.retry = 0;
      const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '';
      for (;;) {
        const { value, done } = await rd.read(); if (done) break;
        buf += dec.decode(value, { stream: true });
        let i; while ((i = buf.indexOf('\n\n')) >= 0) { const blk = buf.slice(0, i); buf = buf.slice(i + 2); onStreamEvent(blk); }
      }
    } catch (e) { if (!STREAM.run) return; }
    if (!STREAM.run) return;
    STREAM.retry = Math.min(STREAM.retry + 1, 5);
    await new Promise(res => setTimeout(res, 1000 * 2 ** STREAM.retry));
  }
  STREAM.run = false;
}
function onStreamEvent(blk) {
  let ev = '', data = '';
  blk.split('\n').forEach(l => { if (l.indexOf('event:') === 0) ev = l.slice(6).trim(); else if (l.indexOf('data:') === 0) data += l.slice(5).trim(); });
  if (!ev) return;
  if (ev === 'order_new' && U.role === 'admin') { toast('🛍 Yangi buyurtma!'); beep(); try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) { /* qo‘llab-quvvatlanmaydi */ } }
  clearTimeout(_rfT); _rfT = setTimeout(refreshData, 250);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && U.loggedIn) { startStream(); refreshData(); } });
setInterval(() => { if (U.loggedIn && !document.hidden) refreshData(); }, 30000);

