/* ---------- Admin harakatlari ---------- */
function saveImg(file, dim, mk) {
  compressImg(file, async d => { await putSettings(mk(d), 'Rasm saqlandi ✓'); }, dim);
}
Object.assign(ACT, {
  aClose: () => { killMap(); renderAdmin(); },
  aReload: async () => { try { await loadAdmin(); renderAdmin(); toast('✓'); } catch (e) { toast(e.message); } },
  aLogout: () => confirmModal(t('logout_q'), () => doLogout()),
  atab: d => { killMap(); UI.tab = d.t; renderAdmin(); $('#admin').scrollTop = 0; },
  aof: d => { UI.aof = d.v; renderAdmin(); },
  reset: () => openSheet(`<h3>♻️ Qaytarish — 0 dan boshlash</h3><div class="mut" style="margin-bottom:10px;line-height:1.5">O‘chiriladi: barcha buyurtmalar, xarajatlar, qarz daftari va amallar tarixi; ombor qoldiqlari 0 ga tushadi; mijozlarning keshbek va do‘stlari tozalanadi.<br><b>Saqlanadi:</b> menyu, sozlamalar va hisoblar.<br>Bu amalni qaytarib bo‘lmaydi.</div><label class="fl"><span>Tasdiqlash uchun admin parolingiz</span><input id="rpass" type="password" autocomplete="current-password"></label><div class="row" style="margin-top:12px"><button class="btn" data-act="closeSheet">Bekor</button><button class="btn red" id="rgo">Ha, 0 dan boshlash</button></div>`, () => {
    $('#rgo').onclick = async () => {
      const v = $('#rpass').value; if (!v) return toast(t('a_need_pass'));
      try { await api('POST', '/api/admin/reset', { password: v }); closeSheet(); await loadAdmin(); renderAdmin(); toast('♻️ Hammasi 0 dan boshlandi'); } catch (e) { toast(e.message); }
    };
  }),
  ostatus: d => {
    const go_ = async () => {
      try { const r = await api('PATCH', '/api/admin/orders/' + encodeURIComponent(d.id) + '/status', { status: d.v }); const i = S.orders.findIndex(o => o.id === d.id); if (i >= 0) S.orders[i] = r.order; renderAdmin(); }
      catch (e) { toast(e.message); try { await loadAdmin(); renderAdmin(); } catch (x) { /* oflayn */ } }
    };
    if (d.v === 'cancelled') confirmModal('Buyurtma bekor qilinsinmi?', go_); else go_();
  },
  exportCsv: async () => {
    const to = new Date(Date.now() + 5 * 3600000).toISOString().slice(0, 10), from = new Date(Date.now() + 5 * 3600000 - 30 * 86400000).toISOString().slice(0, 10);
    try {
      const r = await api('GET', '/api/admin/export?from=' + from + '&to=' + to);
      openSheet(`<h3>⬇️ Eksport (CSV)</h3><div class="mut" style="margin-bottom:8px">${from} — ${to} · ${r.count} ta buyurtma. Nusxalab Excel / Google Sheets ga qo‘ying yoki ulashing.</div><textarea id="csvbox" rows="8" readonly style="font-size:11px;white-space:pre"></textarea><div class="row" style="margin-top:10px"><button class="btn gold" id="csvcopy">${t('copy')}</button><button class="btn" id="csvshare">↗ Ulashish</button></div>`, () => {
        $('#csvbox').value = r.csv;
        $('#csvcopy').onclick = () => copyText(r.csv);
        $('#csvshare').onclick = () => shareText(r.csv, undefined, 'buyurtmalar-' + to + '.csv');
      });
    } catch (e) { toast(e.message); }
  },
  invQty: d => { const i = S.inventory.find(x => x.id === d.id); if (!i) return; i.qty = Math.max(0, +(i.qty + +d.d).toFixed(2)); adminSave('inventory'); },
  invDel: d => confirmModal('Mahsulot o‘chirilsinmi?', () => { S.inventory = S.inventory.filter(x => x.id !== d.id); adminSave('inventory'); }),
  invEdit: d => { const i = S.inventory.find(x => x.id === d.id) || {}; formModal(i.id ? 'Tahrirlash' : 'Yangi ombor mahsuloti', [{ k: 'name', label: 'Nomi', value: i.name }, { k: 'unit', label: 'Birlik (kg, dona, l)', value: i.unit || 'kg' }, { k: 'qty', label: 'Qoldiq', type: 'number', value: i.qty || 0 }, { k: 'minQty', label: 'Minimal qoldiq', type: 'number', value: i.minQty || 0 }, { k: 'price', label: 'Birlik narxi (so‘m)', type: 'number', value: i.price || 0 }], v => { if (!v.name) return toast('Nomini kiriting'); if (i.id) Object.assign(i, v); else S.inventory.push(Object.assign({ id: uid() }, v)); closeSheet(); adminSave('inventory'); }); },
  expEdit: () => formModal('Yangi xarajat', [{ k: 'cat', label: 'Turi', type: 'select', options: ['Bozorlik', 'Ish haqi', 'Kommunal/Ijara', 'Yetkazish/Benzin', 'Reklama', 'Boshqa'].map(x => [x, x]) }, { k: 'amount', label: 'Summa (so‘m)', type: 'number' }, { k: 'note', label: 'Izoh' }], v => { if (!v.amount) return toast('Summani kiriting'); S.expenses.push({ id: uid(), date: Date.now(), cat: v.cat, amount: v.amount, note: v.note }); closeSheet(); adminSave('expenses'); }),
  expDel: d => confirmModal('Xarajat o‘chirilsinmi?', () => { S.expenses = S.expenses.filter(x => x.id !== d.id); adminSave('expenses'); }),
  debtEdit: () => formModal('Nasiya yozish', [{ k: 'name', label: 'Ism' }, { k: 'phone', label: 'Telefon', type: 'tel' }, { k: 'amount', label: 'Summa (so‘m)', type: 'number' }, { k: 'note', label: 'Izoh' }], v => { if (!v.name || !v.amount) return toast('Ism va summani kiriting'); S.debts.push({ id: uid(), date: Date.now(), name: v.name, phone: v.phone, amount: v.amount, note: v.note, paid: false }); closeSheet(); adminSave('debts'); }),
  debtPaid: d => { const x = S.debts.find(z => z.id === d.id); if (x) { x.paid = true; adminSave('debts'); } },
  debtDel: d => confirmModal('Yozuv o‘chirilsinmi?', () => { S.debts = S.debts.filter(x => x.id !== d.id); adminSave('debts'); }),
  prodEdit: d => {
    const p = S.products.find(x => x.id === d.id) || {};
    formModal(p.id ? 'Taomni tahrirlash' : 'Yangi taom', [{ k: 'name', label: 'Nomi', value: p.name }, { k: 'cat', label: 'Kategoriya', type: 'select', value: p.cat || ((S.settings.cats[0] || {}).id), options: (S.settings.cats || []).map(c => [c.id, c.uz]) }, { k: 'price', label: 'Sotuv narxi', type: 'number', value: p.price || 0 }, { k: 'cost', label: 'Tannarx', type: 'number', value: p.cost || 0 }, { k: 'desc', label: 'Tavsif', type: 'textarea', value: p.desc }, { k: 'ing', label: 'Tarkibi (vergul bilan, ixtiyoriy)', value: p.ing || '', ph: 'Kotlet, pishloq, salat' }, { k: 'active', label: 'Faollik', type: 'select', value: p.active === false ? '0' : '1', options: [['1', 'Faol'], ['0', 'O‘chiq']] }, { k: 'img', label: 'Rasm (galereyadan yoki URL)', type: 'image', value: p.img || '' }], async v => {
      if (!v.name || !v.price) return toast('Nomi va narxini kiriting');
      try { await api('PUT', '/api/admin/products/' + (p.id ? encodeURIComponent(p.id) : 'new'), { name: v.name, cat: v.cat, price: v.price, cost: v.cost, desc: v.desc, ing: v.ing, img: v.img, active: v.active !== '0' }); closeSheet(); await loadAdmin(); renderAdmin(); toast('Saqlandi ✓'); } catch (e) { toast(e.message); }
    });
  },
  prodToggle: async d => {
    const p = S.products.find(x => x.id === d.id); if (!p) return;
    try { await api('PUT', '/api/admin/products/' + encodeURIComponent(p.id), { name: p.name, cat: p.cat, price: p.price, cost: p.cost, desc: p.desc, ing: p.ing, img: p.img, active: p.active === false }); await loadAdmin(); renderAdmin(); } catch (e) { toast(e.message); }
  },
  prodDel: d => confirmModal('Taom o‘chirilsinmi?', async () => { try { await api('DELETE', '/api/admin/products/' + encodeURIComponent(d.id)); await loadAdmin(); renderAdmin(); } catch (e) { toast(e.message); } }),
  catEdit: d => {
    const cs = S.settings.cats || [], c = cs.find(x => x.id === d.id) || {};
    formModal(c.id ? 'Kategoriyani tahrirlash' : 'Yangi kategoriya', [{ k: 'e', label: 'Belgi (emoji)', value: c.e || '🍽' }, { k: 'uz', label: 'Nomi (o‘zbekcha)', value: c.uz }, { k: 'ru', label: 'Nomi (ruscha, ixtiyoriy)', value: c.ru }, { k: 'en', label: 'Nomi (inglizcha, ixtiyoriy)', value: c.en }], async v => {
      if (!v.uz) return toast('Nomini kiriting');
      let list;
      if (c.id) list = cs.map(x => x.id === c.id ? { id: c.id, e: v.e || '🍽', uz: v.uz, ru: v.ru || v.uz, en: v.en || v.uz } : x);
      else { let id = slug(v.uz); if (id.length < 2 || cs.some(x => x.id === id)) id = 'c' + Math.random().toString(36).slice(2, 7); list = cs.concat([{ id, e: v.e || '🍽', uz: v.uz, ru: v.ru || v.uz, en: v.en || v.uz }]); }
      closeSheet(); await putSettings({ cats: list }, 'Saqlandi ✓');
    });
  },
  catDel: d => confirmModal('Kategoriya o‘chirilsinmi?', async () => { await putSettings({ cats: (S.settings.cats || []).filter(x => x.id !== d.id) }, 'O‘chirildi'); }),
  friendPlus: async d => { try { await api('POST', '/api/admin/customers/' + encodeURIComponent(d.id) + '/friend-plus', {}); await loadAdmin(); renderAdmin(); toast('+1 ✓'); } catch (e) { toast(e.message); } },
  adminAdd: async () => {
    const email = ($('#adm_email').value || '').trim();
    if (!email) return toast(t('a_need_email'));
    if ((S.admins || []).length >= S.maxAdmins) return toast('Maksimal ' + S.maxAdmins + ' ta admin bo‘lishi mumkin');
    try { const r = await api('POST', '/api/admin/admins', { email }); S.admins = r.admins; renderAdmin(); toast('Admin qo‘shildi ✓'); } catch (e) { toast(e.message); }
  },
  adminDel: d => confirmModal('Admin olib tashlansinmi?', async () => { try { const r = await api('DELETE', '/api/admin/admins/' + encodeURIComponent(d.id)); S.admins = r.admins; renderAdmin(); } catch (e) { toast(e.message); } }),
  imgClear: d => {
    const k = d.k;
    if (k.indexOf('cat:') === 0) { const m = Object.assign({}, S.settings.catImgs); delete m[k.slice(4)]; putSettings({ catImgs: m }, 'Saqlandi ✓'); }
    else putSettings({ [k]: '' }, 'Saqlandi ✓');
  },
  saveSettings: async () => {
    const g = k => ($('#s_' + k).value || '').trim(), n = k => { const v = g(k); return v === '' ? undefined : +v; };
    const patch = { brand: g('brand'), slogan: g('slogan'), phone1: g('phone1'), phone2: g('phone2'), address: g('address'), mapsUrl: g('mapsUrl'), hours: g('hours'), card: g('card'), open: $('#s_open').value === '1' };
    ['lat', 'lng', 'near', 'far', 'cashbackPct', 'refTarget'].forEach(k => { const v = n(k); if (v !== undefined && !isNaN(v)) patch[k] = v; });
    if (await putSettings(patch, 'Saqlandi ✓')) updateChrome();
  }
});
document.addEventListener('change', e => {
  const el = e.target; if (!el || el.type !== 'file' || !el.files || !el.files[0] || !el.closest('#admin')) return;
  const f = el.files[0];
  if (el.id === 'logofile') saveImg(f, 320, d => ({ logo: d }));
  else if (el.id === 'splashfile') saveImg(f, 320, d => ({ splashImg: d }));
  else if (el.id === 'hero1file') saveImg(f, 640, d => ({ heroImg1: d }));
  else if (el.id === 'hero2file') saveImg(f, 640, d => ({ heroImg2: d }));
  else if (el.dataset && el.dataset.catimg) { const k = el.dataset.catimg; saveImg(f, 200, d => ({ catImgs: Object.assign({}, S.settings.catImgs, { [k]: d }) })); }
});
