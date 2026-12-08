/* ---------- Kirish ekrani (Gmail+parol / telefon+4 raqamli kod) ---------- */
const AUTH = { mode: 'gmail', sub: 'login', step: 'phone', needsBootstrap: false, bootstrap: false, busy: false, show: false, email: '', name: '', phone: '', pphone: '', pin: '', fatal: '' };
function showAuth() { document.body.classList.add('authmode'); $('#auth').classList.add('on'); renderAuth(); }
function hideAuth() { document.body.classList.remove('authmode'); const a = $('#auth'); a.classList.remove('on'); a.innerHTML = ''; }
const authVisible = () => $('#auth').classList.contains('on');
const pinBoxes = id => `<div class="au-pin" data-pin="${id}">${[0, 1, 2, 3].map(i => `<input class="pb" inputmode="numeric" pattern="[0-9]*" maxlength="1" type="password" autocomplete="off" aria-label="${i + 1}" data-i="${i}">`).join('')}</div>`;
const readPin = id => Array.from(document.querySelectorAll(`[data-pin="${id}"] .pb`)).map(i => i.value).join('');
function fillPin(id, v) { Array.from(document.querySelectorAll(`[data-pin="${id}"] .pb`)).forEach((b, i) => { b.value = v[i] || ''; }); }
function gmailForm() {
  const a = AUTH, reg = a.sub === 'register';
  return `<div class="au-seg"><button class="${!reg ? 'on' : ''}" data-act="aSub" data-s="login">${t('a_login')}</button><button class="${reg ? 'on' : ''}" data-act="aSub" data-s="register">${t('a_register')}</button></div>
  ${reg ? `<label class="fl"><span>${t('a_name')}</span><input id="au_name" autocomplete="name" value="${esc(a.name)}"></label>` : ''}
  <label class="fl"><span>${t('a_email')}</span><input id="au_email" type="email" inputmode="email" autocomplete="email" autocapitalize="none" placeholder="name@gmail.com" value="${esc(a.email)}"></label>
  ${reg ? `<label class="fl"><span>${t('a_phone_l')}</span><input id="au_phone" inputmode="tel" autocomplete="tel" placeholder="+998 90 123 45 67" value="${esc(a.phone)}"></label>` : ''}
  <label class="fl"><span>${t('a_pass')}</span><div class="au-pw"><input id="au_pass" type="${a.show ? 'text' : 'password'}" autocomplete="${reg ? 'new-password' : 'current-password'}"><button type="button" data-act="aShow" aria-label="👁">${a.show ? '🙈' : '👁'}</button></div></label>
  ${reg ? `<div class="mut" style="margin-bottom:10px">${t('a_hint_pw')}</div>` : ''}
  <button class="btn gold au-go" data-act="aGmail">${reg ? t('a_register') : t('a_go')}</button>`;
}
function phoneForm() {
  const a = AUTH, create = a.step === 'create';
  return `<label class="fl"><span>${t('a_phone_l')}</span><div class="au-ph"><b>+998</b><input id="au_pphone" inputmode="tel" autocomplete="tel-national" placeholder="90 123 45 67" value="${esc(a.pphone)}"></div></label>
  ${create ? `<div class="hint" style="margin-bottom:6px">${t('a_newphone')}</div><label class="fl"><span>${t('a_name')}</span><input id="au_name" autocomplete="name" value="${esc(a.name)}"></label>` : ''}
  <div class="fl"><span>${t('a_code')}</span>${pinBoxes('pin')}</div>
  ${create ? `<div class="fl"><span>${t('a_code2')}</span>${pinBoxes('pin2')}</div>` : `<div class="mut" style="margin-bottom:10px">${t('a_hint_phone')}</div>`}
  <button class="btn gold au-go" data-act="aPhone">${create ? t('a_create') : t('a_go')}</button>`;
}
function bootstrapForm() {
  const a = AUTH;
  return `<h3 style="margin-bottom:6px">🛡 ${t('a_bootstrap')}</h3>
  <label class="fl"><span>${t('a_name')}</span><input id="au_name" value="${esc(a.name)}"></label>
  <label class="fl"><span>${t('a_email')}</span><input id="au_email" type="email" autocapitalize="none" value="${esc(a.email)}"></label>
  <label class="fl"><span>${t('a_phone_l')}</span><input id="au_phone" inputmode="tel" placeholder="+998 90 123 45 67" value="${esc(a.phone)}"></label>
  <label class="fl"><span>${t('a_pass')} (≥ 10)</span><input id="au_pass" type="password" autocomplete="new-password"></label>
  <label class="fl"><span>${t('a_setupkey')}</span><input id="au_key" type="password" autocomplete="off"></label>
  <button class="btn gold au-go" data-act="aBootGo">${t('a_create')}</button>`;
}
function renderAuth() {
  const a = AUTH, o = $('#auth');
  if (a.fatal) {
    o.innerHTML = `<div class="au-wrap"><div class="au-top"><img class="au-logo" src="${esc(logoSrc())}" alt=""><b>${esc(S.settings.brand)}</b></div><div class="au-card" style="text-align:center"><div style="font-size:38px">📡</div><h3 style="margin:8px 0">${t('e_net')}</h3><div class="mut" style="margin-bottom:14px">${esc(a.fatal)}</div><button class="btn gold" data-act="aRetry">${t('e_retry')}</button></div></div>`;
    return;
  }
  const body = a.bootstrap ? bootstrapForm() : a.mode === 'gmail' ? gmailForm() : phoneForm();
  o.innerHTML = `<div class="au-wrap">
    <div class="au-lang">${['uz', 'ru', 'en'].map(l => `<button class="${U.lang === l ? 'on' : ''}" data-act="aLang" data-v="${l}">${l.toUpperCase()}</button>`).join('')}</div>
    <div class="au-top"><img class="au-logo" src="${esc(logoSrc())}" alt=""><b>${esc(S.settings.brand)}</b><span>${esc(S.settings.slogan)}</span></div>
    <div class="au-card">
      ${a.bootstrap ? '' : `<div class="au-tabs"><button class="${a.mode === 'gmail' ? 'on' : ''}" data-act="aMode" data-m="gmail"><i>G</i> ${t('a_google')}</button><button class="${a.mode === 'phone' ? 'on' : ''}" data-act="aMode" data-m="phone">📱 ${t('a_phone')}</button></div>`}
      ${body}
    </div>
    ${a.needsBootstrap && !a.bootstrap ? `<button class="au-link" data-act="aBoot">${t('a_bootstrap')}</button>` : ''}
    ${a.bootstrap ? `<button class="au-link" data-act="aBootBack">‹ ${t('a_login')}</button>` : ''}
  </div>`;
  if (a.mode === 'phone' && !a.bootstrap && a.pin) fillPin('pin', a.pin);
}
function captureAuth() {
  const g = id => { const el = document.getElementById(id); return el ? el.value : null; };
  [['email', 'au_email'], ['name', 'au_name'], ['phone', 'au_phone'], ['pphone', 'au_pphone']].forEach(([k, id]) => { const v = g(id); if (v !== null) AUTH[k] = v; });
  if (document.querySelector('[data-pin="pin"]')) AUTH.pin = readPin('pin');
}
const phoneFull = raw => { let d = String(raw || '').replace(/\D/g, ''); if (d.indexOf('998') === 0 && d.length > 9) d = d.slice(3); return '+998' + d; };
function setBusy(b) { AUTH.busy = b; document.querySelectorAll('#auth .au-go').forEach(x => { x.disabled = b; }); }
async function authCall(fn) {
  if (AUTH.busy) return;
  setBusy(true);
  try { await afterAuth(await fn()); }
  catch (e) {
    if (e.code === 'NO_ACCOUNT' && AUTH.mode === 'phone') { captureAuth(); AUTH.step = 'create'; renderAuth(); toast(t('a_newphone')); }
    else toast(e.message || t('e_net'));
  } finally { setBusy(false); }
}
async function afterAuth(r) {
  TOKEN = r.token; LS.set('qb_token', TOKEN);
  applyProfile(r.user);
  Object.assign(AUTH, { email: '', name: '', phone: '', pphone: '', pin: '', step: 'phone', bootstrap: false });
  hideAuth();
  try { await loadMenu(); } catch (e) { /* kesh bilan davom */ }
  await enterApp();
  toast(t('welcome'));
}
async function enterApp() {
  startStream();
  if (U.role === 'admin') await enterAdmin(); else enterCustomer();
}
function enterCustomer() {
  document.body.classList.remove('adminmode'); UI.admin = false; UI.route = 'home'; UI.stack = [];
  rebuildCats(); render(); loadOrders().catch(() => {}); applyPendingRef();
}
async function enterAdmin() {
  document.body.classList.add('adminmode'); UI.admin = true; UI.tab = 'dashboard';
  renderAdmin();
  try { await loadAdmin(); } catch (e) { toast(e.message); }
  renderAdmin();
}
async function applyPendingRef() {
  if (!U.pendingRef || U.referred || U.hasOrdered || U.pendingRef === U.refCode) return;
  try { const r = await api('POST', '/api/me/apply-ref', { code: U.pendingRef }); applyProfile(r.user); LS.del('qb_pref'); } catch (e) { if (e.status && e.status < 500) LS.del('qb_pref'); }
}
function sessionExpired() { if (!TOKEN || BOOTING) return; toast(t('session_end')); doLogout(true); }
async function doLogout(silent) {
  stopStream();
  if (TOKEN && !silent) { try { await api('POST', '/api/auth/logout', {}, { timeout: 5000 }); } catch (e) { /* oflayn */ } }
  TOKEN = ''; LS.del('qb_token');
  const lang = U.lang;
  U = blankUser(); U.lang = lang;
  S.orders = []; S.customers = []; S.inventory = []; S.expenses = []; S.debts = []; S.audit = []; S.admins = [];
  Object.assign(UI, { route: 'home', cat: 'all', q: '', pid: null, pq: 1, oid: null, otab: 'all', stack: [], useBonus: false, nextId: null, admin: false, tab: 'dashboard', busy: false });
  document.body.classList.remove('adminmode'); const ad = $('#admin'); ad.classList.remove('on'); ad.innerHTML = '';
  closeSheet(); killMap();
  try { const m = await api('GET', '/api/menu', undefined, { timeout: 8000 }); S.products = m.products; S.settings = Object.assign({}, S.settings, m.settings); saveS(); rebuildCats(); } catch (e) { /* kesh */ }
  try { const h = await api('GET', '/api/health', undefined, { timeout: 8000 }); AUTH.needsBootstrap = !!h.needsBootstrap; } catch (e) { /* e'tiborsiz */ }
  Object.assign(AUTH, { mode: 'gmail', sub: 'login', step: 'phone', bootstrap: false, fatal: '' });
  showAuth();
}
function showFatal(msg) {
  const sp = document.getElementById('splash'); if (sp) { sp.classList.add('off'); setTimeout(() => sp.remove(), 400); }
  AUTH.fatal = msg || t('e_net'); showAuth();
}

