'use strict';
const { log, maskPhone } = require('./lib');

const esc = s => String(s == null ? '' : s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const fmt = n => Math.round(+n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' so‘m';

function orderText(o) {
  const lines = o.items.map(i => `• ${esc(i.name)} × ${i.qty}${i.free ? ' 🎁' : ''}`).join('\n');
  return [
    `🛍 <b>Yangi buyurtma #${esc(o.id.slice(-6).toUpperCase())}</b>`,
    `👤 ${esc(o.customer.name)}`,
    `📞 ${esc(o.customer.phone)}`,
    '', lines, '',
    `💰 Jami: <b>${fmt(o.total)}</b> (${o.payment === 'card' ? '💳 karta' : '💵 naqd'})`,
    o.deliveryType === 'pickup' ? '🏪 Olib ketish' : `🛵 Yetkazish (${o.distanceKm} km)`,
    o.address ? `📍 ${esc(o.address)}` : '',
    o.note ? `💬 ${esc(o.note)}` : ''
  ].filter(x => x !== '').join('\n');
}

/** Buyurtma saqlangandan KEYIN chaqiriladi; hech qachon buyurtmani to‘xtatmaydi. */
async function notifyNewOrder(order, setStatus) {
  const token = process.env.TELEGRAM_BOT_TOKEN || '';
  const chats = (process.env.TELEGRAM_CHAT_IDS || '').split(',').map(s => s.trim()).filter(Boolean);
  if (!token || !chats.length) { setStatus('skipped'); return; }
  const base = (process.env.TELEGRAM_API_BASE || 'https://api.telegram.org').replace(/\/+$/, '');
  const text = orderText(order);
  let okAll = true;
  for (const chat of chats) {
    let ok = false;
    for (let attempt = 0; attempt < 3 && !ok; attempt++) {
      try {
        const r = await fetch(`${base}/bot${token}/sendMessage`, {
          method: 'POST', headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ chat_id: chat, text, parse_mode: 'HTML', disable_web_page_preview: true }),
          signal: AbortSignal.timeout(6000)
        });
        if (r.ok) ok = true;
        else if (r.status >= 400 && r.status < 500 && r.status !== 429) { log('error', 'telegram_rejected', { status: r.status, chat: maskPhone(chat) }); break; }
      } catch (e) {
        log('error', 'telegram_failed', { err: String(e && e.message || e).split(token).join('***'), attempt });
      }
      if (!ok) await new Promise(r => setTimeout(r, 800 * (attempt + 1)));
    }
    if (!ok) okAll = false;
  }
  setStatus(okAll ? 'sent' : 'failed');
}

module.exports = { notifyNewOrder, orderText };
