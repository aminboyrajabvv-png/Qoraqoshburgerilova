/* ---------- Admin panel (faqat admin roli) ---------- */
const ST_UZ = { new: 'Yangi', accepted: 'Qabul qilindi', preparing: 'Tayyorlanmoqda', ready: 'Tayyor', courier: 'Kuryerda', delivered: 'Yetkazildi', cancelled: 'Bekor qilindi' };
const ST_COL = { new: '#a78bfa', accepted: '#FFD000', preparing: '#fb923c', ready: '#2dd4bf', courier: '#60a5fa', delivered: '#22c55e', cancelled: '#ef4444' };
const NEXT = { delivery: ['new', 'accepted', 'preparing', 'ready', 'courier', 'delivered'], pickup: ['new', 'accepted', 'preparing', 'ready', 'delivered'] };
const ACTIVE_ST = ['new', 'accepted', 'preparing', 'ready', 'courier'];
const TABS = [['dashboard', '📊 Analitika'], ['orders', '🛍️ Buyurtmalar'], ['inventory', '📦 Ombor'], ['expenses', '💸 Xarajatlar'], ['debts', '📒 Qarz daftari'], ['map', '📍 Xarita'], ['menu', '🍔 Menyu'], ['customers', '👥 Mijozlar'], ['settings', '⚙️ Sozlamalar']];
const cogsOf = o => sum(o.items, i => i.free ? 0 : (+i.cost || 0) * i.qty);
function stats() {
  const ok = S.orders.filter(o => o.status === 'delivered');
  const rev = sum(ok, o => o.total), cogs = sum(ok, cogsOf), exp = sum(S.expenses, e => e.amount);
  return { rev, cogs, exp, profit: rev - cogs - exp, debt: sum(S.debts.filter(d => !d.paid), d => d.amount), n: S.orders.length, pending: S.orders.filter(o => ACTIVE_ST.includes(o.status)).length, low: S.inventory.filter(i => i.qty <= i.minQty) };
}
function lastDays(n) {
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const days = [];
  for (let i = n - 1; i >= 0; i--) { const d = new Date(now); d.setDate(d.getDate() - i); days.push({ t: +d, v: 0, n: 0, p: 0, l: d.getDate() + '.' + pad2(d.getMonth() + 1) }); }
  S.orders.filter(o => o.status === 'delivered').forEach(o => { const dd = new Date(o.createdAt); dd.setHours(0, 0, 0, 0); const x = days.find(k => k.t === +dd); if (x) { x.v += o.total; x.n++; x.p += o.total - cogsOf(o); } });
  return days;
}
function revenueChart() {
  const days = lastDays(7);
  const mx = Math.max(...days.map(d => d.v), 1), W = 320, H = 130, px = 22, top = 16, bot = 112;
  const pts = days.map((d, i) => [px + i * (W - 2 * px) / 6, bot - (d.v / mx) * (bot - top)]);
  const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
  const area = line + `L${pts[6][0].toFixed(1)} ${bot}L${pts[0][0].toFixed(1)} ${bot}Z`;
  return `<div class="chart"><h4>Daromad (oxirgi 7 kun)</h4><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Daromad statistikasi"><line x1="${px}" y1="${bot}" x2="${W - px}" y2="${bot}" stroke="rgba(255,255,255,.12)"/><line x1="${px}" y1="${top}" x2="${W - px}" y2="${top}" stroke="rgba(255,255,255,.06)" stroke-dasharray="3 4"/><text x="${px}" y="${top - 5}">${fmt(days.some(d => d.v) ? mx : 0)}</text><path d="${area}" fill="rgba(255,208,0,.10)"/><path d="${line}" fill="none" stroke="#FFD000" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>${pts.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="#FFD000" stroke="#121216" stroke-width="2"><title>${days[i].l}: ${fmt(days[i].v)}</title></circle><text x="${p[0].toFixed(1)}" y="${H - 4}" text-anchor="middle">${days[i].l}</text>`).join('')}</svg></div>`;
}
function statusDonut() {
  const keys = Object.keys(ST_UZ);
  const cnt = keys.map(k => S.orders.filter(o => o.status === k).length), tot = sum(cnt, x => x);
  const r = 38, C = 2 * Math.PI * r; let off = 0;
  const segs = tot ? keys.map((k, i) => { const len = cnt[i] / tot * C; if (!len) return ''; const gap = cnt.filter(x => x).length > 1 ? 2 : 0; const s = `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${ST_COL[k]}" stroke-width="14" stroke-dasharray="${Math.max(len - gap, 0.1).toFixed(2)} ${(C - len + gap).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 60 60)"><title>${ST_UZ[k]}: ${cnt[i]}</title></circle>`; off += len; return s; }).join('') : `<circle cx="60" cy="60" r="${r}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="14"/>`;
  return `<div class="chart"><h4>Buyurtmalar holati</h4><div class="row"><svg viewBox="0 0 120 120" style="width:120px;flex:0 0 120px" role="img" aria-label="Buyurtmalar holati">${segs}<text x="60" y="58" text-anchor="middle" style="font-size:20px;font-weight:800;fill:var(--tx);font-family:Unbounded,sans-serif">${tot}</text><text x="60" y="72" text-anchor="middle">jami</text></svg><div class="lg" style="flex:1">${keys.map((k, i) => `<div><i style="background:${ST_COL[k]}"></i><span>${ST_UZ[k]}</span><b>${cnt[i]}${tot ? ` (${Math.round(cnt[i] / tot * 100)}%)` : ''}</b></div>`).join('')}</div></div></div>`;
}
function dailyTable() {
  const rows = lastDays(14).reverse();
  return `<div class="chart"><h4>Kunlik savdo (oxirgi 14 kun)</h4><table class="dt"><thead><tr><th>Sana</th><th>Buyurtma</th><th>Tushum</th><th>Foyda*</th></tr></thead><tbody>${rows.map(d => `<tr><td>${d.l}</td><td>${d.n}</td><td>${fmt(d.v)}</td><td>${fmt(d.p)}</td></tr>`).join('')}</tbody></table><div class="mut" style="margin-top:6px">* Foyda = tushum − taom tannarxi (xarajatlarsiz). Faqat yetkazilgan buyurtmalar.</div></div>`;
}
const orderNo = o => '#' + String(o.id).slice(-6).toUpperCase();
const A = {
  dashboard() {
    const s = stats();
    return `<div class="stats"><div class="stat hi"><span>Jami tushum</span><b>${fmt(s.rev)}</b></div><div class="stat hi"><span>Sof foyda</span><b>${fmt(s.profit)}</b></div><div class="stat"><span>Xarajatlar</span><b>${fmt(s.exp)}</b></div><div class="stat"><span>To‘lanmagan qarzlar</span><b>${fmt(s.debt)}</b></div><div class="stat"><span>Buyurtmalar (90 kun)</span><b>${s.n}</b></div><div class="stat"><span>Jarayonda</span><b>${s.pending}</b></div></div>
    <div class="mut" style="margin-top:6px">Tushum = yetkazilgan buyurtmalar. Sof foyda = tushum − taom tannarxi − xarajatlar.</div>
    <div class="charts">${revenueChart()}${statusDonut()}</div>${dailyTable()}
    <button class="btn" style="margin-top:12px" data-act="exportCsv">⬇️ Buyurtmalarni eksport qilish (CSV)</button>
    <div class="sec">⚠️ Omborda kam qolganlar</div>${s.low.length ? s.low.map(i => `<div class="card row sp"><b>${esc(i.name)}</b><span class="chip warn">${i.qty} ${esc(i.unit)} (min ${i.minQty})</span></div>`).join('') : '<div class="mut">Hammasi yetarli ✓</div>'}
    <div class="sec">🕘 Oxirgi amallar</div>${S.audit.slice(0, 15).map(a => `<div class="mut" style="padding:4px 0;border-bottom:1px solid var(--bd)">${stamp(a.t)} · ${esc(a.text)}</div>`).join('') || '<div class="mut">Hali amal yo‘q</div>'}`;
  },
  orders() {
    const f = UI.aof || 'active';
    const chips = `<div class="chips" style="padding:0 0 8px"><button class="${f === 'active' ? 'on' : ''}" data-act="aof" data-v="active">Faol</button><button class="${f === 'all' ? 'on' : ''}" data-act="aof" data-v="all">Barchasi</button></div>`;
    let list = S.orders.slice().sort((a, b) => b.createdAt - a.createdAt);
    if (f === 'active') list = list.filter(o => ACTIVE_ST.includes(o.status));
    if (!list.length) return chips + '<div class="card mut c">Buyurtma yo‘q</div>';
    return chips + list.slice(0, 150).map(o => {
      const flow = NEXT[o.deliveryType] || NEXT.delivery, i = flow.indexOf(o.status), nx = i >= 0 && i < flow.length - 1 ? flow[i + 1] : null;
      return `<div class="card"><div class="row sp"><b>${orderNo(o)}</b><span class="chip ${stColor(o.status)}">${ST_UZ[o.status] || esc(o.status)}</span></div>
      <div class="mut">${stamp(o.createdAt)} · ${o.deliveryType === 'pickup' ? '🏪 Olib ketish' : '🛵 Yetkazish ' + o.distanceKm + ' km'} · ${o.payment === 'card' ? '💳 Karta' : '💵 Naqd'}${o.tg === 'failed' ? ' · <span style="color:#f87171">Telegram xabari ketmadi</span>' : ''}</div>
      <div style="margin:6px 0"><b>${esc(o.customer.name)}</b> · <a href="tel:${esc(o.customer.phone)}">${esc(o.customer.phone)}</a></div>
      ${o.address ? `<div class="mut">📍 ${esc(o.address)}</div>` : ''}${o.note ? `<div class="mut">💬 ${esc(o.note)}</div>` : ''}
      ${o.items.map(x => `<div class="row sp mut"><span>${esc(x.name)} × ${x.qty}${x.free ? ' 🎁' : ''}</span><span>${fmt(x.price * x.qty)}</span></div>`).join('')}
      <div class="tot"><span>Yetkazish</span><span>${fmt(o.delivery)}</span></div>${o.bonusUsed ? `<div class="tot"><span>Keshbek</span><span>− ${fmt(o.bonusUsed)}</span></div>` : ''}<div class="tot big"><span>Jami</span><b>${fmt(o.total)}</b></div>
      <div class="qb">${nx ? `<button data-act="ostatus" data-id="${esc(o.id)}" data-v="${nx}">➡ ${ST_UZ[nx]}</button>` : ''}${ACTIVE_ST.includes(o.status) ? `<button data-act="ostatus" data-id="${esc(o.id)}" data-v="cancelled">✖ Bekor</button>` : ''}${o.coords ? `<button data-act="ext" data-u="${esc(mapsLink(o.coords))}">🧭 Xaritada</button>` : ''}</div></div>`;
    }).join('');
  },
  inventory() {
    const val = sum(S.inventory, i => i.qty * i.price);
    return `<div class="stat hi"><span>Ombor umumiy qiymati</span><b>${fmt(val)}</b></div><div style="height:10px"></div><button class="btn gold" data-act="invEdit">+ Mahsulot qo‘shish</button><div style="height:10px"></div>` + S.inventory.map(i => `<div class="card"><div class="row sp"><b>${esc(i.name)}</b>${i.qty <= i.minQty ? '<span class="chip warn">⚠️ KAM QOLDI</span>' : ''}</div><div class="mut">${i.qty} ${esc(i.unit)} · min ${i.minQty} · ${fmt(i.price)}/${esc(i.unit)}</div><div class="qb">${[-5, -1, 1, 10].map(d => `<button data-act="invQty" data-id="${esc(i.id)}" data-d="${d}">${d > 0 ? '+' : ''}${d}</button>`).join('')}<button data-act="invEdit" data-id="${esc(i.id)}">✏️</button><button data-act="invDel" data-id="${esc(i.id)}">🗑</button></div></div>`).join('');
  },
  expenses() {
    return `<div class="stat hi"><span>Jami xarajat</span><b>${fmt(sum(S.expenses, e => e.amount))}</b></div><div style="height:10px"></div><button class="btn gold" data-act="expEdit">+ Xarajat qo‘shish</button><div style="height:10px"></div>` + (S.expenses.length ? S.expenses.slice().sort((a, b) => b.date - a.date).map(e => `<div class="card row sp"><div><b>${esc(e.cat)}</b><div class="mut">${stamp(e.date)}${e.note ? ' · ' + esc(e.note) : ''}</div></div><div class="row"><b>${fmt(e.amount)}</b><button class="btn sm red" data-act="expDel" data-id="${esc(e.id)}">🗑</button></div></div>`).join('') : '<div class="mut">Hali xarajat yo‘q</div>');
  },
  debts() {
    return `<div class="stat hi"><span>To‘lanmagan qarzlar</span><b>${fmt(sum(S.debts.filter(d => !d.paid), d => d.amount))}</b></div><div style="height:10px"></div><button class="btn gold" data-act="debtEdit">+ Nasiya yozish</button><div style="height:10px"></div>` + (S.debts.length ? S.debts.slice().sort((a, b) => b.date - a.date).map(d => `<div class="card"><div class="row sp"><b>${esc(d.name)}</b><span class="chip ${d.paid ? 'ok' : 'warn'}">${d.paid ? 'To‘langan' : 'To‘lanmagan'}</span></div><div class="mut">${esc(d.phone || '')} · ${stamp(d.date)}${d.note ? ' · ' + esc(d.note) : ''}</div><div class="row sp" style="margin-top:6px"><b>${fmt(d.amount)}</b><div class="row">${d.paid ? '' : `<button class="btn sm gold" data-act="debtPaid" data-id="${esc(d.id)}">✓ To‘landi</button>`}<button class="btn sm red" data-act="debtDel" data-id="${esc(d.id)}">🗑</button></div></div></div>`).join('') : '<div class="mut">Hali qarz yo‘q</div>');
  },
  map() {
    const pts = mapPoints();
    return `<div class="map" id="amap"></div>${mapButtons(false)}<div class="sec">Mijozlar lokatsiyalari (${pts.length})</div>${pts.map(p => `<div class="card row sp"><div><b>${esc(p.name || 'Mijoz')}</b><div class="mut">${esc(p.phone || '')}</div></div><button class="btn sm" data-act="ext" data-u="${esc(mapsLink(p.coords))}">🧭</button></div>`).join('') || '<div class="mut">Hali lokatsiya yo‘q</div>'}`;
  },
  menu() {
    const cats = S.settings.cats || [];
    const catCard = `<div class="card"><div class="row sp"><b>🗂 Kategoriyalar</b><button class="btn sm gold" data-act="catEdit">+ Qo‘shish</button></div>${cats.map(c => `<div class="row sp" style="margin-top:10px"><span>${esc(c.e)} ${esc(c.uz)} <span class="mut">(${S.products.filter(p => p.cat === c.id).length})</span></span><span class="row"><button class="btn sm" data-act="catEdit" data-id="${esc(c.id)}" aria-label="Tahrirlash">✏️</button><button class="btn sm red" data-act="catDel" data-id="${esc(c.id)}" aria-label="O‘chirish">🗑</button></span></div>`).join('')}</div>`;
    return catCard + `<button class="btn gold" data-act="prodEdit">+ Taom qo‘shish</button><div style="height:10px"></div>` + S.products.map(p => `<div class="card"><div class="ci" style="border:0;padding:0"><div class="th">${thumb(p)}</div><div class="in"><b>${esc(p.name)} ${p.active === false ? '<span class="chip no">o‘chiq</span>' : ''}</b><div class="mut">${esc(CAT_UZ[p.cat] || p.cat)} · ${fmt(p.price)} · tannarx ${fmt(p.cost)}</div></div></div><div class="qb"><button data-act="prodEdit" data-id="${esc(p.id)}">✏️ Tahrirlash</button><button data-act="prodToggle" data-id="${esc(p.id)}">${p.active === false ? '👁 Yoqish' : '🚫 O‘chirish'}</button><button data-act="prodDel" data-id="${esc(p.id)}">🗑</button></div></div>`).join('');
  },
  customers() {
    if (!S.customers.length) return '<div class="card mut c">Hali mijoz yo‘q</div>';
    const tgt = +S.settings.refTarget || 10;
    return S.customers.map(c => `<div class="card"><div class="row sp"><b>${esc(c.name || '—')}</b><span class="chip">Kod: ${esc(c.refCode)}</span></div><div class="mut">${esc(c.phone || '')}${c.email ? ' · ' + esc(c.email) : ''} · ${c.orders || 0} ta buyurtma · ${fmt(c.spent || 0)}</div><div class="mut">🔑 ${esc(c.loginMethod || '—')} · ${c.loginAt ? stamp(c.loginAt) : ''} · keshbek ${fmt(c.bonus || 0)}</div><div class="row sp" style="margin-top:6px"><span>Do‘stlar: <b>${c.friendCount || 0}</b> (🌭 ${Math.floor((c.friendCount || 0) / tgt)})</span><button class="btn sm gold" data-act="friendPlus" data-id="${esc(c.id)}">+1 Do‘st</button></div></div>`).join('');
  },
  settings() {
    const s = S.settings, f = (k, l, v, ty) => `<label class="fl"><span>${l}</span><input id="s_${k}" type="${ty || 'text'}" ${ty === 'number' ? 'inputmode="decimal" step="any"' : ''} value="${esc(v)}"></label>`;
    const img = (id, label, cur, key, rnd) => `<label class="fl"><span>${label}</span><input type="file" accept="image/*" id="${id}"></label>${cur ? `<div class="row" style="margin-bottom:10px"><img src="${esc(cur)}" alt="" style="width:${rnd ? '64px;height:64px;border-radius:50%' : '100%;border-radius:14px'};object-fit:cover"><button class="btn sm" data-act="imgClear" data-k="${key}">🗑 Standartga qaytarish</button></div>` : '<div class="mut" style="margin-bottom:10px">Hozir standart ishlatilmoqda</div>'}`;
    const catRows = (s.cats || []).map(c => {
      const cur = s.catImgs && s.catImgs[c.id];
      return `<div class="row sp" style="margin-bottom:10px"><div class="row" style="gap:8px">${cur ? `<img src="${esc(cur)}" alt="" style="width:30px;height:30px;border-radius:8px;object-fit:cover">` : `<span style="font-size:22px">${esc(c.e)}</span>`}<span>${esc(c.uz)}</span></div><div class="row" style="gap:6px"><input type="file" accept="image/*" data-catimg="${esc(c.id)}" style="width:auto;padding:6px;max-width:150px">${cur ? `<button class="btn sm red" data-act="imgClear" data-k="cat:${esc(c.id)}" aria-label="O‘chirish">🗑</button>` : ''}</div></div>`;
    }).join('');
    const adm = (S.admins || []).map(a => `<div class="row sp" style="margin-bottom:8px"><div style="min-width:0"><b>${esc(a.name || '—')}</b>${a.id === U.id ? ' <span class="chip">siz</span>' : ''}<div class="mut" style="overflow:hidden;text-overflow:ellipsis">${esc(a.email || a.phone || '')}</div></div>${a.id === U.id ? '' : `<button class="btn sm red" data-act="adminDel" data-id="${esc(a.id)}" aria-label="Olib tashlash">🗑</button>`}</div>`).join('');
    return `<div class="card"><div class="sec" style="margin-top:0">🏷 Brend</div>${f('brand', 'Brend nomi', s.brand)}${f('slogan', 'Shior', s.slogan)}${img('logofile', 'Logotip (ilova ichida, kirish va boshlang‘ich ekranda)', s.logo, 'logo', true)}${img('splashfile', 'Boshlang‘ich ekran rasmi (bo‘sh = logotip)', s.splashImg, 'splashImg', true)}</div>
    <div class="card"><div class="sec" style="margin-top:0">📞 Aloqa va manzil</div>${f('phone1', 'Telefon 1', s.phone1)}${f('phone2', 'Telefon 2', s.phone2)}${f('address', 'Manzil', s.address)}${f('mapsUrl', 'Google Maps havolasi (https://...)', s.mapsUrl)}${f('lat', 'Filial lat', s.lat, 'number')}${f('lng', 'Filial lng', s.lng, 'number')}${f('hours', 'Ish vaqti', s.hours)}${f('card', 'To‘lov kartasi', s.card)}</div>
    <div class="card"><div class="sec" style="margin-top:0">🛵 Yetkazish va bonus</div>${f('near', 'Yaqin hudud (≤3 km) narxi', s.near, 'number')}${f('far', 'Uzoq hudud (>3 km) narxi', s.far, 'number')}${f('cashbackPct', 'Birinchi buyurtma keshbeki (%)', s.cashbackPct, 'number')}${f('refTarget', 'Bepul hot dog uchun do‘stlar soni', s.refTarget, 'number')}
    <label class="fl"><span>Filial holati</span><select id="s_open"><option value="1" ${s.open ? 'selected' : ''}>Ochiq</option><option value="0" ${!s.open ? 'selected' : ''}>Yopiq</option></select></label>
    <button class="btn gold" data-act="saveSettings">Saqlash</button></div>
    <div class="card"><div class="sec" style="margin-top:0">🖼 Banner rasmlari</div>${img('hero1file', '1-banner rasmi (Keshbek banneri)', s.heroImg1, 'heroImg1')}${img('hero2file', '2-banner rasmi (Do‘stlar banneri)', s.heroImg2, 'heroImg2')}</div>
    <div class="card"><div class="sec" style="margin-top:0">🗂 Kategoriya rasmlari</div>${catRows}</div>
    <div class="card"><div class="sec" style="margin-top:0">🔐 Adminlar (${(S.admins || []).length}/${S.maxAdmins})</div>${adm}
    <div class="mut" style="margin:8px 0">Yangi admin: u avval ilovada Gmail va parol bilan ro‘yxatdan o‘tgan bo‘lishi kerak.</div>
    <div class="row"><input id="adm_email" type="email" inputmode="email" autocapitalize="none" placeholder="name@gmail.com"><button class="btn sm gold" data-act="adminAdd">+ Qo‘shish</button></div></div>`;
  }
};
function mapPoints() {
  const m = {};
  S.orders.slice().sort((a, b) => a.createdAt - b.createdAt).forEach(o => { if (o.coords) m[o.customer.id || o.customer.phone || o.id] = { name: o.customer.name, phone: o.customer.phone, coords: o.coords }; });
  return Object.values(m);
}
function killMap() { if (MAP && !MAP.sheet) { try { MAP.m.remove(); } catch (e) { /* allaqachon yo‘q */ } MAP = null; } }
function renderAdmin() {
  const el = $('#admin'); if (!UI.admin) { el.classList.remove('on'); return; }
  const st = stats(), top = el.scrollTop;
  el.classList.add('on');
  el.innerHTML = `<div class="ain"><div class="ahd"><div class="row sp"><div class="row" style="gap:8px;min-width:0"><img class="alogo" src="${esc(logoSrc())}" alt=""><b class="atitle">Admin Panel</b></div><div class="row" style="gap:6px"><button class="btn sm" data-act="aReload" aria-label="Yangilash">⟳</button><button class="btn sm red" data-act="reset" aria-label="Qaytarish">♻️</button><button class="btn sm" data-act="aLogout">Chiqish</button></div></div></div><div class="alay"><div class="tabs">${TABS.map(x => `<button class="${UI.tab === x[0] ? 'on' : ''}" data-act="atab" data-t="${x[0]}">${x[1]}${x[0] === 'orders' && st.pending ? ` (${st.pending})` : ''}</button>`).join('')}</div><div class="acon">${A[UI.tab]()}</div></div></div>`;
  el.scrollTop = top;
  killMap();
  if (UI.tab === 'map') setTimeout(() => {
    if (!UI.admin || UI.tab !== 'map' || !$('#amap')) return;
    killMap(); MAP = buildMap('amap', 13);
    mapPoints().forEach(p => L.marker([p.coords.lat, p.coords.lng], { icon: L.divIcon({ className: '', html: '<div class="pin">📍</div>', iconSize: [26, 26], iconAnchor: [13, 26] }) }).addTo(MAP.m).bindPopup(esc(p.name || 'Mijoz') + '<br>' + esc(p.phone || '')));
  }, 40);
}
async function adminSave(kind) {
  try { await api('PUT', '/api/admin/erp/' + kind, { list: S[kind] }); }
  catch (e) { toast(e.message); try { await loadAdmin(); } catch (x) { /* oflayn */ } }
  renderAdmin();
}
async function putSettings(patch, okMsg) {
  try {
    const r = await api('PUT', '/api/admin/settings', patch);
    S.settings = Object.assign({}, S.settings, r.settings); saveS(); rebuildCats(); applyBranding();
    if (okMsg) toast(okMsg);
    renderAdmin(); return true;
  } catch (e) { toast(e.message); return false; }
}
const slug = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 14);
