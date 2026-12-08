function checkDetails() {
  const d = U.draft, name = (d.name !== undefined ? d.name : U.name) || '', phone = (d.phone !== undefined ? d.phone : U.phone) || '';
  if (!name.trim()) { toast(t('needName')); return false; }
  if (phone.replace(/\D/g, '').length < 9) { toast(t('needPhone')); return false; }
  if (d.type === 'delivery') { if (!d.address.trim()) { toast(t('needAddr')); return false; } if (!U.coords) { toast(t('needLoc')); return false; } }
  return true;
}
async function placeOrder() {
  if (UI.busy) return;
  if (!checkCart() || !checkDetails()) return;
  const d = U.draft, btn = document.querySelector('[data-act="placeOrder"]');
  if (!UI.nextId) UI.nextId = 'QB' + uid().toUpperCase();
  UI.busy = true; if (btn) { btn.disabled = true; btn.textContent = '…'; }
  try {
    const r = await api('POST', '/api/orders', {
      idemKey: UI.nextId, type: d.type, pay: d.pay,
      name: ((d.name !== undefined ? d.name : U.name) || '').trim(), phone: ((d.phone !== undefined ? d.phone : U.phone) || '').trim(),
      address: d.type === 'delivery' ? d.address.trim() : '', coords: d.type === 'delivery' ? U.coords : null, note: (d.note || '').trim(),
      useBonus: UI.useBonus, items: U.cart.map(c => ({ pid: c.pid, qty: c.qty, free: !!c.free }))
    });
    S.orders = [r.order].concat(S.orders.filter(o => o.id !== r.order.id));
    applyProfile(r.user); U.cart = []; UI.useBonus = false; UI.nextId = null; saveU();
    UI.stack = [{ route: 'orders', cat: 'all', pid: null, oid: null, otab: 'all' }];
    UI.route = 'status'; UI.oid = r.order.id; UI.busy = false; render(); window.scrollTo(0, 0); toast(t('sent'));
  } catch (e) {
    UI.busy = false; toast(e.message);
    if (e.code === 'PRODUCT_UNAVAILABLE') loadMenu().then(() => { U.cart = U.cart.filter(c => S.products.some(p => p.id === c.pid)); saveU(); UI.nextId = null; render(); }).catch(() => {});
    else if (e.code === 'FREE_NOT_AVAILABLE') api('GET', '/api/me').then(r => { applyProfile(r.user); U.cart = U.cart.filter(c => !c.free); saveU(); UI.nextId = null; render(); }).catch(() => {});
    else if (btn) { btn.disabled = false; btn.textContent = t('confirm'); }
  }
}

