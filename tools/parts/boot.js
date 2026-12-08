/* ---------- Ishga tushirish, orqaga tugmasi, xato ekranlari ---------- */
let BOOTING = true, BOOTED = false;
function hideSplash() {
  const sp = document.getElementById('splash');
  if (sp) { sp.classList.add('off'); setTimeout(() => { const s2 = document.getElementById('splash'); if (s2) s2.remove(); }, 500); }
  try { const P = CAP(); if (P.SplashScreen) P.SplashScreen.hide(); } catch (e) { /* web */ }
}
let _exitAt = 0;
function exitConfirm() {
  const n = Date.now();
  if (n - _exitAt < 2200) { try { const P = CAP(); if (P.App && P.App.exitApp) P.App.exitApp(); } catch (e) { /* web */ } return; }
  _exitAt = n; toast(t('exit_again'));
}
function androidBack() {
  if ($('#modal-root').innerHTML) return closeSheet();
  if (authVisible()) {
    if (AUTH.fatal) return exitConfirm();
    if (AUTH.bootstrap) return ACT.aBootBack();
    if (AUTH.mode === 'phone' && AUTH.step === 'create') { captureAuth(); AUTH.step = 'phone'; return renderAuth(); }
    return exitConfirm();
  }
  if (UI.admin) return exitConfirm();
  if (UI.stack.length) return back();
  if (UI.route !== 'home') return go('home');
  exitConfirm();
}
function nativeSetup() {
  const P = CAP();
  const soft = fn => { try { const r = fn(); if (r && r.catch) r.catch(() => {}); } catch (e) { /* ixtiyoriy */ } };
  soft(() => P.SystemBars && P.SystemBars.setStyle({ style: 'DARK' }));
  soft(() => P.StatusBar && P.StatusBar.setStyle({ style: 'DARK' }));
  try { if (P.App) { P.App.addListener('backButton', androidBack); P.App.addListener('appStateChange', s => { if (s && s.isActive && U.loggedIn) { startStream(); refreshData(); } }); } } catch (e) { /* ixtiyoriy */ }
}
async function startup() {
  const t0 = Date.now();
  BOOTING = true;
  const wd = setTimeout(() => { if (BOOTING) { BOOTING = false; showFatal(t('e_net')); } }, 25000);
  try {
    try { const p = new URLSearchParams(location.search), code = (p.get('r') || '').trim().toUpperCase(); if (/^[A-Z]{4}$/.test(code)) { LS.set('qb_pref', code); U.pendingRef = code; } } catch (e) { /* havola yo‘q */ }
    const h = await api('GET', '/api/health', undefined, { timeout: 12000 });
    AUTH.needsBootstrap = !!h.needsBootstrap;
    await loadMenu();
    if (TOKEN) {
      try { const r = await api('GET', '/api/me'); applyProfile(r.user); }
      catch (e) { if (e.status === 401) { TOKEN = ''; LS.del('qb_token'); } else throw e; }
    }
    const wait = Math.max(0, 1200 - (Date.now() - t0));
    if (!BOOTING) return;
    AUTH.fatal = '';
    if (U.loggedIn && TOKEN) { hideAuth(); await enterApp(); } else { showAuth(); }
    BOOTING = false; BOOTED = true; clearTimeout(wd);
    setTimeout(hideSplash, wait);
  } catch (e) {
    clearTimeout(wd);
    if (!BOOTING) return;
    BOOTING = false;
    showFatal(e && e.message ? e.message : t('e_net'));
    setTimeout(hideSplash, Math.max(0, 600 - (Date.now() - t0)));
  }
}
window.addEventListener('error', ev => { try { if (!BOOTED && BOOTING) return; console.error(ev.message); } catch (e) { /* jim */ } });
window.addEventListener('unhandledrejection', ev => { try { console.error(ev.reason); } catch (e) { /* jim */ } });
nativeSetup();
applyBranding();
startup();
