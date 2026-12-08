/* ---------- Sozlama, API va holat ---------- */
const CFG = window.QB_CONFIG || {};
const API_BASE = String(CFG.API_BASE || '').replace(/\/+$/, '');
const IS_NATIVE = !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform());
/* Capacitor plaginlari bundlersiz: registerPlugin(nom) native sarlavhalar orqali proksi qaytaradi */
const capPlugin = n => { try { return IS_NATIVE ? ((Capacitor.Plugins && Capacitor.Plugins[n]) || Capacitor.registerPlugin(n)) : null; } catch (e) { return null; } };
const LS = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
class ApiErr extends Error { constructor(status, code, message, extra) { super(message); this.status = status; this.code = code; this.extra = extra || {}; } }
let TOKEN = LS.get('qb_token') || '';
async function api(method, path, body, opt) {
  opt = opt || {};
  if (IS_NATIVE && !API_BASE) throw new ApiErr(0, 'NO_SERVER', 'Server manzili sozlanmagan (www/config.js → API_BASE)');
  const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), opt.timeout || 20000);
  let r;
  try {
    r = await fetch(API_BASE + path, { method, signal: ctl.signal, headers: Object.assign({ 'content-type': 'application/json' }, TOKEN ? { authorization: 'Bearer ' + TOKEN } : {}), body: body === undefined ? undefined : JSON.stringify(body) });
  } catch (e) { throw new ApiErr(0, 'NETWORK', t('e_net')); } finally { clearTimeout(to); }
  let j = null; try { j = await r.json(); } catch (e) { /* bo‘sh javob */ }
  if (!r.ok) {
    const er = (j && j.error) || {};
    if (r.status === 401 && er.code === 'UNAUTHORIZED' && TOKEN && !opt.noExpire) { sessionExpired(); }
    throw new ApiErr(r.status, er.code || 'ERROR', er.message || 'Xatolik yuz berdi', er);
  }
  return j || {};
}

const DEF_SETTINGS = { brand: 'QORAQOSH BURGER', slogan: 'Eng mazali burgerlar faqat bizda!', address: 'Qoraqosh, Xonqa tumani', mapsUrl: '', lat: 41.42801, lng: 60.7322, hours: '11:00 – 23:00', phone1: '', phone2: '', card: '', near: 5000, far: 10000, open: true, cashbackPct: 3, refTarget: 10, logo: '', heroImg1: '', heroImg2: '', catImgs: {}, cats: [] };
const _cache = LS.get('qb_menu_v11') || {};
let S = { settings: Object.assign({}, DEF_SETTINGS, _cache.settings), products: _cache.products || [], orders: [], customers: [], inventory: [], expenses: [], debts: [], audit: [], admins: [], maxAdmins: 3 };

const newLocal = () => ({ cart: [], favs: [], coords: null, draft: { type: 'delivery', pay: 'cash', address: '', note: '' }, notifs: [] });
function blankUser() {
  return Object.assign({ id: '', name: '', email: '', phone: '', role: 'guest', refCode: '', lang: LS.get('qb_lang') || 'uz', bonusBalance: 0, friendCount: 0, freeClaimed: 0, freeAvailable: 0, hasOrdered: false, referred: false, loginMethod: '', loginAt: 0, loggedIn: false, pendingRef: LS.get('qb_pref') || '' }, newLocal());
}
let U = blankUser();
function loadLocal() {
  const l = LS.get('qb_local_' + U.id) || {}, n = newLocal();
  U.cart = Array.isArray(l.cart) ? l.cart : n.cart; U.favs = Array.isArray(l.favs) ? l.favs : [];
  U.coords = l.coords || null; U.draft = Object.assign(n.draft, l.draft || {}); U.notifs = Array.isArray(l.notifs) ? l.notifs : [];
}
function applyProfile(p) {
  const changed = p.id !== U.id;
  Object.assign(U, p, { loggedIn: true });
  if (p.lang) LS.set('qb_lang', p.lang);
  if (changed) loadLocal();
}
const saveU = () => { if (U.id) LS.set('qb_local_' + U.id, { cart: U.cart, favs: U.favs, coords: U.coords, draft: U.draft, notifs: U.notifs }); };
const saveS = () => { LS.set('qb_menu_v11', { products: S.products.filter(p => p.active !== false).map(p => ({ id: p.id, cat: p.cat, name: p.name, price: p.price, desc: p.desc, ing: p.ing, img: p.img, active: true })), settings: S.settings }); };

