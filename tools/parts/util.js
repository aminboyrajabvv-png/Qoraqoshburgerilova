/* ---------- Yordamchilar: tashqi havola, ulashish, logotip ---------- */
/* Capacitor plaginlari bundlersiz ishlaydi: har bir plagin registerPlugin orqali native sarlavhadan olinadi (state.js: capPlugin) */
const CAP = () => new Proxy({}, { get: (_, n) => (typeof n === 'string' ? capPlugin(n) : undefined) });
const logoSrc = () => (S.settings && S.settings.logo) || 'img/logo.jpg';
function openExternalUrl(url) {
  if (!/^https?:\/\//i.test(String(url || ''))) return;
  try { const P = CAP(); if (IS_NATIVE && P.Browser) { P.Browser.open({ url }); return; } } catch (e) { /* oddiy ochish */ }
  window.open(url, '_blank', 'noopener');
}
async function shareText(text, url, title) {
  try { const P = CAP(); if (IS_NATIVE && P.Share) { await P.Share.share({ title: title || '', text, url: url || undefined, dialogTitle: title || '' }); return; } } catch (e) { if (/cancel/i.test(String((e && e.message) || ''))) return; }
  try { if (navigator.share) { await navigator.share({ title: title || '', text, url }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  copyText(url ? text + ' ' + url : text);
}
