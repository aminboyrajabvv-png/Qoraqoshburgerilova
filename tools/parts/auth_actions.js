/* ---------- Kirish ekrani harakatlari ---------- */
Object.assign(ACT, {
  aMode: d => { captureAuth(); AUTH.mode = d.m; AUTH.step = 'phone'; renderAuth(); },
  aSub: d => { captureAuth(); AUTH.sub = d.s; renderAuth(); },
  aShow: () => { captureAuth(); const p = $('#au_pass').value; AUTH.show = !AUTH.show; renderAuth(); $('#au_pass').value = p; },
  aLang: d => { U.lang = d.v; LS.set('qb_lang', d.v); captureAuth(); renderAuth(); },
  aBoot: () => { captureAuth(); AUTH.bootstrap = true; renderAuth(); },
  aBootBack: () => { captureAuth(); AUTH.bootstrap = false; renderAuth(); },
  aRetry: () => { const b = document.querySelector('#auth .btn'); if (b) { b.disabled = true; b.textContent = '…'; } startup(); },
  aGmail: () => {
    captureAuth(); const reg = AUTH.sub === 'register', pass = $('#au_pass').value;
    if (!AUTH.email.trim()) return toast(t('a_need_email'));
    if (!pass) return toast(t('a_need_pass'));
    if (reg && pass.length < 8) return toast(t('a_hint_pw'));
    if (reg && AUTH.name.trim().length < 2) return toast(t('needName'));
    authCall(() => reg ? api('POST', '/api/auth/register', { email: AUTH.email, password: pass, phone: AUTH.phone, name: AUTH.name }) : api('POST', '/api/auth/login', { email: AUTH.email, password: pass }));
  },
  aPhone: () => {
    captureAuth(); const pin = readPin('pin'), create = AUTH.step === 'create';
    if (phoneFull(AUTH.pphone).length < 13) return toast(t('needPhone'));
    if (!/^\d{4}$/.test(pin)) return toast(t('a_code'));
    if (create) {
      if (pin !== readPin('pin2')) return toast(t('a_code_mismatch'));
      if (AUTH.name.trim().length < 2) return toast(t('needName'));
    }
    authCall(() => api('POST', '/api/auth/phone', { phone: phoneFull(AUTH.pphone), pin, create, name: AUTH.name }));
  },
  aBootGo: () => {
    captureAuth(); const pass = $('#au_pass').value, key = $('#au_key').value;
    if (!AUTH.email.trim() || !pass || !key) return toast(t('a_need_pass'));
    authCall(() => api('POST', '/api/auth/bootstrap-admin', { email: AUTH.email, password: pass, phone: AUTH.phone, name: AUTH.name, setupKey: key }));
  },
  delAcc: () => openSheet(`<h3>🗑 ${t('del_acc')}</h3><div class="mut" style="margin-bottom:10px;line-height:1.5">${t('del_q')}</div><label class="fl"><span>${t('a_pass')} / ${t('a_code')}</span><input id="del_secret" type="password" autocomplete="off"></label><div class="row" style="margin-top:12px"><button class="btn" data-act="closeSheet">${t('no')}</button><button class="btn red" id="del_go">${t('del_acc')}</button></div>`, () => {
    $('#del_go').onclick = async () => {
      const secret = $('#del_secret').value; if (!secret) return;
      try { await api('POST', '/api/me/delete', { secret }); closeSheet(); await doLogout(true); toast(t('del_ok')); } catch (e) { toast(e.message); }
    };
  }),
  privacy: () => openExternalUrl(CFG.PRIVACY_URL || ((API_BASE || (IS_NATIVE ? '' : location.origin)) + '/privacy.html'))
});
document.addEventListener('input', e => {
  const el = e.target; if (!el.classList || !el.classList.contains('pb')) return;
  el.value = el.value.replace(/\D/g, '').slice(-1);
  if (el.value && el.nextElementSibling) el.nextElementSibling.focus();
});
document.addEventListener('keydown', e => {
  const el = e.target; if (!el || !el.classList) return;
  if (el.classList.contains('pb') && e.key === 'Backspace' && !el.value && el.previousElementSibling) el.previousElementSibling.focus();
  if (e.key === 'Enter' && el.closest && el.closest('#auth')) { const b = $('#auth .au-go'); if (b) b.click(); }
});
document.addEventListener('paste', e => {
  const el = e.target; if (!el || !el.classList || !el.classList.contains('pb')) return;
  const d = ((e.clipboardData && e.clipboardData.getData('text')) || '').replace(/\D/g, '').slice(0, 4);
  if (d) { e.preventDefault(); Array.from(el.parentElement.children).forEach((b, i) => { b.value = d[i] || ''; }); }
});
