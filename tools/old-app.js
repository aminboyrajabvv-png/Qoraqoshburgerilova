/* ===================== QORAQOSH BURGER — Mini App ===================== */
const tg = window.Telegram && Telegram.WebApp;
try { if (tg) { tg.ready(); tg.expand(); tg.disableVerticalSwipes && tg.disableVerticalSwipes(); tg.setHeaderColor && tg.setHeaderColor('#050505'); tg.setBackgroundColor && tg.setBackgroundColor('#050505'); } } catch (e) {}
const TGU = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || null;

const $ = (s, r = document) => r.querySelector(s);
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Math.round(+n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' so‘m';
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const sum = (a, f) => a.reduce((s, x) => s + (+f(x) || 0), 0);
const OFFICIAL = 'https://qoraqosh-burger-rasmiy-telegram-min-phi.vercel.app/';
const TG_CHANNEL = 'https://t.me/qoraqosh_260burger';
const YT_URL = 'https://www.youtube.com/@qoraqoshburger';
const IG_URL = 'https://www.instagram.com/qoraqosh_burger?cnvx=MWcxd2F6Znp4YWViZg==';
const LOGO_IMG = 'img/logo.jpg';
const BURGER_IMG = 'img/burger.jpg';

/* ---------- Menyu (27 ta mahsulot) ---------- */
const MENU = [
  ['hotdog', 'Hot Dog Mini', 10000, 5500, 'Yumshoq non, sosiska va maxsus sous.'],
  ['hotdog', 'Hot Dog Standart', 15000, 8000, 'Klassik hot dog: sosiska, salat va sous.'],
  ['hotdog', 'Hot Dog Dvoynoy', 25000, 13500, 'Ikkita sosiska, ko‘p sous va pishloq.'],
  ['hotdog', 'Hot Dog Ijjon', 28000, 15000, 'Ijjon uslubida, o‘tkir va to‘yimli.'],
  ['hotdog', 'Hot Dog Gigant', 35000, 19000, 'Katta o‘lchamli, katta ishtaha uchun.'],
  ['lavash', 'Lavash Standart', 30000, 17000, 'Go‘sht, yangi sabzavot va sous.'],
  ['lavash', 'Pishloqli Lavash', 35000, 20000, 'Erigan pishloq va go‘shtli lavash.'],
  ['lavash', 'Tandir Lavash', 38000, 21500, 'Tandir go‘shti, sabzavot va sous.'],
  ['burger', 'Qoraqosh Burger', 32000, 18000, 'Uy kotleti, yangi sabzavot va maxsus sous.'],
  ['burger', 'Chizburger', 35000, 19500, 'Kotlet, ikki qavat pishloq va sous.'],
  ['burger', 'Double Qoraqosh Burger', 48000, 27000, 'Ikki kotletli katta burger.'],
  ['pizza', 'Pizza Qoraqosh Maxsus', 75000, 42000, 'Uyning maxsus pitsasi, ko‘p to‘ldirma.'],
  ['pizza', 'Pizza Pepperoni', 68000, 37000, 'Pepperoni va cho‘ziluvchan pishloq.'],
  ['pizza', 'Pizza Assorti', 72000, 40000, 'Turli to‘ldirmalar assortisi.'],
  ['kfc', 'KFC Strips (6 dona)', 28000, 15500, 'Qarsildoq tovuq stripslari.'],
  ['kfc', 'KFC Qanotchalar (6 dona)', 30000, 16500, 'Qarsildoq tovuq qanotchalari.'],
  ['kfc', 'Kartoshka Fri', 15000, 7000, 'Oltin rangli qarsildoq kartoshka.'],
  ['kfc', 'Kartoshka Fri Katta', 20000, 9500, 'Katta porsiya kartoshka fri.'],
  ['drinks', 'Coca-Cola 0.5L', 8000, 5500, 'Sovuq gazli ichimlik.'],
  ['drinks', 'Coca-Cola 1L', 13000, 9500, 'Sovuq gazli ichimlik.'],
  ['drinks', 'Coca-Cola 1.5L', 17000, 12500, 'Sovuq gazli ichimlik.'],
  ['drinks', 'Fanta 0.5L', 8000, 5500, 'Apelsin ta’mli gazli ichimlik.'],
  ['drinks', 'Fanta 1L', 13000, 9500, 'Apelsin ta’mli gazli ichimlik.'],
  ['drinks', 'Sprite 0.5L', 8000, 5500, 'Limon ta’mli gazli ichimlik.'],
  ['drinks', 'Sprite 1L', 13000, 9500, 'Limon ta’mli gazli ichimlik.'],
  ['sauce', 'Qoraqosh Maxsus Sous', 4000, 1500, 'Uyning o‘ziga xos maxsus sousi.'],
  ['sauce', 'Pishloqli Sous', 4000, 1500, 'Yumshoq pishloqli sous.']
];
const POPULAR = ['p9', 'p2', 'p7', 'p13', 'p15', 'p11'];
const CATS = [['all', '✨'], ['fav', '❤️'], ['hotdog', '🌭'], ['lavash', '🌯'], ['burger', '🍔'], ['pizza', '🍕'], ['kfc', '🍗'], ['drinks', '🥤'], ['sauce', '🥫']];
const CE = Object.fromEntries(CATS);
const CAT_UZ = { hotdog: 'Hot Dog', lavash: 'Lavash', burger: 'Burger', pizza: 'Pizza', kfc: 'KFC & Fri', drinks: 'Ichimliklar', sauce: 'Souslar' };
const catIcon = c => { const im = S.settings.catImgs && S.settings.catImgs[c[0]]; return im ? `<img src="${esc(im)}" style="width:100%;height:100%;object-fit:cover;border-radius:18px">` : c[1]; };

/* ---------- Tillar ---------- */
const T = {
  uz: { hello: 'Salom', title: 'Bugun nima buyurtma qilamiz?', search: 'Burger, lavash, pizza qidirish...', p1t: '10 TA DO‘ST = BEPUL HOT DOG', p1s: 'Do‘stlaringizni taklif qiling', p2t: '3% KESHBEK', p2s: 'Birinchi buyurtmangizga', c_all: 'Barchasi', c_fav: 'Sevimli', c_hotdog: 'Hot Dog', c_lavash: 'Lavash', c_burger: 'Burger', c_pizza: 'Pizza', c_kfc: 'KFC & Fri', c_drinks: 'Ichimliklar', c_sauce: 'Souslar', n_home: 'Asosiy', n_search: 'Qidiruv', n_cart: 'Savat', n_orders: 'Buyurtmalar', n_profile: 'Profil', empty: 'Hech narsa topilmadi', cartEmpty: 'Savat bo‘sh', delivery: 'Yetkazib berish', pickup: 'Olib ketish', cash: '💵 Naqd', card: '💳 Karta', name: 'Ismingiz', phone: 'Telefon raqam', address: 'Manzil (ko‘cha, uy)', note: 'Izoh (ixtiyoriy)', loc: 'Xaritadan lokatsiyani belgilash', locSet: 'Lokatsiya belgilandi', food: 'Mahsulotlar', fee: 'Yetkazib berish', bonus: 'Keshbek chegirmasi', total: 'Jami', order: 'Buyurtma berish', copy: 'Nusxalash', copied: 'Nusxalandi', noOrders: 'Hali buyurtma yo‘q', myCode: 'Taklif kodim', invite: 'Do‘stlarni taklif qilish', enterCode: 'Taklif kodini kiriting', apply: 'Qo‘llash', logout: 'Chiqish', lang: 'Til', bonusBal: 'Keshbek balansi', useBonus: 'Keshbekni ishlatish', freeDog: '🌭 Bepul Hot Dog olish', friends: 'Buyurtma bergan do‘stlar', closed: 'Hozir yopiq. Ish vaqti', notif: 'Bildirishnomalar', noNotif: 'Hozircha yangilik yo‘q', added: 'Savatga qo‘shildi', sent: 'Buyurtma yuborildi ✅', st_accepted: 'Qabul qilindi', st_preparing: 'Tayyorlanmoqda', st_courier: 'Kuryerda', st_delivered: 'Yetkazildi', st_cancelled: 'Bekor qilindi', payCard: 'Quyidagi kartaga o‘tkazing', fav2: 'Sevimlilar', inviteText: 'QORAQOSH BURGER — eng mazali burgerlar! Mening havolam orqali kiring:', refOk: 'Taklif kodi qabul qilindi', refBad: 'Kod noto‘g‘ri', needPhone: 'Telefon raqamni kiriting', needAddr: 'Manzilni kiriting', needLoc: 'Lokatsiyani belgilang', needName: 'Ismingizni kiriting', see_all: 'Barchasi', cats: 'Kategoriyalar', popular: 'Mashhur mahsulotlar', follow: 'Bizni kuzating', add_cart: 'Savatga qo‘shish', ingr: 'Tarkibi', descr: 'Tavsif', checkout: 'Buyurtma berish', next: 'Davom etish', near_zone: 'Yaqin hudud (≤ 3 km)', far_zone: 'Uzoq hudud (> 3 km)', pay_title: 'To‘lov', order_no: 'Buyurtma raqami', pay_method: 'To‘lov usuli', cash_desc: 'Yetkazilganda to‘lanadi', card_desc: 'Kartaga o‘tkazma', confirm: 'Buyurtmani tasdiqlash', status_title: 'Buyurtma holati', my_orders: 'Buyurtmalarim', ot_all: 'Barchasi', ot_active: 'Faol', ot_done: 'Topshirilgan', ot_cancel: 'Bekor', details: 'Batafsil', reorder: 'Qayta buyurtma berish', to_orders: 'Buyurtmalarga qaytish', order_hist: 'Buyurtmalar tarixi', guest: 'Mehmon', no_fav: 'Sevimlilar bo‘sh', set_loc_hint: 'Avval lokatsiyani belgilang', loc_title: 'Yetkazish manzili', loc_help: 'Xaritada bosing yoki GPS tugmasini ishlating', ready: 'Tayyor', est: 'Lokatsiya tanlanganda hisoblanadi', cancelled_note: 'Buyurtma bekor qilindi' },
  ru: { hello: 'Привет', title: 'Что закажем сегодня?', search: 'Поиск: бургер, лаваш, пицца...', p1t: '10 ДРУЗЕЙ = БЕСПЛАТНЫЙ ХОТ-ДОГ', p1s: 'Приглашайте друзей', p2t: '3% КЭШБЭК', p2s: 'На первый заказ', c_all: 'Все', c_fav: 'Любимое', c_hotdog: 'Хот-дог', c_lavash: 'Лаваш', c_burger: 'Бургер', c_pizza: 'Пицца', c_kfc: 'KFC и фри', c_drinks: 'Напитки', c_sauce: 'Соусы', n_home: 'Главная', n_search: 'Поиск', n_cart: 'Корзина', n_orders: 'Заказы', n_profile: 'Профиль', empty: 'Ничего не найдено', cartEmpty: 'Корзина пуста', delivery: 'Доставка', pickup: 'Самовывоз', cash: '💵 Наличные', card: '💳 Карта', name: 'Ваше имя', phone: 'Номер телефона', address: 'Адрес (улица, дом)', note: 'Комментарий (необязательно)', loc: 'Отметить точку на карте', locSet: 'Точка отмечена', food: 'Товары', fee: 'Доставка', bonus: 'Скидка кэшбэком', total: 'Итого', order: 'Оформить заказ', copy: 'Копировать', copied: 'Скопировано', noOrders: 'Заказов пока нет', myCode: 'Мой код', invite: 'Пригласить друзей', enterCode: 'Введите код приглашения', apply: 'Применить', logout: 'Выйти', lang: 'Язык', bonusBal: 'Баланс кэшбэка', useBonus: 'Использовать кэшбэк', freeDog: '🌭 Получить бесплатный хот-дог', friends: 'Друзей сделали заказ', closed: 'Сейчас закрыто. Время работы', notif: 'Уведомления', noNotif: 'Пока ничего нового', added: 'Добавлено в корзину', sent: 'Заказ отправлен ✅', st_accepted: 'Принят', st_preparing: 'Готовится', st_courier: 'У курьера', st_delivered: 'Доставлен', st_cancelled: 'Отменён', payCard: 'Переведите на карту', fav2: 'Избранное', inviteText: 'QORAQOSH BURGER — самые вкусные бургеры! Заходите по моей ссылке:', refOk: 'Код принят', refBad: 'Неверный код', needPhone: 'Введите номер телефона', needAddr: 'Введите адрес', needLoc: 'Отметьте точку на карте', needName: 'Введите имя', see_all: 'Все', cats: 'Категории', popular: 'Популярное', follow: 'Мы в соцсетях', add_cart: 'В корзину', ingr: 'Состав', descr: 'Описание', checkout: 'Оформление', next: 'Продолжить', near_zone: 'Ближняя зона (≤ 3 км)', far_zone: 'Дальняя зона (> 3 км)', pay_title: 'Оплата', order_no: 'Номер заказа', pay_method: 'Способ оплаты', cash_desc: 'Оплата при доставке', card_desc: 'Перевод на карту', confirm: 'Подтвердить заказ', status_title: 'Статус заказа', my_orders: 'Мои заказы', ot_all: 'Все', ot_active: 'Активные', ot_done: 'Доставленные', ot_cancel: 'Отменённые', details: 'Подробнее', reorder: 'Повторить заказ', to_orders: 'К заказам', order_hist: 'История заказов', guest: 'Гость', no_fav: 'Избранное пусто', set_loc_hint: 'Сначала отметьте точку на карте', loc_title: 'Адрес доставки', loc_help: 'Нажмите на карту или используйте GPS', ready: 'Готово', est: 'Рассчитается после выбора точки', cancelled_note: 'Заказ отменён' },
  en: { hello: 'Hello', title: 'What shall we order today?', search: 'Search burger, lavash, pizza...', p1t: '10 FRIENDS = FREE HOT DOG', p1s: 'Invite your friends', p2t: '3% CASHBACK', p2s: 'On your first order', c_all: 'All', c_fav: 'Favorites', c_hotdog: 'Hot Dog', c_lavash: 'Lavash', c_burger: 'Burger', c_pizza: 'Pizza', c_kfc: 'KFC & Fries', c_drinks: 'Drinks', c_sauce: 'Sauces', n_home: 'Home', n_search: 'Search', n_cart: 'Cart', n_orders: 'Orders', n_profile: 'Profile', empty: 'Nothing found', cartEmpty: 'Your cart is empty', delivery: 'Delivery', pickup: 'Pickup', cash: '💵 Cash', card: '💳 Card', name: 'Your name', phone: 'Phone number', address: 'Address (street, house)', note: 'Note (optional)', loc: 'Pin location on the map', locSet: 'Location set', food: 'Items', fee: 'Delivery', bonus: 'Cashback discount', total: 'Total', order: 'Place order', copy: 'Copy', copied: 'Copied', noOrders: 'No orders yet', myCode: 'My invite code', invite: 'Invite friends', enterCode: 'Enter invite code', apply: 'Apply', logout: 'Log out', lang: 'Language', bonusBal: 'Cashback balance', useBonus: 'Use cashback', freeDog: '🌭 Claim free Hot Dog', friends: 'Friends who ordered', closed: 'Closed now. Hours', notif: 'Notifications', noNotif: 'Nothing new yet', added: 'Added to cart', sent: 'Order sent ✅', st_accepted: 'Accepted', st_preparing: 'Preparing', st_courier: 'With courier', st_delivered: 'Delivered', st_cancelled: 'Cancelled', payCard: 'Transfer to this card', fav2: 'Favorites', inviteText: 'QORAQOSH BURGER — the tastiest burgers! Join via my link:', refOk: 'Invite code accepted', refBad: 'Invalid code', needPhone: 'Enter phone number', needAddr: 'Enter address', needLoc: 'Pin your location', needName: 'Enter your name', see_all: 'See all', cats: 'Categories', popular: 'Popular items', follow: 'Follow us', add_cart: 'Add to cart', ingr: 'Ingredients', descr: 'Description', checkout: 'Checkout', next: 'Continue', near_zone: 'Near zone (≤ 3 km)', far_zone: 'Far zone (> 3 km)', pay_title: 'Payment', order_no: 'Order number', pay_method: 'Payment method', cash_desc: 'Pay on delivery', card_desc: 'Card transfer', confirm: 'Confirm order', status_title: 'Order status', my_orders: 'My orders', ot_all: 'All', ot_active: 'Active', ot_done: 'Delivered', ot_cancel: 'Cancelled', details: 'Details', reorder: 'Order again', to_orders: 'Back to orders', order_hist: 'Order history', guest: 'Guest', no_fav: 'No favorites yet', set_loc_hint: 'Pin your location first', loc_title: 'Delivery address', loc_help: 'Tap the map or use GPS', ready: 'Done', est: 'Calculated once the location is set', cancelled_note: 'Order cancelled' }
};
const t = k => (T[U.lang] && T[U.lang][k]) || T.uz[k] || k;

/* ---------- Holat (state) ---------- */
function defaultSettings() {
  return { brand: 'QORAQOSH BURGER', slogan: 'Eng mazali burgerlar faqat bizda!', address: 'D221, Qoraqosh, Xonqa tumani (Qoraqosh Burger)', mapsUrl: 'https://maps.app.goo.gl/x7ePkA9Nyx1hQeqDA', lat: 41.42801, lng: 60.73220, hours: '11:00 – 23:00', phone1: '+998 97 211 09 59', phone2: '+998 88 211 09 59', card: '9860 0617 1718 1810', near: 5000, far: 10000, open: true, adminIds: ['8598920801', '', ''], pin: '', heroImg1: '', heroImg2: '', catImgs: {} };
}
function defaultState() {
  return {
    settings: defaultSettings(),
    products: MENU.map((m, i) => ({ id: 'p' + (i + 1), cat: m[0], name: m[1], price: m[2], cost: m[3], desc: m[4], img: '', ing: '', active: true })),
    inventory: [['Mol go‘shti', 'kg', 5], ['Tovuq go‘shti', 'kg', 5], ['Sosiska', 'dona', 30], ['Non / lavash noni', 'dona', 50], ['Pishloq', 'kg', 2], ['Kartoshka', 'kg', 10], ['Un', 'kg', 10], ['Yog‘ (fri uchun)', 'l', 5], ['Sous va ziravorlar', 'kg', 2]].map(x => ({ id: uid() + Math.random().toString(36).slice(2, 4), name: x[0], unit: x[1], qty: 0, minQty: x[2], price: 0 })),
    expenses: [], debts: [], orders: [], customers: [], audit: [], resetAt: 0
  };
}
function load(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
const CODE_CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const rcode = () => Array.from({ length: 4 }, () => CODE_CH[Math.floor(Math.random() * CODE_CH.length)]).join('');
function newUser(lang) {
  return { id: TGU ? 'tg' + TGU.id : 'u' + uid(), name: TGU ? (TGU.first_name || '') : '', phone: '', refCode: rcode(), lang: lang || 'uz', cart: [], favs: [], coords: null, sessionOrderIds: [], friendIds: [], freeClaimed: 0, bonusBalance: 0, firstOrderCashbackUsed: false, hasOrdered: false, pendingRef: '', refReported: false, notifs: [], draft: { type: 'delivery', pay: 'cash', address: '', note: '' }, isAdmin: false, loggedIn: false, loginMethod: '', loginAt: 0 };
}
let S = load('qb_state_v10') || defaultState();
S.settings = Object.assign(defaultSettings(), S.settings || {});
['products', 'inventory', 'expenses', 'debts', 'orders', 'customers', 'audit'].forEach(k => { if (!Array.isArray(S[k])) S[k] = defaultState()[k]; });
S.resetAt = +S.resetAt || 0;
let U = Object.assign(newUser(), load('qb_user_v10') || {});
if (TGU && U.id !== 'tg' + TGU.id) U = newUser(U.lang); // boshqa profil: savat, sevimlilar, lokatsiya, buyurtmalar ajratiladi
U.draft = Object.assign({ type: 'delivery', pay: 'cash', address: '', note: '' }, U.draft || {});
const saveS = () => { try { localStorage.setItem('qb_state_v10', JSON.stringify(S)); } catch (e) {} };
const saveU = () => { try { localStorage.setItem('qb_user_v10', JSON.stringify(U)); } catch (e) {} };

const TAB = ['home', 'search', 'cart', 'orders', 'profile'];
const FOOT = ['home', 'search', 'orders', 'profile', 'cat', 'favs'];
let UI = { route: 'home', cat: 'all', q: '', pid: null, pq: 1, oid: null, otab: 'all', stack: [], useBonus: false, nextId: null, admin: false, tab: 'dashboard' };

function audit(text) { S.audit.unshift({ t: Date.now(), text }); S.audit = S.audit.slice(0, 100); }
const pad2 = n => String(n).padStart(2, '0');
const stamp = ts => { const d = new Date(ts); return `${pad2(d.getDate())}.${pad2(d.getMonth() + 1)} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`; };
const hm = ts => { const d = new Date(ts); return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`; };
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove('on'), 2200); }
const showToast = toast;
function openExternalUrl(url) {
  if (!/^https?:\/\//i.test(String(url || ''))) return;
  try { if (tg && tg.openLink) { tg.openLink(url); return; } } catch (e) {}
  window.open(url, '_blank');
}
function copyText(txt) {
  const done = () => toast(t('copied'));
  const fb = () => { const a = document.createElement('textarea'); a.value = txt; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (e) {} a.remove(); done(); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fb); else fb();
}
const haversine = (a, b, c, d) => { const R = 6371, r = x => x * Math.PI / 180, dl = r(c - a), dg = r(d - b); const x = Math.sin(dl / 2) ** 2 + Math.cos(r(a)) * Math.cos(r(c)) * Math.sin(dg / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
const mapsLink = c => `https://www.google.com/maps?q=${encodeURIComponent(c.lat)},${encodeURIComponent(c.lng)}`;
const baseUrl = () => location.protocol.indexOf('http') === 0 ? location.origin + '/' : OFFICIAL;
const inviteLink = () => baseUrl() + '?r=' + U.refCode;

/* ---------- Mahsulot / savat ---------- */
const emoOf = p => (p.cat === 'kfc' && /kartoshka/i.test(p.name)) ? '🍟' : (CE[p.cat] || '🍔');
function thumb(p) {
  if (p.img) return `<img src="${esc(p.img)}" alt="" loading="lazy">`;
  if (p.cat === 'burger') return `<img src="${BURGER_IMG}" alt="" loading="lazy">`;
  return `<span class="emo">${emoOf(p)}</span>`;
}
const active = () => S.products.filter(p => p.active !== false);
const cartCount = () => sum(U.cart, c => c.qty);
function addToCart(pid, free, n) {
  const c = U.cart.find(x => x.pid === pid && !!x.free === !!free);
  if (c) c.qty += (n || 1); else U.cart.push({ pid, qty: n || 1, free: !!free });
  saveU(); updateChrome(); toast(t('added'));
}
function cartLines() {
  return U.cart.map(c => { const p = S.products.find(x => x.id === c.pid); if (!p) return null; return { pid: p.id, key: c.pid + (c.free ? '_f' : ''), free: !!c.free, qty: c.qty, name: p.name, price: c.free ? 0 : p.price, cost: p.cost, p }; }).filter(Boolean);
}
const distKm = () => U.coords ? haversine(+S.settings.lat, +S.settings.lng, U.coords.lat, U.coords.lng) : 0;
function deliveryFee() {
  if (U.draft.type === 'pickup') return 0;
  if (!U.coords) return 0;
  return distKm() <= 3 ? +S.settings.near : +S.settings.far;
}
function totals() {
  const L = cartLines(), sub = sum(L, l => l.price * l.qty);
  const d = deliveryFee();
  const bonus = UI.useBonus ? Math.min(U.bonusBalance, sub) : 0;
  return { L, sub, delivery: d, bonus, total: sub - bonus + d };
}
const freeAvail = () => Math.floor(U.friendIds.length / 10) - U.freeClaimed - sum(U.cart.filter(c => c.free), c => c.qty);

/* ---------- Ikonkalar ---------- */
const YT_SVG = '<svg viewBox="0 0 24 24"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2v5.6l5-2.8z"/></svg>';
const IG_SVG = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.3" cy="6.7" r=".6"/></svg>';

/* ---------- Ko‘rinishlar ---------- */
const sub = (title, right, noBack) => `<div class="sh">${noBack ? '<div></div>' : '<button class="ib" data-act="back" aria-label="Orqaga">←</button>'}<b>${esc(title)}</b><div class="shr">${right || ''}</div></div>`;
const cartBtn = () => { const n = cartCount(); return `<button class="ib" data-act="go" data-r="cart" aria-label="Savat">🛒${n ? `<i>${n}</i>` : ''}</button>`; };
function footerHTML() {
  return `<div class="foot"><div class="mut">${t('follow')}</div><div class="soc"><a class="sbtn" href="${YT_URL}" data-act="ext" data-u="${YT_URL}">${YT_SVG}<span>YouTube</span></a><a class="sbtn" href="${IG_URL}" data-act="ext" data-u="${IG_URL}">${IG_SVG}<span>Instagram</span></a></div><div class="mut">© ${esc(S.settings.brand)} · ${esc(S.settings.hours)}</div></div>`;
}
function liHTML(p, heart) {
  return `<div class="li" data-act="open" data-id="${p.id}"><div class="th">${thumb(p)}</div><div class="in"><b>${esc(p.name)}</b><div class="dsc">${esc(p.desc)}</div><span class="price">${fmt(p.price)}</span></div>${heart ? `<button class="hrt" data-act="fav" data-id="${p.id}">${U.favs.includes(p.id) ? '❤️' : '🤍'}</button>` : `<button class="plus" data-act="add" data-id="${p.id}" aria-label="+">+</button>`}</div>`;
}
function heroHTML() {
  const em = s => esc(s).replace(/^(\S+)/, '<em>$1</em>');
  const em2 = s => esc(s).replace(/(BEPUL.*|БЕСПЛАТНЫЙ.*|FREE.*)$/i, '<em>$1</em>');
  const h1 = S.settings.heroImg1 || BURGER_IMG;
  const h2 = S.settings.heroImg2 ? `<img class="im" src="${esc(S.settings.heroImg2)}" alt="">` : '<span class="em2">🌭</span>';
  return `<div class="hero" id="hero"><button class="slide" data-act="go" data-r="cat" data-cat="all"><div class="tx"><h2>${em(t('p2t'))}</h2><span class="pill">${esc(t('p2s'))}</span></div><img class="im" src="${esc(h1)}" alt=""></button><button class="slide" data-act="go" data-r="profile"><div class="tx"><h2>${em2(t('p1t'))}</h2><span class="pill">${esc(t('p1s'))}</span></div>${h2}</button></div><div class="dots" id="dots"><i class="on"></i><i></i></div>`;
}
function searchList() {
  const q = UI.q.trim().toLowerCase();
  const l = active().filter(p => !q || (p.name + ' ' + p.desc + ' ' + (CAT_UZ[p.cat] || '')).toLowerCase().includes(q));
  return l.length ? l.map(p => liHTML(p)).join('') : `<div class="mut c">${t('empty')}</div>`;
}
const stColor = s => s === 'delivered' ? 'ok' : s === 'cancelled' ? 'no' : s === 'courier' ? 'blue' : '';
const V = {
  home() {
    const pop = POPULAR.map(id => S.products.find(p => p.id === id && p.active !== false)).filter(Boolean);
    const list = pop.length ? pop : active().slice(0, 6);
    return `${heroHTML()}
    <div class="sech"><b>${t('cats')}</b><button class="more" data-act="go" data-r="cat" data-cat="all">${t('see_all')} ›</button></div>
    <div class="cts">${CATS.map(c => `<button class="ct" data-act="catgo" data-c="${c[0]}"><u>${catIcon(c)}</u><span>${t('c_' + c[0])}</span></button>`).join('')}</div>
    <div class="sech"><b>${t('popular')}</b><button class="more" data-act="go" data-r="cat" data-cat="all">${t('see_all')} ›</button></div>
    <div class="hp">${list.map(p => `<div class="hc" data-act="open" data-id="${p.id}"><div class="th">${thumb(p)}</div><div class="pn">${esc(p.name)}</div><div class="pf"><span class="price">${fmt(p.price)}</span><button class="plus" data-act="add" data-id="${p.id}" aria-label="+">+</button></div></div>`).join('')}</div>`;
  },
  search() {
    return `${sub(t('n_search'), '', true)}<div class="pad"><input id="q" placeholder="${esc(t('search'))}" value="${esc(UI.q)}" autocomplete="off" style="border-radius:16px;background:var(--c2);padding:14px 16px;margin-bottom:12px"><div id="list">${searchList()}</div></div>`;
  },
  cat() {
    const c = UI.cat, l = active().filter(p => c === 'all' || p.cat === c);
    const chips = ['all', ...Object.keys(CAT_UZ)].map(k => `<button class="${c === k ? 'on' : ''}" data-act="setcat" data-c="${k}">${t('c_' + k)}</button>`).join('');
    return `${sub(c === 'all' ? t('c_all') : t('c_' + c), cartBtn())}<div class="chips">${chips}</div><div class="pad">${l.length ? l.map(p => liHTML(p)).join('') : `<div class="mut c">${t('empty')}</div>`}</div>`;
  },
  favs() {
    const l = active().filter(p => U.favs.includes(p.id));
    return `${sub(t('fav2'), cartBtn())}<div class="pad">${l.length ? l.map(p => liHTML(p, true)).join('') : `<div class="mut c">❤️<br>${t('no_fav')}</div>`}</div>`;
  },
  product() {
    const p = S.products.find(x => x.id === UI.pid);
    if (!p) return `${sub('')}<div class="pad mut c">${t('empty')}</div>`;
    const tags = String(p.ing || '').split(',').map(s => s.trim()).filter(Boolean);
    return `${sub(CAT_UZ[p.cat] && t('c_' + p.cat) || '', cartBtn())}
    <div class="pimg th">${thumb(p)}<button class="hrt" data-act="fav" data-id="${p.id}">${U.favs.includes(p.id) ? '❤️' : '🤍'}</button></div>
    <div class="ptitle"><h1>${esc(p.name)}</h1></div>
    <div class="ptitle" style="padding-top:0"><span class="price" style="font-size:17px">${fmt(p.price)}</span></div>
    <div class="pdesc">${esc(p.desc)}</div>
    ${tags.length ? `<div class="sech" style="padding-bottom:6px"><b>${t('ingr')}</b></div><div class="tags">${tags.map(x => `<span>${esc(x)}</span>`).join('')}</div>` : ''}
    <div class="qty big"><button data-act="pq" data-d="-1">−</button><b>${UI.pq}</b><button data-act="pq" data-d="1">+</button></div>
    <div class="bar-fixed"><button class="btn gold" data-act="padd">${t('add_cart')} · ${fmt(p.price * UI.pq)}</button></div>`;
  },
  cart() {
    const T0 = totals(), d = U.draft;
    if (!T0.L.length) return `${sub(t('n_cart'), '', true)}<div class="pad"><div class="card mut c">🛒<br>${t('cartEmpty')}</div></div>`;
    const lines = T0.L.map(l => `<div class="ci"><div class="th">${thumb(l.p)}</div><div class="in"><b>${esc(l.name)}${l.free ? ' 🎁' : ''}</b><span class="price">${l.free ? '0 so‘m' : fmt(l.price)}</span></div><div class="qty"><button data-act="qty" data-k="${l.key}" data-d="-1">−</button><b>${l.qty}</b><button data-act="qty" data-k="${l.key}" data-d="1">+</button></div><button class="trash" data-act="rm" data-k="${l.key}" aria-label="O‘chirish">🗑</button></div>`).join('');
    const fa = freeAvail();
    const feeTxt = d.type === 'pickup' ? fmt(0) : U.coords ? fmt(T0.delivery) : t('est');
    return `${sub(t('n_cart'), '', true)}<div class="pad"><div class="card">${lines}</div>
    ${fa > 0 ? `<button class="btn gold" style="margin-bottom:12px" data-act="freeDog">${t('freeDog')} (${fa})</button>` : ''}
    ${U.bonusBalance > 0 ? `<div class="card row sp"><div><b>${t('useBonus')}</b><div class="mut">${t('bonusBal')}: ${fmt(U.bonusBalance)}</div></div><button class="btn sm ${UI.useBonus ? 'gold' : ''}" data-act="toggleBonus">${UI.useBonus ? 'ON' : 'OFF'}</button></div>` : ''}
    <div class="card"><div class="tot"><span>${t('food')}</span><span>${fmt(T0.sub)}</span></div>${T0.bonus ? `<div class="tot"><span>${t('bonus')}</span><span>− ${fmt(T0.bonus)}</span></div>` : ''}<div class="tot"><span>${t('fee')}</span><span>${feeTxt}</span></div><div class="tot big"><span>${t('total')}</span><b>${fmt(T0.total)}</b></div></div>
    <button class="btn gold" data-act="toCheckout">${t('order')}</button></div>`;
  },
  checkout() {
    const d = U.draft, km = U.coords ? distKm() : 0, near = !!U.coords && km <= 3, far = !!U.coords && km > 3;
    const on = (c) => d.type === 'delivery' && c ? 'on' : '';
    return `${sub(t('checkout'))}<div class="pad pb-bar">
    <label class="fl"><span>${t('name')}</span><input data-bind="name" value="${esc(U.name)}"></label>
    <label class="fl"><span>${t('phone')}</span><input data-bind="phone" inputmode="tel" placeholder="+998" value="${esc(U.phone)}"></label>
    ${d.type === 'delivery' ? `<label class="fl"><span>${t('address')}</span><input data-bind="draft.address" value="${esc(d.address)}"></label>
    <button class="locbox" data-act="pickLoc"><span class="lm">📍</span><div><b>${U.coords ? t('locSet') : t('loc')}</b><div class="mut">${U.coords ? km.toFixed(2) + ' km' : t('set_loc_hint')}</div></div><i>›</i></button>` : ''}
    <label class="fl"><span>${t('note')}</span><input data-bind="draft.note" value="${esc(d.note)}"></label>
    <div class="sec">${t('delivery')}</div>
    <button class="rad ${on(near)}" data-act="dtype" data-v="delivery"><div class="rt"><b>${t('near_zone')}</b></div><span class="price">${fmt(S.settings.near)}</span><span class="rd"></span></button>
    <button class="rad ${on(far)}" data-act="dtype" data-v="delivery"><div class="rt"><b>${t('far_zone')}</b></div><span class="price">${fmt(S.settings.far)}</span><span class="rd"></span></button>
    <button class="rad ${d.type === 'pickup' ? 'on' : ''}" data-act="dtype" data-v="pickup"><div class="rt"><b>${t('pickup')}</b></div><span class="price">${fmt(0)}</span><span class="rd"></span></button>
    </div><div class="bar-fixed"><button class="btn gold" data-act="toPay">${t('next')}</button></div>`;
  },
  pay() {
    const T0 = totals(), s = S.settings, d = U.draft;
    if (!UI.nextId) UI.nextId = 'QB' + uid().toUpperCase();
    return `${sub(t('pay_title'))}<div class="pad pb-bar">
    <div class="card row sp"><span class="mut">${t('order_no')}</span><b>#${esc(UI.nextId.slice(-6))}</b></div>
    <div class="sec">${t('pay_method')}</div>
    <button class="rad ${d.pay === 'cash' ? 'on' : ''}" data-act="pay" data-v="cash"><span style="font-size:22px">💵</span><div class="rt"><b>${t('cash').replace('💵 ', '')}</b><span class="mut">${t('cash_desc')}</span></div><span class="rd"></span></button>
    <button class="rad ${d.pay === 'card' ? 'on' : ''}" data-act="pay" data-v="card"><span style="font-size:22px">💳</span><div class="rt"><b>${t('card').replace('💳 ', '')}</b><span class="mut">${t('card_desc')}</span></div><span class="rd"></span></button>
    ${d.pay === 'card' ? `<div class="hint">${t('payCard')}</div><div class="cardbox"><b>${esc(s.card)}</b><button class="btn sm gold" data-act="copyCard">${t('copy')}</button></div>` : ''}
    <div class="card" style="margin-top:12px"><div class="tot"><span>${t('food')}</span><span>${fmt(T0.sub)}</span></div>${T0.bonus ? `<div class="tot"><span>${t('bonus')}</span><span>− ${fmt(T0.bonus)}</span></div>` : ''}<div class="tot"><span>${t('fee')}</span><span>${fmt(T0.delivery)}</span></div><div class="tot big"><span>${t('total')}</span><b>${fmt(T0.total)}</b></div></div>
    </div><div class="bar-fixed"><button class="btn gold" data-act="placeOrder">${t('confirm')}</button></div>`;
  },
  status() {
    const o = S.orders.find(x => x.id === UI.oid);
    if (!o) return `${sub(t('status_title'))}<div class="pad mut c">${t('noOrders')}</div>`;
    const steps = o.deliveryType === 'pickup' ? ['accepted', 'preparing', 'delivered'] : ['accepted', 'preparing', 'courier', 'delivered'];
    const hist = (o.history && o.history.length) ? o.history : [{ s: 'accepted', t: o.createdAt }];
    const at = s => { const h = hist.slice().reverse().find(x => x.s === s); return h ? hm(h.t) : ''; };
    const bad = o.status === 'cancelled', idx = steps.indexOf(o.status);
    const stepsHTML = steps.map((s, i) => {
      const done = !bad ? i <= idx : i === 0;
      return `<div class="st ${done ? 'done' : ''} ${!bad && i === idx ? 'cur' : ''}"><div class="dot">${done ? '✓' : ''}</div><div><b>${t('st_' + s)}</b><div class="mut">${at(s)}</div></div></div>`;
    }).join('') + (bad ? `<div class="st bad"><div class="dot">✕</div><div><b>${t('st_cancelled')}</b><div class="mut">${at('cancelled')}</div></div></div>` : '');
    return `${sub(t('status_title'))}<div class="pad">
    <div class="card"><div class="row sp"><b>#${esc(o.id.slice(-6).toUpperCase())}</b><span class="chip ${stColor(o.status)}">${t('st_' + o.status)}</span></div><div class="mut" style="margin-top:4px">${fmt(o.total)} · ${stamp(o.createdAt)}</div></div>
    <div class="card"><div class="tl">${stepsHTML}</div></div>
    <div class="card">${o.items.map(i => `<div class="row sp mut"><span>${esc(i.name)} × ${i.qty}</span><span>${fmt(i.price * i.qty)}</span></div>`).join('')}
    ${o.address ? `<div class="mut" style="margin-top:8px">📍 ${esc(o.address)}</div>` : ''}
    <div class="tot"><span>${t('fee')}</span><span>${fmt(o.delivery)}</span></div>${o.bonusUsed ? `<div class="tot"><span>${t('bonus')}</span><span>− ${fmt(o.bonusUsed)}</span></div>` : ''}<div class="tot big"><span>${t('total')}</span><b>${fmt(o.total)}</b></div></div>
    <button class="btn" data-act="go" data-r="orders">${t('to_orders')}</button></div>`;
  },
  orders() {
    const all = S.orders.filter(o => U.sessionOrderIds.includes(o.id)).sort((a, b) => b.createdAt - a.createdAt);
    const f = { all: () => true, active: o => ['accepted', 'preparing', 'courier'].includes(o.status), done: o => o.status === 'delivered', cancel: o => o.status === 'cancelled' }[UI.otab] || (() => true);
    const list = all.filter(f);
    const tabs = [['all', 'ot_all'], ['active', 'ot_active'], ['done', 'ot_done'], ['cancel', 'ot_cancel']].map(x => `<button class="${UI.otab === x[0] ? 'on' : ''}" data-act="otab" data-v="${x[0]}">${t(x[1])}</button>`).join('');
    const cards = list.map(o => `<div class="card" data-act="viewOrder" data-id="${o.id}"><div class="row sp"><b>#${esc(o.id.slice(-6).toUpperCase())}</b><span class="chip ${stColor(o.status)}">${t('st_' + o.status)}</span></div><div class="mut" style="margin:4px 0 8px">${stamp(o.createdAt)} · ${o.deliveryType === 'pickup' ? t('pickup') : t('delivery')} · ${o.payment === 'card' ? t('card') : t('cash')}</div>${o.items.slice(0, 3).map(i => `<div class="row sp mut"><span>${esc(i.name)} × ${i.qty}</span><span>${fmt(i.price * i.qty)}</span></div>`).join('')}${o.items.length > 3 ? `<div class="mut">+${o.items.length - 3}</div>` : ''}<div class="tot big"><span>${t('total')}</span><b>${fmt(o.total)}</b></div><div class="row" style="margin-top:10px"><button class="btn sm" style="flex:1">${t('details')}</button><button class="btn sm gold" style="flex:1" data-act="reorder" data-id="${o.id}">${t('reorder')}</button></div></div>`).join('');
    return `${sub(t('my_orders'), '', true)}<div class="otabs">${tabs}</div><div class="pad">${cards || `<div class="card mut c">🧾<br>${t('noOrders')}</div>`}</div>`;
  },
  profile() {
    const fr = U.friendIds.length, prog = (fr % 10) * 10;
    const photo = TGU && TGU.photo_url ? `<img src="${esc(TGU.photo_url)}" alt="">` : esc((U.name || '?').trim().charAt(0).toUpperCase() || '?');
    const langName = { uz: 'O‘zbekcha', ru: 'Русский', en: 'English' }[U.lang];
    return `${sub(t('n_profile'), '', true)}<div class="pad">
    ${U.loggedIn ? `<div class="card row sp"><span class="mut">✅ ${esc(U.loginMethod)} orqali kirgansiz</span><span class="mut">${stamp(U.loginAt)}</span></div>` : `<div class="card row sp" style="border-color:rgba(255,208,0,.45)"><b>Siz tizimga kirmagansiz</b><button class="btn sm gold" data-act="login">🔑 Kirish</button></div>`}
    <div class="card row"><div class="avatar">${photo}</div><div style="flex:1;min-width:0"><b style="font-size:17px">${esc(U.name || t('guest'))}</b><div class="mut">${esc(U.phone || (TGU && TGU.username ? '@' + TGU.username : ''))}</div></div></div>
    <div class="card row sp" style="border-color:rgba(255,208,0,.35)"><span class="mut">${t('bonusBal')}</span><b class="price" style="font-size:15px">${fmt(U.bonusBalance)}</b></div>
    <div class="menu">
      <button class="mi" data-act="go" data-r="lang"><span class="ic">🌐</span><span class="lb">${t('lang')}</span><span class="vl">${langName}</span><span class="ch">›</span></button>
      <button class="mi" data-act="go" data-r="favs"><span class="ic">❤️</span><span class="lb">${t('fav2')}</span><span class="vl">${U.favs.length}</span><span class="ch">›</span></button>
      <button class="mi" data-act="go" data-r="orders"><span class="ic">🧾</span><span class="lb">${t('order_hist')}</span><span class="ch">›</span></button>
      <button class="mi" data-act="go" data-r="notifs"><span class="ic">🔔</span><span class="lb">${t('notif')}</span><span class="vl">${U.notifs.filter(n => !n.read).length || ''}</span><span class="ch">›</span></button>
    </div>
    <div class="card"><div class="mut">${t('myCode')}</div><div class="cardbox"><b>${esc(U.refCode)}</b><button class="btn sm" data-act="copyLink">${t('copy')}</button></div>
    <div class="row sp"><span>${t('friends')}</span><b>${fr}</b></div><div class="bar"><i style="width:${prog}%"></i></div><div class="mut">${fr % 10}/10 → 🌭 ${esc((t('p1t').split('=')[1] || '').trim())}</div>
    <div style="height:10px"></div><button class="btn gold" data-act="share">${t('invite')}</button></div>
    <div class="card"><label class="fl" style="margin:0"><span>${t('enterCode')}</span><div class="row"><input id="manual-ref-input" maxlength="4" style="text-transform:uppercase" value="${esc(U.pendingRef)}"><button class="btn sm gold" data-act="applyRef">${t('apply')}</button></div></label></div>
    <div class="card"><div class="mut">📞 ${esc(S.settings.phone1)} · ${esc(S.settings.phone2)}<br>🕒 ${esc(S.settings.hours)}<br>📍 ${esc(S.settings.address)}</div></div>
    <div class="menu"><button class="mi dng" data-act="logout"><span class="ic">🚪</span><span class="lb">${t('logout')}</span></button></div></div>`;
  },
  lang() {
    const L = [['uz', '🇺🇿', 'O‘zbekcha'], ['ru', '🇷🇺', 'Русский'], ['en', '🇺🇸', 'English']];
    return `${sub(t('lang'))}<div class="pad">${L.map(l => `<button class="rad ${U.lang === l[0] ? 'on' : ''}" data-act="lang" data-v="${l[0]}"><span style="font-size:24px">${l[1]}</span><div class="rt"><b>${l[2]}</b></div><span class="rd"></span></button>`).join('')}</div>`;
  },
  notifs() {
    const html = `${sub(t('notif'))}<div class="pad">${U.notifs.length ? U.notifs.map(n => `<div class="card row"><span style="font-size:20px">🔔</span><div style="flex:1"><div>${esc(n.text)}</div><div class="mut">${stamp(n.t)}</div></div></div>`).join('') : `<div class="card mut c">🔔<br>${t('noNotif')}</div>`}</div>`;
    if (U.notifs.some(n => !n.read)) { U.notifs.forEach(n => n.read = true); saveU(); }
    return html;
  }
};

/* ---------- Render / navigatsiya ---------- */
function updateChrome() {
  const unread = U.notifs.filter(n => !n.read).length;
  $('#hdr').innerHTML = `<div class="brand"><img src="${LOGO_IMG}" alt=""><div><b>${esc(S.settings.brand)}</b><button class="addr" data-act="branch">📍 ${esc(S.settings.address.split(',').slice(0, 2).join(','))}</button></div></div><div class="hb">${!U.loggedIn ? '<button class="ib gold" data-act="login" aria-label="Kirish">🔑</button>' : ''}<button class="ib" data-act="go" data-r="notifs" aria-label="Bildirishnomalar">🔔${unread ? `<i>${unread}</i>` : ''}</button><button class="ib" data-act="go" data-r="profile" aria-label="Profil">👤</button><button class="ib gold" data-act="admin" aria-label="Admin">🛡</button></div>`;
  const n = cartCount();
  const items = [['home', '🏠', 'n_home'], ['search', '🔍', 'n_search'], ['cart', '🛒', 'n_cart'], ['orders', '🧾', 'n_orders'], ['profile', '👤', 'n_profile']];
  $('#nav').innerHTML = items.map(i => `<button class="${UI.route === i[0] ? 'on' : ''}" data-act="go" data-r="${i[0]}"><span>${i[1]}</span>${t(i[2])}${i[0] === 'cart' && n ? `<i>${n}</i>` : ''}</button>`).join('');
}
function syncBack() {
  try { if (tg && tg.BackButton) { if (!TAB.includes(UI.route) || UI.stack.length) tg.BackButton.show(); else tg.BackButton.hide(); } } catch (e) {}
}
function afterRender() {
  const h = $('#hero');
  if (h) h.addEventListener('scroll', () => {
    const mx = h.scrollWidth - h.clientWidth, i = mx > 0 ? Math.round(h.scrollLeft / mx) : 0;
    document.querySelectorAll('#dots i').forEach((d, k) => d.classList.toggle('on', k === i));
  }, { passive: true });
}
function render() {
  const r = V[UI.route] ? UI.route : 'home';
  document.body.classList.toggle('nonav', !TAB.includes(r));
  $('#hdr').style.display = r === 'home' ? '' : 'none';
  $('#view').innerHTML = V[r]();
  if (FOOT.includes(r)) $('#view').insertAdjacentHTML('beforeend', footerHTML());
  updateChrome(); afterRender(); syncBack();
}
function refresh() {
  const a = document.activeElement;
  if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA') && $('#view').contains(a)) updateChrome(); else render();
  if (UI.admin && !(a && $('#admin').contains(a) && /INPUT|TEXTAREA|SELECT/.test(a.tagName))) renderAdmin();
}
function go(route, st) {
  closeSheet();
  const cur = { route: UI.route, cat: UI.cat, pid: UI.pid, oid: UI.oid, otab: UI.otab };
  if (TAB.includes(route)) UI.stack = []; else { UI.stack.push(cur); if (UI.stack.length > 20) UI.stack.shift(); }
  UI.route = route; if (st) Object.assign(UI, st);
  render(); window.scrollTo(0, 0);
}
function back() {
  if ($('#modal-root').innerHTML) return closeSheet();
  const p = UI.stack.pop();
  if (p) Object.assign(UI, p); else UI.route = 'home';
  render(); window.scrollTo(0, 0);
}
try { if (tg && tg.BackButton) tg.BackButton.onClick(back); } catch (e) {}

/* ---------- Modal (bottom sheet) ---------- */
let MAP = null;
function closeSheet() { if (MAP && MAP.sheet) { try { MAP.m.remove(); } catch (e) {} MAP = null; } $('#modal-root').innerHTML = ''; }
function openSheet(html, mount) {
  closeSheet();
  $('#modal-root').innerHTML = `<div class="ov" data-act="ovClose"><div class="sheet pb-16 sm:pb-6">${html}</div></div>`;
  if (mount) setTimeout(mount, 30);
}
function confirmModal(text, yes) {
  openSheet(`<h3>${esc(text)}</h3><div class="row" style="margin-top:14px"><button class="btn" data-act="closeSheet">Yo‘q</button><button class="btn gold" id="cyes">Ha</button></div>`, () => { $('#cyes').onclick = () => { closeSheet(); yes(); }; });
}
let IMGS = {};
function compressImg(file, cb) {
  const r = new FileReader();
  r.onload = () => { const im = new Image(); im.onload = () => { const sc = Math.min(1, 340 / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.width * sc)); c.height = Math.max(1, Math.round(im.height * sc)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); cb(c.toDataURL('image/jpeg', 0.65)); }; im.onerror = () => toast('Rasm o‘qilmadi'); im.src = r.result; };
  r.readAsDataURL(file);
}
function formModal(title, fields, onSave) {
  IMGS = {};
  const body = fields.map(f => {
    const v = f.value == null ? '' : f.value; let inp;
    if (f.type === 'select') inp = `<select id="f_${f.k}">${f.options.map(o => `<option value="${esc(o[0])}"${String(o[0]) === String(v) ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select>`;
    else if (f.type === 'textarea') inp = `<textarea id="f_${f.k}" rows="2">${esc(v)}</textarea>`;
    else if (f.type === 'image') inp = `<input type="file" id="f_${f.k}_file" accept="image/*" style="margin-bottom:6px"><input id="f_${f.k}" placeholder="yoki rasm havolasi (URL)" value="${esc(String(v).startsWith('data:') ? '' : v)}">${v ? '<div class="hint">Bo‘sh qoldirsangiz hozirgi rasm saqlanadi</div>' : ''}`;
    else inp = `<input id="f_${f.k}" type="${f.type || 'text'}" ${f.type === 'number' ? 'inputmode="decimal"' : ''} value="${esc(v)}" placeholder="${esc(f.ph || '')}">`;
    return `<label class="fl"><span>${f.label}</span>${inp}</label>`;
  }).join('');
  openSheet(`<h3>${title}</h3>${body}<div class="row" style="margin-top:14px"><button class="btn gold" id="fsave">Saqlash</button></div>`, () => {
    fields.filter(f => f.type === 'image').forEach(f => { const fi = $('#f_' + f.k + '_file'); fi.onchange = () => { if (fi.files[0]) compressImg(fi.files[0], d => { IMGS[f.k] = d; toast('Rasm tayyor ✓'); }); }; });
    $('#fsave').onclick = () => {
      const vals = {};
      fields.forEach(f => { const el = $('#f_' + f.k); let v = el.value.trim(); if (f.type === 'number') v = +v || 0; if (f.type === 'image') v = IMGS[f.k] || v || f.value || ''; vals[f.k] = v; });
      onSave(vals);
    };
  });
}

/* ---------- Kirish (login) ---------- */
function openLoginSheet(onSuccess) {
  let mode = 'menu', genCode = null, pendingPhone = '';
  function body() {
    if (mode === 'tg') {
      const nm = TGU ? ((TGU.first_name || '') + ' ' + (TGU.last_name || '')).trim() : '';
      return `<h3>💬 Telegram orqali kirish</h3>
      <div class="mut" style="margin-bottom:10px">Hisobingiz: <b>${esc(nm || 'Noma’lum')}</b>${TGU && TGU.username ? ' (@' + esc(TGU.username) + ')' : ''}</div>
      <label class="fl"><span>${t('phone')}</span><input id="li_phone" inputmode="tel" placeholder="+998" value="${esc(U.phone)}"></label>
      <div class="row" style="margin-top:12px"><button class="btn" id="li_back">‹ Orqaga</button><button class="btn gold" id="li_tg_go">Kirish</button></div>`;
    }
    if (mode === 'phone') {
      if (!genCode) return `<h3>📱 Telefon raqami orqali kirish</h3>
      <label class="fl"><span>${t('phone')}</span><input id="li_phone2" inputmode="tel" placeholder="+998"></label>
      <div class="row" style="margin-top:12px"><button class="btn" id="li_back">‹ Orqaga</button><button class="btn gold" id="li_send">Kod olish</button></div>`;
      return `<h3>📱 Tasdiqlash kodi</h3>
      <div class="cardbox" style="justify-content:center;margin-bottom:10px"><b style="font-size:24px;letter-spacing:5px">${genCode}</b></div>
      <div class="mut" style="margin-bottom:10px">Yuqoridagi kodni pastdagi maydonga kiriting</div>
      <label class="fl"><span>Kod</span><input id="li_code" maxlength="4" inputmode="numeric"></label>
      <div class="row" style="margin-top:12px"><button class="btn" id="li_back2">‹ Orqaga</button><button class="btn gold" id="li_confirm">Tasdiqlash</button></div>`;
    }
    return `<h3>🔑 Kirish</h3><div class="mut" style="margin-bottom:12px">Buyurtma berish uchun avval kiring</div>
    ${TGU ? '<button class="rad" id="li_tg"><span style="font-size:22px">💬</span><div class="rt"><b>Telegram orqali kirish</b><span class="mut">Tez va oson, parolsiz</span></div><span class="rd"></span></button>' : ''}
    <button class="rad" id="li_phone_m"><span style="font-size:22px">📱</span><div class="rt"><b>Telefon raqami orqali kirish</b><span class="mut">Ilovada tasdiqlash kodi ko‘rsatiladi</span></div><span class="rd"></span></button>`;
  }
  function mount() {
    const back = $('#li_back'); if (back) back.onclick = () => { mode = 'menu'; refreshBody(); };
    const back2 = $('#li_back2'); if (back2) back2.onclick = () => { genCode = null; refreshBody(); };
    const tgBtn = $('#li_tg'); if (tgBtn) tgBtn.onclick = () => { mode = 'tg'; refreshBody(); };
    const phBtn = $('#li_phone_m'); if (phBtn) phBtn.onclick = () => { mode = 'phone'; refreshBody(); };
    const tgGo = $('#li_tg_go'); if (tgGo) tgGo.onclick = () => {
      const phone = $('#li_phone').value.trim();
      if (phone.replace(/\D/g, '').length < 9) return toast(t('needPhone'));
      recordLogin('Telegram', phone);
      closeSheet(); toast('✅ Kirdingiz'); if (onSuccess) onSuccess();
    };
    const send = $('#li_send'); if (send) send.onclick = () => {
      const phone = $('#li_phone2').value.trim();
      if (phone.replace(/\D/g, '').length < 9) return toast(t('needPhone'));
      pendingPhone = phone; genCode = String(Math.floor(1000 + Math.random() * 9000));
      refreshBody();
    };
    const conf = $('#li_confirm'); if (conf) conf.onclick = () => {
      const v = ($('#li_code').value || '').trim();
      if (v !== genCode) return toast('Kod noto‘g‘ri');
      recordLogin('Telefon', pendingPhone);
      closeSheet(); toast('✅ Kirdingiz'); if (onSuccess) onSuccess();
    };
  }
  function refreshBody() { const sh = $('#modal-root .sheet'); if (sh) sh.innerHTML = body(); mount(); }
  openSheet(body(), mount);
}

/* ---------- Xarita ---------- */
function buildMap(el, zoom) {
  const lat = +S.settings.lat, lng = +S.settings.lng;
  const m = L.map(el, { attributionControl: false }).setView([lat, lng], zoom || 15);
  const gl = l => L.tileLayer('https://mt1.google.com/vt/lyrs=' + l + '&x={x}&y={y}&z={z}', { maxZoom: 20 });
  const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 });
  const M = { m, mode: 'm', layers: { m: gl('m'), y: gl('y') }, osm, cur: null, fallback: false, errs: 0 };
  const set = k => { if (M.cur) m.removeLayer(M.cur); M.cur = M.layers[k]; M.cur.addTo(m); M.mode = k; };
  M.setMode = k => { if (!M.fallback) set(k); };
  Object.values(M.layers).forEach(l => l.on('tileerror', () => { if (++M.errs > 4 && !M.fallback) { M.fallback = true; if (M.cur) m.removeLayer(M.cur); M.cur = osm; osm.addTo(m); } }));
  set('m');
  L.marker([lat, lng], { icon: L.divIcon({ className: '', html: '<div class="mk" style="width:36px;height:36px">🍔</div>', iconSize: [36, 36], iconAnchor: [18, 18] }) }).addTo(m).bindPopup('<b>QORAQOSH BURGER</b>');
  L.circle([lat, lng], { radius: 110, color: '#FFD000', weight: 2, fillColor: '#FFD000', fillOpacity: .12 }).addTo(m);
  return M;
}
function mapButtons(pick) {
  return `<div class="qb"><button data-act="mCenter">🍔 Qoraqosh Burger</button>${pick ? '<button data-act="mGps">GPS aniqlash</button>' : ''}<button data-act="mSat">🛰 Sputnik / 🗺 Xarita</button><button data-act="mGoogle">🧭 Google Maps’da ochish</button></div>`;
}
function openMap(pick) {
  openSheet(`<h3>${pick ? '📍 ' + t('loc_title') : '🍔 ' + esc(S.settings.brand)}</h3><div class="mut">${pick ? t('loc_help') : esc(S.settings.address)}</div><div class="map" id="mp"></div><div id="minfo" class="row sp" style="min-height:22px"></div>${mapButtons(pick)}${pick ? `<button class="btn gold" style="margin-top:12px" data-act="closeSheet">${t('ready')}</button>` : ''}`, () => {
    MAP = buildMap('mp', 15); MAP.sheet = true; MAP.pick = pick;
    if (pick) {
      MAP.m.on('click', e => setPin(e.latlng.lat, e.latlng.lng));
      if (U.coords) { setPin(U.coords.lat, U.coords.lng, true); try { MAP.m.fitBounds([[+S.settings.lat, +S.settings.lng], [U.coords.lat, U.coords.lng]], { padding: [30, 30], maxZoom: 16 }); } catch (e) {} }
    }
    setTimeout(() => MAP && MAP.m.invalidateSize(), 120);
  });
}
function setPin(lat, lng, silent) {
  if (!MAP) return;
  const b = [+S.settings.lat, +S.settings.lng];
  if (MAP.pin) MAP.m.removeLayer(MAP.pin); if (MAP.line) MAP.m.removeLayer(MAP.line);
  MAP.pin = L.marker([lat, lng], { icon: L.divIcon({ className: '', html: '<div class="pin">📍</div>', iconSize: [26, 26], iconAnchor: [13, 26] }) }).addTo(MAP.m);
  MAP.line = L.polyline([b, [lat, lng]], { color: '#FFD000', weight: 3, dashArray: '8 8' }).addTo(MAP.m);
  const km = haversine(b[0], b[1], lat, lng), price = km <= 3 ? +S.settings.near : +S.settings.far;
  const inf = $('#minfo'); if (inf) inf.innerHTML = `<b>${km.toFixed(2)} km</b><span class="chip">${t('delivery')}: ${fmt(price)}</span>`;
  U.coords = { lat: +lat.toFixed(6), lng: +lng.toFixed(6) }; saveU();
  if (!silent) {
    clearTimeout(setPin.h);
    setPin.h = setTimeout(() => pushCloudEvent('orders', { type: 'LOCATION_SHARED', refCode: U.refCode, id: U.id, name: U.name, phone: U.phone, coords: U.coords }), 1500);
    render();
  }
}

/* ---------- Bulut sinxronizatsiya (ntfy.sh) ---------- */
const ADMIN0 = '8598920801';
const CH = { state: 'qb_state_' + ADMIN0 + '_v10', orders: 'qb_orders_' + ADMIN0 + '_v10' };
const CID = (() => { try { let c = localStorage.getItem('qb_cid'); if (!c) { c = uid(); localStorage.setItem('qb_cid', c); } return c; } catch (e) { return uid(); } })();
const seen = new Set(), chunks = {}, lastT = {};
const sinceKey = ch => 'qb_since_' + ch;
const getSince = ch => { try { return localStorage.getItem(sinceKey(ch)) || '12h'; } catch (e) { return '12h'; } };
const setSince = (ch, ts) => { try { localStorage.setItem(sinceKey(ch), String(ts)); } catch (e) {} };
const byteLen = s => { try { return new TextEncoder().encode(s).length; } catch (e) { return s.length * 3; } };
async function pushCloudEvent(ch, ev) {
  try {
    ev.cid = CID; ev.ts = Date.now();
    const s = JSON.stringify(ev);
    const post = body => fetch('https://ntfy.sh/' + CH[ch], { method: 'POST', body });
    const bl = byteLen(s);
    if (bl <= 3200) { await post(s); return; }
    const size = bl === s.length ? 2600 : 1200, id = uid(), n = Math.ceil(s.length / size);
    for (let i = 0; i < n; i++) await post(JSON.stringify({ __chunk: 1, id, i, n, d: s.slice(i * size, (i + 1) * size), cid: CID }));
  } catch (e) {}
}
function handleRaw(ch, raw) {
  let m; try { m = JSON.parse(raw); } catch (e) { return; }
  if (!m || m.cid === CID) return;
  if (m.__chunk) {
    const b = chunks[m.id] || (chunks[m.id] = { n: m.n, p: {} });
    b.p[m.i] = m.d;
    if (Object.keys(b.p).length === b.n) { let s = ''; for (let i = 0; i < b.n; i++) s += b.p[i]; delete chunks[m.id]; try { m = JSON.parse(s); } catch (e) { return; } if (m.cid === CID) return; }
    else return;
  }
  applyCloudEvent(ch, m);
}
function onNtfy(ch, m) {
  if (!m || m.event !== 'message') return;
  if (m.time && m.time >= (lastT[ch] || 0)) { lastT[ch] = m.time; setSince(ch, m.time); }
  if (seen.has(m.id)) return; seen.add(m.id); handleRaw(ch, m.message);
}
function publicSettings() { const s = Object.assign({}, S.settings); delete s.pin; delete s.adminIds; return s; }
function pushState(type, extra) { pushCloudEvent('state', Object.assign({ type }, extra || {})); }
function notify(text) { U.notifs.unshift({ t: Date.now(), text, read: false }); U.notifs = U.notifs.slice(0, 50); saveU(); }
function upsertCustomer(c, o, isNew) {
  let x = S.customers.find(z => z.refCode === c.refCode);
  if (!x) { x = { refCode: c.refCode, friendIds: [], orders: 0, spent: 0 }; S.customers.push(x); }
  if (c.name) x.name = c.name; if (c.phone) x.phone = c.phone; if (c.id) x.id = c.id;
  if (c.method) x.loginMethod = c.method; if (c.at) x.loginAt = c.at;
  if (c.tgUsername) x.tgUsername = c.tgUsername; if (c.tgName) x.tgName = c.tgName;
  if (o && isNew) { x.orders++; x.spent += o.total; if (o.coords) x.coords = o.coords; }
  return x;
}
/* "Kirish": foydalanuvchi kirgach, ma'lumotini saqlash va admin panelga yuborish */
function recordLogin(method, phone) {
  U.loggedIn = true; U.loginMethod = method; if (phone) U.phone = phone; U.loginAt = Date.now(); saveU();
  const tgName = TGU ? ((TGU.first_name || '') + ' ' + (TGU.last_name || '')).trim() : '';
  const info = { refCode: U.refCode, id: U.id, name: U.name || tgName, phone: U.phone, method, at: U.loginAt, tgUsername: (TGU && TGU.username) || '', tgName };
  if (U.isAdmin) upsertCustomer(info);
  pushCloudEvent('orders', Object.assign({ type: 'CUSTOMER_LOGIN' }, info));
}
/* "Qaytarish": hamma ma'lumotni 0 dan boshlash (menyu va sozlamalar saqlanadi) */
function doReset(at, quiet, remote) {
  S.orders = []; S.customers = []; S.expenses = []; S.debts = []; S.audit = [];
  S.inventory.forEach(i => { i.qty = 0; });
  S.resetAt = at;
  {
    const keep = { id: U.id, name: U.name, phone: U.phone, refCode: U.refCode, lang: U.lang, isAdmin: U.isAdmin, favs: U.favs, coords: U.coords, draft: U.draft, pendingRef: U.pendingRef };
    U = Object.assign(newUser(U.lang), keep);
    UI.useBonus = false; UI.nextId = null; UI.stack = []; UI.route = 'home'; UI.oid = null;
  }
  audit('♻️ Hammasi 0 dan boshlandi'); saveS(); saveU();
  renderAdmin(); render();
  if (!quiet) toast('♻️ Hammasi 0 dan boshlandi');
}
function applyCloudEvent(ch, ev) {
  let changed = false;
  const rs = S.resetAt || 0, stale = !!ev.ts && ev.ts <= rs;
  if (ch === 'state') {
    if (ev.type === 'PRODUCT_UPSERT' && ev.p) { const i = S.products.findIndex(p => p.id === ev.p.id); if (i >= 0) S.products[i] = ev.p; else S.products.push(ev.p); changed = true; }
    else if (ev.type === 'PRODUCT_DELETE') { S.products = S.products.filter(p => p.id !== ev.id); changed = true; }
    else if (ev.type === 'SETTINGS_SYNC' && ev.s) { S.settings = Object.assign({}, S.settings, ev.s, { pin: S.settings.pin, adminIds: S.settings.adminIds }); changed = true; }
    else if (U.isAdmin && !stale && ev.type === 'INVENTORY_SYNC') { S.inventory = ev.list || []; changed = true; }
    else if (U.isAdmin && !stale && ev.type === 'EXPENSES_SYNC') { S.expenses = ev.list || []; changed = true; }
    else if (U.isAdmin && !stale && ev.type === 'DEBTS_SYNC') { S.debts = ev.list || []; changed = true; }
  } else {
    if (ev.type === 'RESET') {
      if (+ev.at > rs && +ev.at <= Date.now() + 60000) { doReset(+ev.at, !U.isAdmin, true); }
      return;
    }
    if (ev.type === 'ORDER_CREATED' && ev.o && U.isAdmin) {
      if (ev.o.createdAt > rs && !S.orders.find(o => o.id === ev.o.id)) { S.orders.unshift(ev.o); upsertCustomer(ev.o.customer, ev.o, true); notify('🛍 Yangi buyurtma #' + ev.o.id.slice(-6).toUpperCase() + ' — ' + fmt(ev.o.total)); toast('🛍 Yangi buyurtma!'); changed = true; }
    } else if (ev.type === 'ORDER_STATUS') {
      const o = S.orders.find(x => x.id === ev.id);
      if (o && o.status !== ev.status) {
        o.status = ev.status; (o.history = o.history || []).push({ s: ev.status, t: ev.ts || Date.now() });
        if (U.sessionOrderIds.includes(o.id)) { notify('#' + o.id.slice(-6).toUpperCase() + ' — ' + t('st_' + ev.status)); toast('🔔 ' + t('st_' + ev.status)); }
        changed = true;
      }
    } else if (ev.type === 'LOCATION_SHARED' && U.isAdmin && !stale && ev.refCode) {
      const x = upsertCustomer({ refCode: ev.refCode, id: ev.id, name: ev.name, phone: ev.phone }); x.coords = ev.coords; changed = true;
    } else if (ev.type === 'CUSTOMER_LOGIN' && U.isAdmin && !stale && ev.refCode) {
      upsertCustomer({ refCode: ev.refCode, id: ev.id, name: ev.name, phone: ev.phone, method: ev.method, at: ev.at, tgUsername: ev.tgUsername, tgName: ev.tgName }); changed = true;
    } else if (ev.type === 'REFERRAL_ORDER' && ev.code) {
      if (!stale && ev.code === U.refCode && ev.friendId && !U.friendIds.includes(ev.friendId) && ev.friendId !== U.id) { U.friendIds.push(ev.friendId); notify('🎉 Do‘stingiz birinchi buyurtmasini berdi! (+1)'); toast('🎉 +1 do‘st'); changed = true; }
      if (U.isAdmin && !stale) { const x = upsertCustomer({ refCode: ev.code }); if (!x.friendIds.includes(ev.friendId)) { x.friendIds.push(ev.friendId); changed = true; } }
    }
  }
  if (changed) { saveS(); saveU(); refresh(); }
}
async function pollOnce(ch, since) {
  try {
    const r = await fetch('https://ntfy.sh/' + CH[ch] + '/json?poll=1&since=' + encodeURIComponent(since || getSince(ch)));
    const tx = await r.text();
    tx.split('\n').filter(Boolean).forEach(l => { try { onNtfy(ch, JSON.parse(l)); } catch (e) {} });
  } catch (e) {}
}
function startSync() {
  ['state', 'orders'].forEach(ch => {
    try { const es = new EventSource('https://ntfy.sh/' + CH[ch] + '/sse'); es.onmessage = e => { try { onNtfy(ch, JSON.parse(e.data)); } catch (x) {} }; } catch (e) {}
    pollOnce(ch); setInterval(() => pollOnce(ch), 25000);
  });
  try { const bc = new BroadcastChannel('qb_local'); bc.onmessage = e => { if (e.data && e.data.ch) applyCloudEvent(e.data.ch, e.data.ev); }; } catch (e) {}
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { pollOnce('state'); pollOnce('orders'); } });
}

/* ---------- Buyurtma berish ---------- */
function checkCart() {
  const s = S.settings, T0 = totals(), d = U.draft;
  if (!s.open) { toast(t('closed') + ' ' + s.hours); return false; }
  if (!T0.L.length) { toast(t('cartEmpty')); return false; }
  return true;
}
function checkDetails() {
  const d = U.draft;
  if (!U.name.trim()) { toast(t('needName')); return false; }
  if (U.phone.replace(/\D/g, '').length < 9) { toast(t('needPhone')); return false; }
  if (d.type === 'delivery') { if (!d.address.trim()) { toast(t('needAddr')); return false; } if (!U.coords) { toast(t('needLoc')); return false; } }
  return true;
}
function placeOrder() {
  const T0 = totals(), d = U.draft;
  if (!U.loggedIn) return openLoginSheet(() => placeOrder());
  if (!checkCart() || !checkDetails()) return;
  const id = UI.nextId || ('QB' + uid().toUpperCase());
  const cashback = U.firstOrderCashbackUsed ? 0 : Math.round(T0.sub * 0.03);
  const o = {
    id, createdAt: Date.now(), status: 'accepted', history: [{ s: 'accepted', t: Date.now() }], customer: { id: U.id, name: U.name.trim(), phone: U.phone.trim(), refCode: U.refCode },
    items: T0.L.map(l => ({ pid: l.pid, name: l.name, qty: l.qty, price: l.price, cost: l.cost })),
    subtotal: T0.sub, bonusUsed: T0.bonus, delivery: T0.delivery, total: T0.total, deliveryType: d.type, payment: d.pay,
    address: d.type === 'delivery' ? d.address.trim() : '', coords: d.type === 'delivery' ? U.coords : null, note: d.note.trim(), distanceKm: d.type === 'delivery' ? +distKm().toFixed(2) : 0, cashback
  };
  U.bonusBalance = U.bonusBalance - T0.bonus + cashback;
  if (cashback) U.firstOrderCashbackUsed = true;
  U.freeClaimed += sum(U.cart.filter(c => c.free), c => c.qty);
  if (U.pendingRef && !U.refReported && !U.hasOrdered && U.pendingRef !== U.refCode) { pushCloudEvent('orders', { type: 'REFERRAL_ORDER', code: U.pendingRef, friendId: U.id }); U.refReported = true; }
  U.hasOrdered = true;
  S.orders.unshift(o); U.sessionOrderIds.push(id);
  if (U.isAdmin) upsertCustomer(o.customer, o, true);
  U.cart = []; UI.useBonus = false; UI.nextId = null;
  if (cashback) notify('💰 ' + fmt(cashback) + ' keshbek hisobingizga qo‘shildi');
  saveS(); saveU();
  pushCloudEvent('orders', { type: 'ORDER_CREATED', o });
  UI.stack = [{ route: 'orders', cat: 'all', pid: null, oid: null, otab: 'all' }];
  UI.route = 'status'; UI.oid = id; render(); window.scrollTo(0, 0); toast(t('sent'));
}

/* ---------- Admin ---------- */
const ST_UZ = { accepted: 'Qabul qilindi', preparing: 'Tayyorlanmoqda', courier: 'Kuryerda', delivered: 'Yetkazildi', cancelled: 'Bekor qilindi' };
const ST_COL = { accepted: '#FFD000', preparing: '#fb923c', courier: '#60a5fa', delivered: '#22c55e', cancelled: '#ef4444' };
const NEXT = { delivery: ['accepted', 'preparing', 'courier', 'delivered'], pickup: ['accepted', 'preparing', 'delivered'] };
const TABS = [['dashboard', '📊 Analitika'], ['orders', '🛍️ Buyurtmalar'], ['inventory', '📦 Ombor'], ['expenses', '💸 Xarajatlar'], ['debts', '📒 Qarz daftari'], ['map', '📍 Xarita'], ['menu', '🍔 Menyu'], ['customers', '👥 Mijozlar'], ['settings', '⚙️ Sozlamalar']];
async function sha(s) { try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('qb:' + s)); return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join(''); } catch (e) { return 'p:' + s; } }
async function openAdmin() {
  const ids = (S.settings.adminIds || []).filter(Boolean).map(String);
  const me = TGU ? String(TGU.id) : null;
  if (!me) return toast('⛔ Admin kirishi faqat Telegram ichida');
  if (ids.length && !ids.includes(me)) return toast('⛔ Ruxsat yo‘q');
  if (U.isAdmin) { UI.admin = true; renderAdmin(); return; }
  const hasPin = !!S.settings.pin;
  openSheet(`<h3>🛡 Admin ${hasPin ? 'kirishi' : 'PIN o‘rnatish'}</h3><label class="fl"><span>${hasPin ? 'Admin PIN' : 'Yangi PIN (kamida 4 belgi)'}</span><input id="apin" type="password" inputmode="numeric" autocomplete="off"></label><button class="btn gold" id="alogin">${hasPin ? 'Kirish' : 'Saqlash va kirish'}</button>`, () => {
    $('#alogin').onclick = async () => {
      const v = $('#apin').value.trim(); if (v.length < 4) return toast('Kamida 4 belgi');
      const h = await sha(v);
      if (hasPin) { if (h !== S.settings.pin) return toast('PIN noto‘g‘ri'); } else { S.settings.pin = h; saveS(); }
      U.isAdmin = true; saveU(); closeSheet(); UI.admin = true; renderAdmin();
      seen.clear(); pollOnce('orders', '12h'); pollOnce('state', '12h'); // admin bo‘lmagan paytdagi buyurtmalarni olish
    };
  });
}
function stats() {
  const ok = S.orders.filter(o => o.status === 'delivered');
  const rev = sum(ok, o => o.total), cogs = sum(ok, o => sum(o.items, i => i.cost * i.qty)), exp = sum(S.expenses, e => e.amount);
  return { rev, cogs, exp, profit: rev - cogs - exp, debt: sum(S.debts.filter(d => !d.paid), d => d.amount), n: S.orders.length, pending: S.orders.filter(o => ['accepted', 'preparing', 'courier'].includes(o.status)).length, low: S.inventory.filter(i => i.qty <= i.minQty) };
}
function revenueChart() {
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const days = [];
  for (let i = 6; i >= 0; i--) { const d = new Date(now); d.setDate(d.getDate() - i); days.push({ t: +d, v: 0, l: d.getDate() + '.' + pad2(d.getMonth() + 1) }); }
  S.orders.filter(o => o.status === 'delivered').forEach(o => { const dd = new Date(o.createdAt); dd.setHours(0, 0, 0, 0); const x = days.find(k => k.t === +dd); if (x) x.v += o.total; });
  const mx = Math.max(...days.map(d => d.v), 1), W = 320, H = 130, px = 22, top = 16, bot = 112;
  const pts = days.map((d, i) => [px + i * (W - 2 * px) / 6, bot - (d.v / mx) * (bot - top)]);
  const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
  const area = line + `L${pts[6][0].toFixed(1)} ${bot}L${pts[0][0].toFixed(1)} ${bot}Z`;
  return `<div class="chart"><h4>Daromad (oxirgi 7 kun)</h4><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Daromad statistikasi"><line x1="${px}" y1="${bot}" x2="${W - px}" y2="${bot}" stroke="rgba(255,255,255,.12)"/><line x1="${px}" y1="${top}" x2="${W - px}" y2="${top}" stroke="rgba(255,255,255,.06)" stroke-dasharray="3 4"/><text x="${px}" y="${top - 5}">${fmt(mx)}</text><path d="${area}" fill="rgba(255,208,0,.10)"/><path d="${line}" fill="none" stroke="#FFD000" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>${pts.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="#FFD000" stroke="#121216" stroke-width="2"><title>${days[i].l}: ${fmt(days[i].v)}</title></circle><text x="${p[0].toFixed(1)}" y="${H - 4}" text-anchor="middle">${days[i].l}</text>`).join('')}</svg></div>`;
}
function statusDonut() {
  const keys = ['accepted', 'preparing', 'courier', 'delivered', 'cancelled'];
  const cnt = keys.map(k => S.orders.filter(o => o.status === k).length), tot = sum(cnt, x => x);
  const r = 38, C = 2 * Math.PI * r; let off = 0;
  const segs = tot ? keys.map((k, i) => { const len = cnt[i] / tot * C; if (!len) return ''; const gap = cnt.filter(x => x).length > 1 ? 2 : 0; const s = `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${ST_COL[k]}" stroke-width="14" stroke-dasharray="${Math.max(len - gap, 0.1).toFixed(2)} ${(C - len + gap).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 60 60)"><title>${ST_UZ[k]}: ${cnt[i]}</title></circle>`; off += len; return s; }).join('') : `<circle cx="60" cy="60" r="${r}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="14"/>`;
  return `<div class="chart"><h4>Buyurtmalar holati</h4><div class="row"><svg viewBox="0 0 120 120" style="width:120px;flex:0 0 120px" role="img" aria-label="Buyurtmalar holati">${segs}<text x="60" y="58" text-anchor="middle" style="font-size:20px;font-weight:800;fill:var(--tx);font-family:Unbounded,sans-serif">${tot}</text><text x="60" y="72" text-anchor="middle">jami</text></svg><div class="lg" style="flex:1">${keys.map((k, i) => `<div><i style="background:${ST_COL[k]}"></i><span>${ST_UZ[k]}</span><b>${cnt[i]}${tot ? ` (${Math.round(cnt[i] / tot * 100)}%)` : ''}</b></div>`).join('')}</div></div></div>`;
}
const A = {
  dashboard() {
    const s = stats();
    return `<div class="stats"><div class="stat hi"><span>Jami tushum</span><b>${fmt(s.rev)}</b></div><div class="stat hi"><span>Sof foyda</span><b>${fmt(s.profit)}</b></div><div class="stat"><span>Xarajatlar</span><b>${fmt(s.exp)}</b></div><div class="stat"><span>To‘lanmagan qarzlar</span><b>${fmt(s.debt)}</b></div><div class="stat"><span>Buyurtmalar</span><b>${s.n}</b></div><div class="stat"><span>Jarayonda</span><b>${s.pending}</b></div></div>
    <div class="mut" style="margin-top:6px">Tushum = yetkazilgan buyurtmalar. Sof foyda = tushum − taom tannarxi − xarajatlar.</div>
    <div class="charts">${revenueChart()}${statusDonut()}</div>
    <div class="sec">⚠️ Omborda kam qolganlar</div>${s.low.length ? s.low.map(i => `<div class="card row sp"><b>${esc(i.name)}</b><span class="chip warn">${i.qty} ${esc(i.unit)} (min ${i.minQty})</span></div>`).join('') : '<div class="mut">Hammasi yetarli ✓</div>'}
    <div class="sec">🕘 Oxirgi amallar</div>${S.audit.slice(0, 15).map(a => `<div class="mut" style="padding:4px 0;border-bottom:1px solid var(--bd)">${stamp(a.t)} · ${esc(a.text)}</div>`).join('') || '<div class="mut">Hali amal yo‘q</div>'}`;
  },
  orders() {
    if (!S.orders.length) return '<div class="card mut c">Hali buyurtma yo‘q</div>';
    return S.orders.slice().sort((a, b) => b.createdAt - a.createdAt).map(o => {
      const flow = NEXT[o.deliveryType] || NEXT.delivery, i = flow.indexOf(o.status), nx = i >= 0 && i < flow.length - 1 ? flow[i + 1] : null;
      return `<div class="card"><div class="row sp"><b>#${esc(o.id.slice(-6).toUpperCase())}</b><span class="chip ${stColor(o.status)}">${ST_UZ[o.status]}</span></div>
      <div class="mut">${stamp(o.createdAt)} · ${o.deliveryType === 'pickup' ? '🏪 Olib ketish' : '🛵 Yetkazish ' + o.distanceKm + ' km'} · ${o.payment === 'card' ? '💳 Karta' : '💵 Naqd'}</div>
      <div style="margin:6px 0"><b>${esc(o.customer.name)}</b> · <a href="tel:${esc(o.customer.phone)}">${esc(o.customer.phone)}</a></div>
      ${o.address ? `<div class="mut">📍 ${esc(o.address)}</div>` : ''}${o.note ? `<div class="mut">💬 ${esc(o.note)}</div>` : ''}
      ${o.items.map(x => `<div class="row sp mut"><span>${esc(x.name)} × ${x.qty}</span><span>${fmt(x.price * x.qty)}</span></div>`).join('')}
      <div class="tot"><span>Yetkazish</span><span>${fmt(o.delivery)}</span></div>${o.bonusUsed ? `<div class="tot"><span>Keshbek</span><span>− ${fmt(o.bonusUsed)}</span></div>` : ''}<div class="tot big"><span>Jami</span><b>${fmt(o.total)}</b></div>
      <div class="qb">${nx ? `<button data-act="ostatus" data-id="${o.id}" data-v="${nx}">➡ ${ST_UZ[nx]}</button>` : ''}${o.status !== 'delivered' && o.status !== 'cancelled' ? `<button data-act="ostatus" data-id="${o.id}" data-v="cancelled">✖ Bekor</button>` : ''}${o.coords ? `<button data-act="ext" data-u="${esc(mapsLink(o.coords))}">🧭 Xaritada</button>` : ''}</div></div>`;
    }).join('');
  },
  inventory() {
    const val = sum(S.inventory, i => i.qty * i.price);
    return `<div class="stat hi"><span>Ombor umumiy qiymati</span><b>${fmt(val)}</b></div><div style="height:10px"></div><button class="btn gold" data-act="invEdit">+ Mahsulot qo‘shish</button><div style="height:10px"></div>` + S.inventory.map(i => `<div class="card"><div class="row sp"><b>${esc(i.name)}</b>${i.qty <= i.minQty ? '<span class="chip warn">⚠️ KAM QOLDI</span>' : ''}</div><div class="mut">${i.qty} ${esc(i.unit)} · min ${i.minQty} · ${fmt(i.price)}/${esc(i.unit)}</div><div class="qb">${[-5, -1, 1, 10].map(d => `<button data-act="invQty" data-id="${i.id}" data-d="${d}">${d > 0 ? '+' : ''}${d}</button>`).join('')}<button data-act="invEdit" data-id="${i.id}">✏️</button><button data-act="invDel" data-id="${i.id}">🗑</button></div></div>`).join('');
  },
  expenses() {
    return `<div class="stat hi"><span>Jami xarajat</span><b>${fmt(sum(S.expenses, e => e.amount))}</b></div><div style="height:10px"></div><button class="btn gold" data-act="expEdit">+ Xarajat qo‘shish</button><div style="height:10px"></div>` + (S.expenses.length ? S.expenses.slice().sort((a, b) => b.date - a.date).map(e => `<div class="card row sp"><div><b>${esc(e.cat)}</b><div class="mut">${stamp(e.date)}${e.note ? ' · ' + esc(e.note) : ''}</div></div><div class="row"><b>${fmt(e.amount)}</b><button class="btn sm red" data-act="expDel" data-id="${e.id}">🗑</button></div></div>`).join('') : '<div class="mut">Hali xarajat yo‘q</div>');
  },
  debts() {
    return `<div class="stat hi"><span>To‘lanmagan qarzlar</span><b>${fmt(sum(S.debts.filter(d => !d.paid), d => d.amount))}</b></div><div style="height:10px"></div><button class="btn gold" data-act="debtEdit">+ Nasiya yozish</button><div style="height:10px"></div>` + (S.debts.length ? S.debts.slice().sort((a, b) => b.date - a.date).map(d => `<div class="card"><div class="row sp"><b>${esc(d.name)}</b><span class="chip ${d.paid ? 'ok' : 'warn'}">${d.paid ? 'To‘langan' : 'To‘lanmagan'}</span></div><div class="mut">${esc(d.phone || '')} · ${stamp(d.date)}${d.note ? ' · ' + esc(d.note) : ''}</div><div class="row sp" style="margin-top:6px"><b>${fmt(d.amount)}</b><div class="row">${d.paid ? '' : `<button class="btn sm gold" data-act="debtPaid" data-id="${d.id}">✓ To‘landi</button>`}<button class="btn sm red" data-act="debtDel" data-id="${d.id}">🗑</button></div></div></div>`).join('') : '<div class="mut">Hali qarz yo‘q</div>');
  },
  map() {
    const pts = mapPoints();
    return `<div class="map" id="amap"></div>${mapButtons(false)}<div class="sec">Mijozlar lokatsiyalari (${pts.length})</div>${pts.map(p => `<div class="card row sp"><div><b>${esc(p.name || 'Mijoz')}</b><div class="mut">${esc(p.phone || '')}</div></div><button class="btn sm" data-act="ext" data-u="${esc(mapsLink(p.coords))}">🧭</button></div>`).join('') || '<div class="mut">Hali lokatsiya yo‘q</div>'}`;
  },
  menu() {
    return `<button class="btn gold" data-act="prodEdit">+ Taom qo‘shish</button><div style="height:10px"></div>` + S.products.map(p => `<div class="card"><div class="ci" style="border:0;padding:0"><div class="th">${thumb(p)}</div><div class="in"><b>${esc(p.name)} ${p.active === false ? '<span class="chip no">o‘chiq</span>' : ''}</b><div class="mut">${CAT_UZ[p.cat] || p.cat} · ${fmt(p.price)} · tannarx ${fmt(p.cost)}</div></div></div><div class="qb"><button data-act="prodEdit" data-id="${p.id}">✏️ Tahrirlash</button><button data-act="prodToggle" data-id="${p.id}">${p.active === false ? '👁 Yoqish' : '🚫 O‘chirish'}</button><button data-act="prodDel" data-id="${p.id}">🗑</button></div></div>`).join('');
  },
  customers() {
    if (!S.customers.length) return '<div class="card mut c">Hali mijoz yo‘q</div>';
    return S.customers.slice().sort((a, b) => (b.loginAt || 0) - (a.loginAt || 0)).map(c => `<div class="card"><div class="row sp"><b>${esc(c.name || c.tgName || '—')}</b><span class="chip">Kod: ${esc(c.refCode)}</span></div><div class="mut">${esc(c.phone || '')}${c.tgUsername ? ' · @' + esc(c.tgUsername) : ''} · ${c.orders || 0} ta buyurtma · ${fmt(c.spent || 0)}</div>${c.loginMethod ? `<div class="mut">🔑 ${esc(c.loginMethod)} orqali kirgan · ${c.loginAt ? stamp(c.loginAt) : ''}</div>` : '<div class="mut">Hali kirmagan</div>'}<div class="row sp" style="margin-top:6px"><span>Do‘stlar: <b>${(c.friendIds || []).length}</b> (🌭 ${Math.floor((c.friendIds || []).length / 10)})</span><button class="btn sm gold" data-act="friendPlus" data-code="${esc(c.refCode)}">+1 Do‘st</button></div></div>`).join('');
  },
  settings() {
    const s = S.settings, f = (k, l, v, ty) => `<label class="fl"><span>${l}</span><input id="s_${k}" type="${ty || 'text'}" value="${esc(v)}"></label>`;
    const catRows = CATS.filter(c => c[0] !== 'all' && c[0] !== 'fav').map(c => {
      const cur = s.catImgs && s.catImgs[c[0]];
      return `<div class="row sp" style="margin-bottom:10px"><div class="row" style="gap:8px">${cur ? `<img src="${esc(cur)}" style="width:30px;height:30px;border-radius:8px;object-fit:cover">` : `<span style="font-size:22px">${c[1]}</span>`}<span>${esc(CAT_UZ[c[0]] || c[0])}</span></div><input type="file" accept="image/*" data-catimg="${c[0]}" style="width:auto;padding:6px"></div>`;
    }).join('');
    return `<div class="card">${f('brand', 'Brend nomi', s.brand)}${f('slogan', 'Shior', s.slogan)}${f('phone1', 'Telefon 1', s.phone1)}${f('phone2', 'Telefon 2', s.phone2)}${f('address', 'Manzil', s.address)}${f('mapsUrl', 'Google Maps havolasi', s.mapsUrl)}${f('lat', 'Filial lat', s.lat)}${f('lng', 'Filial lng', s.lng)}${f('hours', 'Ish vaqti', s.hours)}${f('card', 'To‘lov kartasi', s.card)}${f('near', 'Yaqin hudud (≤3 km) narxi', s.near, 'number')}${f('far', 'Uzoq hudud (>3 km) narxi', s.far, 'number')}
    <label class="fl"><span>Filial holati</span><select id="s_open"><option value="1" ${s.open ? 'selected' : ''}>Ochiq</option><option value="0" ${!s.open ? 'selected' : ''}>Yopiq</option></select></label></div>
    <div class="card"><div class="sec" style="margin-top:0">🖼 Banner rasmlari (bosh sahifadagi 2 ta banner)</div>
    <label class="fl"><span>1-banner rasmi (Keshbek banneri)</span><input type="file" accept="image/*" id="hero1file"></label>${s.heroImg1 ? `<img src="${esc(s.heroImg1)}" style="width:100%;border-radius:14px;margin-bottom:10px">` : '<div class="mut" style="margin-bottom:10px">Hozircha standart rasm ishlatilmoqda</div>'}
    <label class="fl"><span>2-banner rasmi (Do‘stlar taklif banneri)</span><input type="file" accept="image/*" id="hero2file"></label>${s.heroImg2 ? `<img src="${esc(s.heroImg2)}" style="width:100%;border-radius:14px">` : '<div class="mut">Hozircha standart emoji ishlatilmoqda</div>'}
    </div>
    <div class="card"><div class="sec" style="margin-top:0">🗂 Kategoriya rasmlari</div>${catRows}</div>
    <div class="card"><div class="sec" style="margin-top:0">🔐 Admin</div>${f('a0', 'Admin Telegram ID 1', s.adminIds[0])}${f('a1', 'Admin Telegram ID 2', s.adminIds[1])}${f('a2', 'Admin Telegram ID 3', s.adminIds[2])}${f('pin', 'Yangi Admin PIN (bo‘sh = o‘zgarmaydi)', '', 'password')}</div>
    <button class="btn gold" data-act="saveSettings">Saqlash</button>`;
  }
};
function mapPoints() {
  const m = {}; S.customers.forEach(c => { if (c.coords) m[c.refCode] = { name: c.name, phone: c.phone, coords: c.coords }; });
  S.orders.forEach(o => { if (o.coords && !m[o.customer.refCode]) m[o.customer.refCode] = { name: o.customer.name, phone: o.customer.phone, coords: o.coords }; });
  return Object.values(m);
}
function killMap() { if (MAP && !MAP.sheet) { try { MAP.m.remove(); } catch (e) {} MAP = null; } }
function renderAdmin() {
  const el = $('#admin'); if (!UI.admin) { el.classList.remove('on'); return; }
  const st = stats();
  el.classList.add('on');
  el.innerHTML = `<div class="ain"><div class="ahd"><div class="row sp"><b class="atitle">🛡 Admin Panel</b><div class="row"><button class="btn sm red" data-act="reset">♻️ Qaytarish</button><button class="btn sm" data-act="aLogout">Chiqish</button><button class="btn sm gold" data-act="aClose" aria-label="Yopish">✕</button></div></div></div><div class="alay"><div class="tabs">${TABS.map(x => `<button class="${UI.tab === x[0] ? 'on' : ''}" data-act="atab" data-t="${x[0]}">${x[1]}${x[0] === 'orders' && st.pending ? ` (${st.pending})` : ''}</button>`).join('')}</div><div class="acon">${A[UI.tab]()}</div></div></div>`;
  killMap();
  if (UI.tab === 'map') setTimeout(() => {
    if (!UI.admin || UI.tab !== 'map' || !$('#amap')) return;
    killMap(); MAP = buildMap('amap', 13);
    mapPoints().forEach(p => L.marker([p.coords.lat, p.coords.lng], { icon: L.divIcon({ className: '', html: '<div class="pin">📍</div>', iconSize: [26, 26], iconAnchor: [13, 26] }) }).addTo(MAP.m).bindPopup(esc(p.name || 'Mijoz') + '<br>' + esc(p.phone || '')));
  }, 40);
}
function adminSave(kind, label) {
  saveS();
  if (kind === 'inventory') pushState('INVENTORY_SYNC', { list: S.inventory });
  if (kind === 'expenses') pushState('EXPENSES_SYNC', { list: S.expenses });
  if (kind === 'debts') pushState('DEBTS_SYNC', { list: S.debts });
  if (label) audit(label); saveS(); renderAdmin();
}
function setStatus(id, v) {
  const o = S.orders.find(x => x.id === id); if (!o) return;
  o.status = v; (o.history = o.history || []).push({ s: v, t: Date.now() });
  audit(`Buyurtma #${id.slice(-6).toUpperCase()} → ${ST_UZ[v]}`); saveS();
  pushCloudEvent('orders', { type: 'ORDER_STATUS', id, status: v });
  if (U.sessionOrderIds.includes(id)) notify('#' + id.slice(-6).toUpperCase() + ' — ' + t('st_' + v));
  renderAdmin(); render();
}

/* ---------- Harakatlar ---------- */
const ACT = {
  go: d => go(d.r, d.cat ? { cat: d.cat } : undefined),
  back: () => back(),
  catgo: d => { if (d.c === 'fav') go('favs'); else go('cat', { cat: d.c }); },
  setcat: d => { UI.cat = d.c; render(); },
  open: d => go('product', { pid: d.id, pq: 1 }),
  pq: d => { UI.pq = Math.max(1, Math.min(99, UI.pq + +d.d)); render(); },
  padd: () => { const p = S.products.find(x => x.id === UI.pid); if (p) addToCart(p.id, false, UI.pq); },
  fav: d => { const i = U.favs.indexOf(d.id); if (i >= 0) U.favs.splice(i, 1); else U.favs.push(d.id); saveU(); render(); },
  add: d => addToCart(d.id, false),
  qty: d => { const i = U.cart.findIndex(c => c.pid + (c.free ? '_f' : '') === d.k); if (i < 0) return; U.cart[i].qty += +d.d; if (U.cart[i].qty <= 0) U.cart.splice(i, 1); saveU(); render(); },
  rm: d => { const i = U.cart.findIndex(c => c.pid + (c.free ? '_f' : '') === d.k); if (i >= 0) U.cart.splice(i, 1); saveU(); render(); },
  freeDog: () => { const hd = S.products.find(p => p.id === 'p2' && p.active !== false) || S.products.find(p => p.cat === 'hotdog' && p.active !== false); if (!hd || freeAvail() <= 0) return; addToCart(hd.id, true); render(); },
  dtype: d => { U.draft.type = d.v; saveU(); render(); },
  pay: d => { U.draft.pay = d.v; saveU(); render(); },
  toggleBonus: () => { UI.useBonus = !UI.useBonus; render(); },
  toCheckout: () => { if (!checkCart()) return; if (!U.loggedIn) return openLoginSheet(() => go('checkout')); go('checkout'); },
  login: () => openLoginSheet(),
  toPay: () => { if (checkCart() && checkDetails()) go('pay'); },
  copyCard: () => copyText(S.settings.card),
  copyLink: () => copyText(inviteLink()),
  pickLoc: () => openMap(true),
  branch: () => openMap(false),
  placeOrder: () => placeOrder(),
  otab: d => { UI.otab = d.v; render(); },
  viewOrder: d => go('status', { oid: d.id }),
  reorder: d => {
    const o = S.orders.find(x => x.id === d.id); if (!o) return;
    let n = 0; o.items.forEach(i => { if (i.price > 0 && S.products.find(p => p.id === i.pid && p.active !== false)) { const c = U.cart.find(x => x.pid === i.pid && !x.free); if (c) c.qty += i.qty; else U.cart.push({ pid: i.pid, qty: i.qty, free: false }); n++; } });
    saveU(); if (n) go('cart'); else toast(t('empty'));
  },
  share: () => { const u = 'https://t.me/share/url?url=' + encodeURIComponent(inviteLink()) + '&text=' + encodeURIComponent(t('inviteText')); try { if (tg && tg.openTelegramLink) { tg.openTelegramLink(u); return; } } catch (e) {} openExternalUrl(u); },
  applyRef: () => { const v = ($('#manual-ref-input').value || '').trim().toUpperCase(); if (v.length !== 4 || v === U.refCode || U.hasOrdered) return toast(t('refBad')); U.pendingRef = v; saveU(); toast(t('refOk')); },
  lang: d => { U.lang = d.v; saveU(); render(); },
  ext: d => openExternalUrl(d.u),
  logout: () => { const l = U.lang; U = newUser(l); UI.useBonus = false; UI.nextId = null; saveU(); closeSheet(); UI.stack = []; UI.route = 'home'; render(); },
  closeSheet: () => closeSheet(),
  ovClose: (d, b, e) => { if (e.target === b) closeSheet(); },
  mCenter: () => { if (MAP) MAP.m.setView([+S.settings.lat, +S.settings.lng], 16); },
  mSat: () => { if (MAP) MAP.setMode(MAP.mode === 'm' ? 'y' : 'm'); },
  mGoogle: () => openExternalUrl(MAP && MAP.pick && U.coords ? mapsLink(U.coords) : S.settings.mapsUrl),
  mGps: () => { if (!navigator.geolocation) return toast('GPS mavjud emas'); toast('GPS aniqlanmoqda...'); navigator.geolocation.getCurrentPosition(p => { if (MAP) { setPin(p.coords.latitude, p.coords.longitude); MAP.m.setView([p.coords.latitude, p.coords.longitude], 16); } }, () => toast('GPS ruxsati berilmadi'), { enableHighAccuracy: true, timeout: 10000 }); },
  /* admin */
  admin: () => openAdmin(),
  aClose: () => { UI.admin = false; killMap(); renderAdmin(); },
  aLogout: () => { U.isAdmin = false; saveU(); ACT.aClose(); },
  atab: d => { killMap(); UI.tab = d.t; renderAdmin(); $('#admin').scrollTop = 0; },
  reset: () => openSheet(`<h3>♻️ Qaytarish — 0 dan boshlash</h3><div class="mut" style="margin-bottom:10px;line-height:1.5">O‘chiriladi: barcha buyurtmalar, mijozlar, xarajatlar, qarz daftari va amallar tarixi. Ombor qoldiqlari 0 ga tushadi. Sizning keshbek, do‘stlar va savatingiz tozalanadi.<br><b>Saqlanadi:</b> menyu (narx, rasm) va sozlamalar.<br>Boshqa adminlar qurilmasida ham 0 dan boshlanadi. Bu amalni qaytarib bo‘lmaydi.</div><label class="fl"><span>Tasdiqlash uchun Admin PIN</span><input id="rpin" type="password" inputmode="numeric" autocomplete="off"></label><div class="row" style="margin-top:12px"><button class="btn" data-act="closeSheet">Bekor</button><button class="btn red" id="rgo">Ha, 0 dan boshlash</button></div>`, () => {
    $('#rgo').onclick = async () => {
      const v = $('#rpin').value.trim(); if (!v) return toast('PINni kiriting');
      if ((await sha(v)) !== S.settings.pin) return toast('PIN noto‘g‘ri');
      closeSheet(); const at = Date.now(); doReset(at); pushCloudEvent('orders', { type: 'RESET', at });
    };
  }),
  ostatus: d => setStatus(d.id, d.v),
  invQty: d => { const i = S.inventory.find(x => x.id === d.id); if (!i) return; i.qty = Math.max(0, +(i.qty + +d.d).toFixed(2)); adminSave('inventory', `Ombor: ${i.name} ${d.d > 0 ? '+' : ''}${d.d}`); },
  invDel: d => confirmModal('Mahsulot o‘chirilsinmi?', () => { S.inventory = S.inventory.filter(x => x.id !== d.id); adminSave('inventory', 'Ombor mahsuloti o‘chirildi'); }),
  invEdit: d => { const i = S.inventory.find(x => x.id === d.id) || {}; formModal(i.id ? 'Tahrirlash' : 'Yangi ombor mahsuloti', [{ k: 'name', label: 'Nomi', value: i.name }, { k: 'unit', label: 'Birlik (kg, dona, l)', value: i.unit || 'kg' }, { k: 'qty', label: 'Qoldiq', type: 'number', value: i.qty || 0 }, { k: 'minQty', label: 'Minimal qoldiq', type: 'number', value: i.minQty || 0 }, { k: 'price', label: 'Birlik narxi (so‘m)', type: 'number', value: i.price || 0 }], v => { if (!v.name) return toast('Nomini kiriting'); if (i.id) Object.assign(i, v); else S.inventory.push(Object.assign({ id: uid() }, v)); closeSheet(); adminSave('inventory', 'Ombor: ' + v.name); }); },
  expEdit: () => formModal('Yangi xarajat', [{ k: 'cat', label: 'Turi', type: 'select', options: ['Bozorlik', 'Ish haqi', 'Kommunal/Ijara', 'Yetkazish/Benzin', 'Reklama', 'Boshqa'].map(x => [x, x]) }, { k: 'amount', label: 'Summa (so‘m)', type: 'number' }, { k: 'note', label: 'Izoh' }], v => { if (!v.amount) return toast('Summani kiriting'); S.expenses.push({ id: uid(), date: Date.now(), cat: v.cat, amount: v.amount, note: v.note }); closeSheet(); adminSave('expenses', `Xarajat: ${v.cat} ${fmt(v.amount)}`); }),
  expDel: d => confirmModal('Xarajat o‘chirilsinmi?', () => { S.expenses = S.expenses.filter(x => x.id !== d.id); adminSave('expenses', 'Xarajat o‘chirildi'); }),
  debtEdit: () => formModal('Nasiya yozish', [{ k: 'name', label: 'Ism' }, { k: 'phone', label: 'Telefon', type: 'tel' }, { k: 'amount', label: 'Summa (so‘m)', type: 'number' }, { k: 'note', label: 'Izoh' }], v => { if (!v.name || !v.amount) return toast('Ism va summani kiriting'); S.debts.push({ id: uid(), date: Date.now(), name: v.name, phone: v.phone, amount: v.amount, note: v.note, paid: false }); closeSheet(); adminSave('debts', `Qarz: ${v.name} ${fmt(v.amount)}`); }),
  debtPaid: d => { const x = S.debts.find(z => z.id === d.id); if (x) { x.paid = true; adminSave('debts', `Qarz to‘landi: ${x.name}`); } },
  debtDel: d => confirmModal('Yozuv o‘chirilsinmi?', () => { S.debts = S.debts.filter(x => x.id !== d.id); adminSave('debts', 'Qarz yozuvi o‘chirildi'); }),
  prodEdit: d => {
    const p = S.products.find(x => x.id === d.id) || {};
    formModal(p.id ? 'Taomni tahrirlash' : 'Yangi taom', [{ k: 'name', label: 'Nomi', value: p.name }, { k: 'cat', label: 'Kategoriya', type: 'select', value: p.cat || 'hotdog', options: Object.keys(CAT_UZ).map(k => [k, CAT_UZ[k]]) }, { k: 'price', label: 'Sotuv narxi', type: 'number', value: p.price || 0 }, { k: 'cost', label: 'Tannarx', type: 'number', value: p.cost || 0 }, { k: 'desc', label: 'Tavsif', type: 'textarea', value: p.desc }, { k: 'ing', label: 'Tarkibi (vergul bilan, ixtiyoriy)', value: p.ing || '', ph: 'Kotlet, pishloq, salat' }, { k: 'active', label: 'Faollik', type: 'select', value: p.active === false ? '0' : '1', options: [['1', 'Faol'], ['0', 'O‘chiq']] }, { k: 'img', label: 'Rasm (galereyadan yoki URL)', type: 'image', value: p.img || '' }], v => {
      if (!v.name || !v.price) return toast('Nomi va narxini kiriting');
      const np = { id: p.id || 'p' + uid(), name: v.name, cat: v.cat, price: v.price, cost: v.cost, desc: v.desc, ing: v.ing, img: v.img, active: v.active !== '0' };
      const i = S.products.findIndex(x => x.id === np.id); if (i >= 0) S.products[i] = np; else S.products.push(np);
      audit('Menyu: ' + np.name); saveS(); pushState('PRODUCT_UPSERT', { p: np }); closeSheet(); renderAdmin(); render();
    });
  },
  prodToggle: d => { const p = S.products.find(x => x.id === d.id); if (!p) return; p.active = p.active === false; audit('Menyu: ' + p.name + (p.active ? ' yoqildi' : ' o‘chirildi')); saveS(); pushState('PRODUCT_UPSERT', { p }); renderAdmin(); render(); },
  prodDel: d => confirmModal('Taom o‘chirilsinmi?', () => { const p = S.products.find(x => x.id === d.id); S.products = S.products.filter(x => x.id !== d.id); audit('Menyu: o‘chirildi ' + (p ? p.name : '')); saveS(); pushState('PRODUCT_DELETE', { id: d.id }); renderAdmin(); render(); }),
  friendPlus: d => { const x = S.customers.find(c => c.refCode === d.code); if (!x) return; const fid = 'admin-' + uid(); x.friendIds = x.friendIds || []; x.friendIds.push(fid); if (x.refCode === U.refCode) U.friendIds.push(fid); audit('+1 do‘st: ' + (x.name || x.refCode)); saveS(); saveU(); pushCloudEvent('orders', { type: 'REFERRAL_ORDER', code: x.refCode, friendId: fid }); renderAdmin(); },
  saveSettings: async () => {
    const g = k => $('#s_' + k).value.trim(), s = S.settings;
    Object.assign(s, { brand: g('brand') || s.brand, slogan: g('slogan'), phone1: g('phone1'), phone2: g('phone2'), address: g('address') || s.address, mapsUrl: g('mapsUrl'), lat: +g('lat') || s.lat, lng: +g('lng') || s.lng, hours: g('hours'), card: g('card'), near: +g('near') || 0, far: +g('far') || 0, open: $('#s_open').value === '1', adminIds: [g('a0'), g('a1'), g('a2')] });
    const np = g('pin'); if (np) { if (np.length < 4) return toast('PIN kamida 4 belgi'); s.pin = await sha(np); }
    audit('Sozlamalar yangilandi'); saveS(); pushState('SETTINGS_SYNC', { s: publicSettings() }); toast('Saqlandi ✓'); updateChrome(); renderAdmin();
  }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const f = ACT[b.dataset.act]; if (!f) return;
  if (b.tagName === 'A') e.preventDefault();
  f(b.dataset, b, e);
});
document.addEventListener('input', e => {
  const el = e.target;
  if (el.id === 'q') { UI.q = el.value; const l = $('#list'); if (l) l.innerHTML = searchList(); return; }
  const k = el.dataset && el.dataset.bind; if (!k) return;
  if (k.indexOf('draft.') === 0) U.draft[k.slice(6)] = el.value; else U[k] = el.value;
  saveU();
});
document.addEventListener('change', e => {
  const el = e.target; if (el.type !== 'file' || !el.files || !el.files[0]) return;
  if (el.id === 'hero1file') compressImg(el.files[0], d => { S.settings.heroImg1 = d; audit('Banner 1 rasmi yangilandi'); saveS(); pushState('SETTINGS_SYNC', { s: publicSettings() }); toast('Rasm saqlandi ✓'); renderAdmin(); render(); });
  else if (el.id === 'hero2file') compressImg(el.files[0], d => { S.settings.heroImg2 = d; audit('Banner 2 rasmi yangilandi'); saveS(); pushState('SETTINGS_SYNC', { s: publicSettings() }); toast('Rasm saqlandi ✓'); renderAdmin(); render(); });
  else if (el.dataset && el.dataset.catimg) { const k = el.dataset.catimg; compressImg(el.files[0], d => { S.settings.catImgs = S.settings.catImgs || {}; S.settings.catImgs[k] = d; audit('Kategoriya rasmi yangilandi: ' + k); saveS(); pushState('SETTINGS_SYNC', { s: publicSettings() }); toast('Rasm saqlandi ✓'); renderAdmin(); render(); }); }
});

/* ---------- Boshlash ---------- */
(function boot() {
  try {
    const p = new URLSearchParams(location.search);
    const code = ((p.get('r') || (tg && tg.initDataUnsafe && tg.initDataUnsafe.start_param) || '') + '').trim().toUpperCase();
    if (/^[A-Z]{4}$/.test(code) && code !== U.refCode && !U.hasOrdered && !U.pendingRef) U.pendingRef = code;
  } catch (e) {}
  saveS(); saveU(); render(); startSync();
  setTimeout(() => { const sp = $('#splash'); if (sp) { sp.classList.add('off'); setTimeout(() => sp.remove(), 500); } }, 1300);
})();
