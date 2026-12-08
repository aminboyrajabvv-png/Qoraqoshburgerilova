/* ===================== QORAQOSH BURGER — Android ilova (avtomatik yig‘ilgan: tools/patch_app.py) ===================== */
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Math.round(+n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' so‘m';
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const sum = (a, f) => a.reduce((s, x) => s + (+f(x) || 0), 0);
const YT_URL = 'https://www.youtube.com/@qoraqoshburger';
const IG_URL = 'https://www.instagram.com/qoraqosh_burger?cnvx=MWcxd2F6Znp4YWViZg==';
const BURGER_IMG = 'img/burger.jpg';

/* ---------- Tillar ---------- */
const T = {
  uz: { hello: 'Salom', title: 'Bugun nima buyurtma qilamiz?', search: 'Burger, lavash, pizza qidirish...', p1t: '10 TA DO‘ST = BEPUL HOT DOG', p1s: 'Do‘stlaringizni taklif qiling', p2t: '3% KESHBEK', p2s: 'Birinchi buyurtmangizga', c_all: 'Barchasi', c_fav: 'Sevimli', c_hotdog: 'Hot Dog', c_lavash: 'Lavash', c_burger: 'Burger', c_pizza: 'Pizza', c_kfc: 'KFC & Fri', c_drinks: 'Ichimliklar', c_sauce: 'Souslar', n_home: 'Asosiy', n_search: 'Qidiruv', n_cart: 'Savat', n_orders: 'Buyurtmalar', n_profile: 'Profil', empty: 'Hech narsa topilmadi', cartEmpty: 'Savat bo‘sh', delivery: 'Yetkazib berish', pickup: 'Olib ketish', cash: '💵 Naqd', card: '💳 Karta', name: 'Ismingiz', phone: 'Telefon raqam', address: 'Manzil (ko‘cha, uy)', note: 'Izoh (ixtiyoriy)', loc: 'Xaritadan lokatsiyani belgilash', locSet: 'Lokatsiya belgilandi', food: 'Mahsulotlar', fee: 'Yetkazib berish', bonus: 'Keshbek chegirmasi', total: 'Jami', order: 'Buyurtma berish', copy: 'Nusxalash', copied: 'Nusxalandi', noOrders: 'Hali buyurtma yo‘q', myCode: 'Taklif kodim', invite: 'Do‘stlarni taklif qilish', enterCode: 'Taklif kodini kiriting', apply: 'Qo‘llash', logout: 'Chiqish', lang: 'Til', bonusBal: 'Keshbek balansi', useBonus: 'Keshbekni ishlatish', freeDog: '🌭 Bepul Hot Dog olish', friends: 'Buyurtma bergan do‘stlar', closed: 'Hozir yopiq. Ish vaqti', notif: 'Bildirishnomalar', noNotif: 'Hozircha yangilik yo‘q', added: 'Savatga qo‘shildi', sent: 'Buyurtma yuborildi ✅', st_accepted: 'Qabul qilindi', st_preparing: 'Tayyorlanmoqda', st_courier: 'Kuryerda', st_delivered: 'Yetkazildi', st_cancelled: 'Bekor qilindi', payCard: 'Quyidagi kartaga o‘tkazing', fav2: 'Sevimlilar', inviteText: 'QORAQOSH BURGER — eng mazali burgerlar! Mening havolam orqali kiring:', refOk: 'Taklif kodi qabul qilindi', refBad: 'Kod noto‘g‘ri', needPhone: 'Telefon raqamni kiriting', needAddr: 'Manzilni kiriting', needLoc: 'Lokatsiyani belgilang', needName: 'Ismingizni kiriting', see_all: 'Barchasi', cats: 'Kategoriyalar', popular: 'Mashhur mahsulotlar', follow: 'Bizni kuzating', add_cart: 'Savatga qo‘shish', ingr: 'Tarkibi', descr: 'Tavsif', checkout: 'Buyurtma berish', next: 'Davom etish', near_zone: 'Yaqin hudud (≤ 3 km)', far_zone: 'Uzoq hudud (> 3 km)', pay_title: 'To‘lov', order_no: 'Buyurtma raqami', pay_method: 'To‘lov usuli', cash_desc: 'Yetkazilganda to‘lanadi', card_desc: 'Kartaga o‘tkazma', confirm: 'Buyurtmani tasdiqlash', status_title: 'Buyurtma holati', my_orders: 'Buyurtmalarim', ot_all: 'Barchasi', ot_active: 'Faol', ot_done: 'Topshirilgan', ot_cancel: 'Bekor', details: 'Batafsil', reorder: 'Qayta buyurtma berish', to_orders: 'Buyurtmalarga qaytish', order_hist: 'Buyurtmalar tarixi', guest: 'Mehmon', no_fav: 'Sevimlilar bo‘sh', set_loc_hint: 'Avval lokatsiyani belgilang', loc_title: 'Yetkazish manzili', loc_help: 'Xaritada bosing yoki GPS tugmasini ishlating', ready: 'Tayyor', est: 'Lokatsiya tanlanganda hisoblanadi', cancelled_note: 'Buyurtma bekor qilindi' },
  ru: { hello: 'Привет', title: 'Что закажем сегодня?', search: 'Поиск: бургер, лаваш, пицца...', p1t: '10 ДРУЗЕЙ = БЕСПЛАТНЫЙ ХОТ-ДОГ', p1s: 'Приглашайте друзей', p2t: '3% КЭШБЭК', p2s: 'На первый заказ', c_all: 'Все', c_fav: 'Любимое', c_hotdog: 'Хот-дог', c_lavash: 'Лаваш', c_burger: 'Бургер', c_pizza: 'Пицца', c_kfc: 'KFC и фри', c_drinks: 'Напитки', c_sauce: 'Соусы', n_home: 'Главная', n_search: 'Поиск', n_cart: 'Корзина', n_orders: 'Заказы', n_profile: 'Профиль', empty: 'Ничего не найдено', cartEmpty: 'Корзина пуста', delivery: 'Доставка', pickup: 'Самовывоз', cash: '💵 Наличные', card: '💳 Карта', name: 'Ваше имя', phone: 'Номер телефона', address: 'Адрес (улица, дом)', note: 'Комментарий (необязательно)', loc: 'Отметить точку на карте', locSet: 'Точка отмечена', food: 'Товары', fee: 'Доставка', bonus: 'Скидка кэшбэком', total: 'Итого', order: 'Оформить заказ', copy: 'Копировать', copied: 'Скопировано', noOrders: 'Заказов пока нет', myCode: 'Мой код', invite: 'Пригласить друзей', enterCode: 'Введите код приглашения', apply: 'Применить', logout: 'Выйти', lang: 'Язык', bonusBal: 'Баланс кэшбэка', useBonus: 'Использовать кэшбэк', freeDog: '🌭 Получить бесплатный хот-дог', friends: 'Друзей сделали заказ', closed: 'Сейчас закрыто. Время работы', notif: 'Уведомления', noNotif: 'Пока ничего нового', added: 'Добавлено в корзину', sent: 'Заказ отправлен ✅', st_accepted: 'Принят', st_preparing: 'Готовится', st_courier: 'У курьера', st_delivered: 'Доставлен', st_cancelled: 'Отменён', payCard: 'Переведите на карту', fav2: 'Избранное', inviteText: 'QORAQOSH BURGER — самые вкусные бургеры! Заходите по моей ссылке:', refOk: 'Код принят', refBad: 'Неверный код', needPhone: 'Введите номер телефона', needAddr: 'Введите адрес', needLoc: 'Отметьте точку на карте', needName: 'Введите имя', see_all: 'Все', cats: 'Категории', popular: 'Популярное', follow: 'Мы в соцсетях', add_cart: 'В корзину', ingr: 'Состав', descr: 'Описание', checkout: 'Оформление', next: 'Продолжить', near_zone: 'Ближняя зона (≤ 3 км)', far_zone: 'Дальняя зона (> 3 км)', pay_title: 'Оплата', order_no: 'Номер заказа', pay_method: 'Способ оплаты', cash_desc: 'Оплата при доставке', card_desc: 'Перевод на карту', confirm: 'Подтвердить заказ', status_title: 'Статус заказа', my_orders: 'Мои заказы', ot_all: 'Все', ot_active: 'Активные', ot_done: 'Доставленные', ot_cancel: 'Отменённые', details: 'Подробнее', reorder: 'Повторить заказ', to_orders: 'К заказам', order_hist: 'История заказов', guest: 'Гость', no_fav: 'Избранное пусто', set_loc_hint: 'Сначала отметьте точку на карте', loc_title: 'Адрес доставки', loc_help: 'Нажмите на карту или используйте GPS', ready: 'Готово', est: 'Рассчитается после выбора точки', cancelled_note: 'Заказ отменён' },
  en: { hello: 'Hello', title: 'What shall we order today?', search: 'Search burger, lavash, pizza...', p1t: '10 FRIENDS = FREE HOT DOG', p1s: 'Invite your friends', p2t: '3% CASHBACK', p2s: 'On your first order', c_all: 'All', c_fav: 'Favorites', c_hotdog: 'Hot Dog', c_lavash: 'Lavash', c_burger: 'Burger', c_pizza: 'Pizza', c_kfc: 'KFC & Fries', c_drinks: 'Drinks', c_sauce: 'Sauces', n_home: 'Home', n_search: 'Search', n_cart: 'Cart', n_orders: 'Orders', n_profile: 'Profile', empty: 'Nothing found', cartEmpty: 'Your cart is empty', delivery: 'Delivery', pickup: 'Pickup', cash: '💵 Cash', card: '💳 Card', name: 'Your name', phone: 'Phone number', address: 'Address (street, house)', note: 'Note (optional)', loc: 'Pin location on the map', locSet: 'Location set', food: 'Items', fee: 'Delivery', bonus: 'Cashback discount', total: 'Total', order: 'Place order', copy: 'Copy', copied: 'Copied', noOrders: 'No orders yet', myCode: 'My invite code', invite: 'Invite friends', enterCode: 'Enter invite code', apply: 'Apply', logout: 'Log out', lang: 'Language', bonusBal: 'Cashback balance', useBonus: 'Use cashback', freeDog: '🌭 Claim free Hot Dog', friends: 'Friends who ordered', closed: 'Closed now. Hours', notif: 'Notifications', noNotif: 'Nothing new yet', added: 'Added to cart', sent: 'Order sent ✅', st_accepted: 'Accepted', st_preparing: 'Preparing', st_courier: 'With courier', st_delivered: 'Delivered', st_cancelled: 'Cancelled', payCard: 'Transfer to this card', fav2: 'Favorites', inviteText: 'QORAQOSH BURGER — the tastiest burgers! Join via my link:', refOk: 'Invite code accepted', refBad: 'Invalid code', needPhone: 'Enter phone number', needAddr: 'Enter address', needLoc: 'Pin your location', needName: 'Enter your name', see_all: 'See all', cats: 'Categories', popular: 'Popular items', follow: 'Follow us', add_cart: 'Add to cart', ingr: 'Ingredients', descr: 'Description', checkout: 'Checkout', next: 'Continue', near_zone: 'Near zone (≤ 3 km)', far_zone: 'Far zone (> 3 km)', pay_title: 'Payment', order_no: 'Order number', pay_method: 'Payment method', cash_desc: 'Pay on delivery', card_desc: 'Card transfer', confirm: 'Confirm order', status_title: 'Order status', my_orders: 'My orders', ot_all: 'All', ot_active: 'Active', ot_done: 'Delivered', ot_cancel: 'Cancelled', details: 'Details', reorder: 'Order again', to_orders: 'Back to orders', order_hist: 'Order history', guest: 'Guest', no_fav: 'No favorites yet', set_loc_hint: 'Pin your location first', loc_title: 'Delivery address', loc_help: 'Tap the map or use GPS', ready: 'Done', est: 'Calculated once the location is set', cancelled_note: 'Order cancelled' }
};

/* Kirish ekrani va yangi matnlar */
Object.assign(T.uz, { a_google: 'Google (Gmail) orqali', a_phone: 'Telefon raqami orqali', a_login: 'Kirish', a_register: 'Ro‘yxatdan o‘tish', a_email: 'Gmail manzil', a_pass: 'Parol', a_name: 'Ismingiz', a_phone_l: 'Telefon raqam', a_code: '4 raqamli kod', a_code2: 'Kodni takrorlang', a_go: 'Kirish', a_create: 'Hisob yaratish', a_newphone: 'Bu raqam yangi. Ismingizni kiriting va kodni takrorlang.', a_hint_phone: 'Kodni eslab qoling — keyingi kirishda kerak bo‘ladi.', a_hint_pw: 'Parol kamida 8 belgidan iborat bo‘lsin.', a_bootstrap: 'Birinchi adminni yaratish', a_setupkey: 'Sozlash kaliti (serverda)', a_code_mismatch: 'Kodlar bir xil emas', a_need_email: 'Gmail manzilni kiriting', a_need_pass: 'Parolni kiriting', e_net: 'Serverga ulanib bo‘lmadi', e_retry: 'Qayta urinish', offline: 'Internet yo‘q', st_new: 'Yangi', st_ready: 'Tayyor', st_picked: 'Topshirildi', del_acc: 'Hisobni o‘chirish', privacy: 'Maxfiylik siyosati', exit_again: 'Chiqish uchun yana bir marta bosing', welcome: 'Xush kelibsiz!', logout_q: 'Hisobdan chiqasizmi?', yes: 'Ha', no: 'Yo‘q', del_q: 'Hisobingiz va shaxsiy ma’lumotlaringiz o‘chiriladi. Parol (yoki 4 raqamli kod) bilan tasdiqlang.', del_ok: 'Hisob o‘chirildi', session_end: 'Seans tugadi. Qaytadan kiring', cb_note: 'Keshbek buyurtma yetkazilgach qo‘shiladi' });
Object.assign(T.ru, { a_google: 'Через Google (Gmail)', a_phone: 'По номеру телефона', a_login: 'Войти', a_register: 'Регистрация', a_email: 'Адрес Gmail', a_pass: 'Пароль', a_name: 'Ваше имя', a_phone_l: 'Номер телефона', a_code: '4-значный код', a_code2: 'Повторите код', a_go: 'Войти', a_create: 'Создать аккаунт', a_newphone: 'Этот номер новый. Введите имя и повторите код.', a_hint_phone: 'Запомните код — он понадобится при следующем входе.', a_hint_pw: 'Пароль — не менее 8 символов.', a_bootstrap: 'Создать первого админа', a_setupkey: 'Ключ настройки (на сервере)', a_code_mismatch: 'Коды не совпадают', a_need_email: 'Введите Gmail', a_need_pass: 'Введите пароль', e_net: 'Нет связи с сервером', e_retry: 'Повторить', offline: 'Нет интернета', st_new: 'Новый', st_ready: 'Готов', st_picked: 'Выдан', del_acc: 'Удалить аккаунт', privacy: 'Политика конфиденциальности', exit_again: 'Нажмите ещё раз для выхода', welcome: 'Добро пожаловать!', logout_q: 'Выйти из аккаунта?', yes: 'Да', no: 'Нет', del_q: 'Аккаунт и личные данные будут удалены. Подтвердите паролем (или 4-значным кодом).', del_ok: 'Аккаунт удалён', session_end: 'Сеанс завершён. Войдите снова', cb_note: 'Кэшбэк начисляется после доставки' });
Object.assign(T.en, { a_google: 'With Google (Gmail)', a_phone: 'With phone number', a_login: 'Log in', a_register: 'Sign up', a_email: 'Gmail address', a_pass: 'Password', a_name: 'Your name', a_phone_l: 'Phone number', a_code: '4-digit code', a_code2: 'Repeat the code', a_go: 'Log in', a_create: 'Create account', a_newphone: 'This number is new. Enter your name and repeat the code.', a_hint_phone: 'Remember the code — you will need it next time.', a_hint_pw: 'Password must be at least 8 characters.', a_bootstrap: 'Create the first admin', a_setupkey: 'Setup key (on the server)', a_code_mismatch: 'Codes do not match', a_need_email: 'Enter your Gmail', a_need_pass: 'Enter your password', e_net: 'Cannot reach the server', e_retry: 'Try again', offline: 'No internet', st_new: 'New', st_ready: 'Ready', st_picked: 'Picked up', del_acc: 'Delete account', privacy: 'Privacy policy', exit_again: 'Press again to exit', welcome: 'Welcome!', logout_q: 'Log out?', yes: 'Yes', no: 'No', del_q: 'Your account and personal data will be deleted. Confirm with your password (or 4-digit code).', del_ok: 'Account deleted', session_end: 'Session expired. Please log in again', cb_note: 'Cashback is added after delivery' });
const t = k => {
  if (k.indexOf('c_') === 0 && k !== 'c_all' && k !== 'c_fav') { const c = ((S.settings && S.settings.cats) || []).find(x => 'c_' + x.id === k); if (c) return c[U.lang] || c.uz; }
  return (T[U.lang] && T[U.lang][k]) || T.uz[k] || k;
};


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


/* ---------- Kategoriyalar (admin paneldan o‘zgaradi) ---------- */
const POPULAR = ['p9', 'p2', 'p7', 'p13', 'p15', 'p11'];
const BASE_CATS = [['all', '✨'], ['fav', '❤️']];
let CATS = BASE_CATS.slice(), CE = Object.fromEntries(CATS), CAT_UZ = {};
function rebuildCats() {
  const cs = (S.settings && S.settings.cats) || [];
  CATS = BASE_CATS.concat(cs.map(c => [c.id, c.e]));
  CE = Object.fromEntries(CATS);
  CAT_UZ = Object.fromEntries(cs.map(c => [c.id, c.uz]));
}
const catIcon = c => { const im = S.settings.catImgs && S.settings.catImgs[c[0]]; return im ? `<img src="${esc(im)}" style="width:100%;height:100%;object-fit:cover;border-radius:18px">` : c[1]; };


const TAB = ['home', 'search', 'cart', 'orders', 'profile'];
const FOOT = ['home', 'search', 'orders', 'profile', 'cat', 'favs'];
let UI = { route: 'home', cat: 'all', q: '', pid: null, pq: 1, oid: null, otab: 'all', stack: [], useBonus: false, nextId: null, admin: false, tab: 'dashboard', busy: false, aof: 'active' };

const pad2 = n => String(n).padStart(2, '0');
const stamp = ts => { const d = new Date(ts); return `${pad2(d.getDate())}.${pad2(d.getMonth() + 1)} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`; };
const hm = ts => { const d = new Date(ts); return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`; };
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove('on'), 2200); }
const showToast = toast;
function copyText(txt) {
  const done = () => toast(t('copied'));
  const fb = () => { const a = document.createElement('textarea'); a.value = txt; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (e) {} a.remove(); done(); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fb); else fb();
}
const haversine = (a, b, c, d) => { const R = 6371, r = x => x * Math.PI / 180, dl = r(c - a), dg = r(d - b); const x = Math.sin(dl / 2) ** 2 + Math.cos(r(a)) * Math.cos(r(c)) * Math.sin(dg / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
const mapsLink = c => `https://www.google.com/maps?q=${encodeURIComponent(c.lat)},${encodeURIComponent(c.lng)}`;
const baseUrl = () => CFG.SHARE_URL || (API_BASE ? API_BASE + '/' : (location.protocol.indexOf('http') === 0 ? location.origin + '/' : ''));
const inviteLink = () => baseUrl() + '?r=' + U.refCode;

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
const freeAvail = () => (U.freeAvailable || 0) - sum(U.cart.filter(c => c.free), c => c.qty);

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
const p2tx = () => t('p2t').replace(/^[\d.,]+%/, (+S.settings.cashbackPct || 0) + '%');
const p1tx = () => t('p1t').replace(/^\d+/, String(+S.settings.refTarget || 10));
function heroHTML() {
  const em = s => esc(s).replace(/^(\S+)/, '<em>$1</em>');
  const em2 = s => esc(s).replace(/(BEPUL.*|БЕСПЛАТНЫЙ.*|FREE.*)$/i, '<em>$1</em>');
  const h1 = S.settings.heroImg1 || BURGER_IMG;
  const h2 = S.settings.heroImg2 ? `<img class="im" src="${esc(S.settings.heroImg2)}" alt="">` : '<span class="em2">🌭</span>';
  return `<div class="hero" id="hero"><button class="slide" data-act="go" data-r="cat" data-cat="all"><div class="tx"><h2>${em(p2tx())}</h2><span class="pill">${esc(t('p2s'))}</span></div><img class="im" src="${esc(h1)}" alt=""></button><button class="slide" data-act="go" data-r="profile"><div class="tx"><h2>${em2(p1tx())}</h2><span class="pill">${esc(t('p1s'))}</span></div>${h2}</button></div><div class="dots" id="dots"><i class="on"></i><i></i></div>`;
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
    <label class="fl"><span>${t('name')}</span><input data-bind="draft.name" autocomplete="name" value="${esc(d.name !== undefined ? d.name : U.name)}"></label>
    <label class="fl"><span>${t('phone')}</span><input data-bind="draft.phone" inputmode="tel" autocomplete="tel" placeholder="+998" value="${esc(d.phone !== undefined ? d.phone : U.phone)}"></label>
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
    const steps = NEXT[o.deliveryType] || NEXT.delivery;
    const hist = (o.history && o.history.length) ? o.history : [{ s: 'new', t: o.createdAt }];
    const at = s => { const h = hist.slice().reverse().find(x => x.s === s); return h ? hm(h.t) : ''; };
    const bad = o.status === 'cancelled', idx = steps.indexOf(o.status);
    const stepsHTML = steps.map((s, i) => {
      const done = !bad ? i <= idx : i === 0;
      return `<div class="st ${done ? 'done' : ''} ${!bad && i === idx ? 'cur' : ''}"><div class="dot">${done ? '✓' : ''}</div><div><b>${stLabel(o, s)}</b><div class="mut">${at(s)}</div></div></div>`;
    }).join('') + (bad ? `<div class="st bad"><div class="dot">✕</div><div><b>${t('st_cancelled')}</b><div class="mut">${at('cancelled')}</div></div></div>` : '');
    return `${sub(t('status_title'))}<div class="pad">
    <div class="card"><div class="row sp"><b>#${esc(o.id.slice(-6).toUpperCase())}</b><span class="chip ${stColor(o.status)}">${stLabel(o, o.status)}</span></div><div class="mut" style="margin-top:4px">${fmt(o.total)} · ${stamp(o.createdAt)}</div></div>
    <div class="card"><div class="tl">${stepsHTML}</div></div>
    <div class="card">${o.items.map(i => `<div class="row sp mut"><span>${esc(i.name)} × ${i.qty}</span><span>${fmt(i.price * i.qty)}</span></div>`).join('')}
    ${o.address ? `<div class="mut" style="margin-top:8px">📍 ${esc(o.address)}</div>` : ''}
    <div class="tot"><span>${t('fee')}</span><span>${fmt(o.delivery)}</span></div>${o.bonusUsed ? `<div class="tot"><span>${t('bonus')}</span><span>− ${fmt(o.bonusUsed)}</span></div>` : ''}<div class="tot big"><span>${t('total')}</span><b>${fmt(o.total)}</b></div></div>
    <button class="btn" data-act="go" data-r="orders">${t('to_orders')}</button></div>`;
  },
  orders() {
    const all = S.orders.slice().sort((a, b) => b.createdAt - a.createdAt);
    const f = { all: () => true, active: o => ACTIVE_ST.includes(o.status), done: o => o.status === 'delivered', cancel: o => o.status === 'cancelled' }[UI.otab] || (() => true);
    const list = all.filter(f);
    const tabs = [['all', 'ot_all'], ['active', 'ot_active'], ['done', 'ot_done'], ['cancel', 'ot_cancel']].map(x => `<button class="${UI.otab === x[0] ? 'on' : ''}" data-act="otab" data-v="${x[0]}">${t(x[1])}</button>`).join('');
    const cards = list.map(o => `<div class="card" data-act="viewOrder" data-id="${o.id}"><div class="row sp"><b>#${esc(o.id.slice(-6).toUpperCase())}</b><span class="chip ${stColor(o.status)}">${stLabel(o, o.status)}</span></div><div class="mut" style="margin:4px 0 8px">${stamp(o.createdAt)} · ${o.deliveryType === 'pickup' ? t('pickup') : t('delivery')} · ${o.payment === 'card' ? t('card') : t('cash')}</div>${o.items.slice(0, 3).map(i => `<div class="row sp mut"><span>${esc(i.name)} × ${i.qty}</span><span>${fmt(i.price * i.qty)}</span></div>`).join('')}${o.items.length > 3 ? `<div class="mut">+${o.items.length - 3}</div>` : ''}<div class="tot big"><span>${t('total')}</span><b>${fmt(o.total)}</b></div><div class="row" style="margin-top:10px"><button class="btn sm" style="flex:1">${t('details')}</button><button class="btn sm gold" style="flex:1" data-act="reorder" data-id="${o.id}">${t('reorder')}</button></div></div>`).join('');
    return `${sub(t('my_orders'), '', true)}<div class="otabs">${tabs}</div><div class="pad">${cards || `<div class="card mut c">🧾<br>${t('noOrders')}</div>`}</div>`;
  },
  profile() {
    const tgt = +S.settings.refTarget || 10, fr = U.friendCount || 0, prog = Math.round((fr % tgt) / tgt * 100);
    const langName = { uz: 'O‘zbekcha', ru: 'Русский', en: 'English' }[U.lang];
    return `${sub(t('n_profile'), '', true)}<div class="pad">
    <div class="card row"><div class="avatar">${esc((U.name || '?').trim().charAt(0).toUpperCase() || '?')}</div><div style="flex:1;min-width:0"><b style="font-size:17px">${esc(U.name || t('guest'))}</b><div class="mut" style="overflow:hidden;text-overflow:ellipsis">${esc(U.email || U.phone)}</div>${U.email && U.phone ? `<div class="mut">${esc(U.phone)}</div>` : ''}</div></div>
    <div class="card row sp" style="border-color:rgba(255,208,0,.35)"><span class="mut">${t('bonusBal')}</span><b class="price" style="font-size:15px">${fmt(U.bonusBalance)}</b></div>
    <div class="menu">
      <button class="mi" data-act="go" data-r="lang"><span class="ic">🌐</span><span class="lb">${t('lang')}</span><span class="vl">${langName}</span><span class="ch">›</span></button>
      <button class="mi" data-act="go" data-r="favs"><span class="ic">❤️</span><span class="lb">${t('fav2')}</span><span class="vl">${U.favs.length}</span><span class="ch">›</span></button>
      <button class="mi" data-act="go" data-r="orders"><span class="ic">🧾</span><span class="lb">${t('order_hist')}</span><span class="ch">›</span></button>
      <button class="mi" data-act="go" data-r="notifs"><span class="ic">🔔</span><span class="lb">${t('notif')}</span><span class="vl">${U.notifs.filter(n => !n.read).length || ''}</span><span class="ch">›</span></button>
    </div>
    <div class="card"><div class="mut">${t('myCode')}</div><div class="cardbox"><b>${esc(U.refCode)}</b><button class="btn sm" data-act="copyLink">${t('copy')}</button></div>
    <div class="row sp"><span>${t('friends')}</span><b>${fr}</b></div><div class="bar"><i style="width:${prog}%"></i></div><div class="mut">${fr % tgt}/${tgt} → 🌭 ${esc((p1tx().split('=')[1] || '').trim())}</div>
    <div style="height:10px"></div><button class="btn gold" data-act="share">${t('invite')}</button></div>
    ${U.referred || U.hasOrdered ? '' : `<div class="card"><label class="fl" style="margin:0"><span>${t('enterCode')}</span><div class="row"><input id="manual-ref-input" maxlength="4" style="text-transform:uppercase" value="${esc(U.pendingRef)}"><button class="btn sm gold" data-act="applyRef">${t('apply')}</button></div></label></div>`}
    <div class="card"><div class="mut">📞 ${esc(S.settings.phone1)}${S.settings.phone2 ? ' · ' + esc(S.settings.phone2) : ''}<br>🕒 ${esc(S.settings.hours)}<br>📍 ${esc(S.settings.address)}</div></div>
    <div class="menu">
      <button class="mi" data-act="privacy"><span class="ic">🔒</span><span class="lb">${t('privacy')}</span><span class="ch">›</span></button>
      <button class="mi dng" data-act="delAcc"><span class="ic">🗑</span><span class="lb">${t('del_acc')}</span></button>
      <button class="mi dng" data-act="logout"><span class="ic">🚪</span><span class="lb">${t('logout')}</span></button>
    </div></div>`;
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
  $('#hdr').innerHTML = `<div class="brand"><img src="${esc(logoSrc())}" alt=""><div><b>${esc(S.settings.brand)}</b><button class="addr" data-act="branch">📍 ${esc(S.settings.address.split(',').slice(0, 2).join(','))}</button></div></div><div class="hb"><button class="ib" data-act="go" data-r="notifs" aria-label="Bildirishnomalar">🔔${unread ? `<i>${unread}</i>` : ''}</button><button class="ib" data-act="go" data-r="profile" aria-label="Profil">👤</button></div>`;
  const n = cartCount();
  const items = [['home', '🏠', 'n_home'], ['search', '🔍', 'n_search'], ['cart', '🛒', 'n_cart'], ['orders', '🧾', 'n_orders'], ['profile', '👤', 'n_profile']];
  $('#nav').innerHTML = items.map(i => `<button class="${UI.route === i[0] ? 'on' : ''}" data-act="go" data-r="${i[0]}"><span>${i[1]}</span>${t(i[2])}${i[0] === 'cart' && n ? `<i>${n}</i>` : ''}</button>`).join('');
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
  updateChrome(); afterRender();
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

/* ---------- Modal (bottom sheet) ---------- */
let MAP = null;
function closeSheet() { if (MAP && MAP.sheet) { try { MAP.m.remove(); } catch (e) {} MAP = null; } $('#modal-root').innerHTML = ''; }
function openSheet(html, mount) {
  closeSheet();
  $('#modal-root').innerHTML = `<div class="ov" data-act="ovClose"><div class="sheet pb-16 sm:pb-6">${html}</div></div>`;
  if (mount) setTimeout(mount, 30);
}
function confirmModal(text, yes) {
  openSheet(`<h3>${esc(text)}</h3><div class="row" style="margin-top:14px"><button class="btn" data-act="closeSheet">${t('no')}</button><button class="btn gold" id="cyes">${t('yes')}</button></div>`, () => { $('#cyes').onclick = () => { closeSheet(); yes(); }; });
}
let IMGS = {};
function compressImg(file, cb, dim) {
  const r = new FileReader();
  r.onload = () => { const im = new Image(); im.onload = () => { const sc = Math.min(1, (dim || 340) / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.width * sc)); c.height = Math.max(1, Math.round(im.height * sc)); const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); cb(c.toDataURL('image/jpeg', 0.72)); }; im.onerror = () => toast('Rasm o‘qilmadi'); im.src = r.result; };
  r.onerror = () => toast('Rasm o‘qilmadi');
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
    render();
  }
}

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


/* ---------- Server bilan ishlash: menyu, buyurtmalar, real vaqt ---------- */
function setNet(msg) { const el = $('#net'); if (!el) return; if (msg) { el.textContent = msg; el.classList.add('on'); } else el.classList.remove('on'); }
window.addEventListener('offline', () => setNet(t('offline')));
window.addEventListener('online', () => { setNet(''); if (U.loggedIn) { startStream(); refreshData(); } });
function applyBranding() {
  const lg = $('#splashLogo'), br = $('#splashBrand'), sl = $('#splashSlogan');
  if (lg) lg.src = S.settings.splashImg || logoSrc();
  if (br) br.textContent = S.settings.brand; if (sl) sl.textContent = S.settings.slogan;
  document.title = S.settings.brand;
}
async function loadMenu() {
  const r = await api('GET', '/api/menu');
  if (U.role !== 'admin') S.products = r.products;
  S.settings = Object.assign({}, S.settings, r.settings);
  saveS(); rebuildCats(); applyBranding();
}
async function loadAdmin() {
  const r = await api('GET', '/api/admin/state?days=90');
  Object.assign(S, { orders: r.orders, customers: r.customers, products: r.products, inventory: r.inventory, expenses: r.expenses, debts: r.debts, audit: r.audit, admins: r.admins, maxAdmins: r.maxAdmins });
  S.settings = Object.assign({}, S.settings, r.settings);
  rebuildCats(); applyBranding();
}
const stLabel = (o, s) => s === 'delivered' && o.deliveryType === 'pickup' ? t('st_picked') : t('st_' + s);
function notify(text) { U.notifs.unshift({ t: Date.now(), text, read: false }); U.notifs = U.notifs.slice(0, 50); saveU(); }
async function loadOrders() {
  const r = await api('GET', '/api/orders');
  const old = Object.fromEntries(S.orders.map(o => [o.id, o.status]));
  r.orders.forEach(o => { if (old[o.id] && old[o.id] !== o.status) { notify('#' + o.id.slice(-6).toUpperCase() + ' — ' + stLabel(o, o.status)); toast('🔔 ' + stLabel(o, o.status)); } });
  S.orders = r.orders; applyProfile(r.user); refresh();
}
let _rfBusy = false;
async function refreshData() {
  if (!U.loggedIn || _rfBusy) return; _rfBusy = true;
  try {
    if (U.role === 'admin') { await loadAdmin(); if (!isTyping() && !UI.dirty) renderAdmin(); }
    else { await Promise.all([loadMenu(), loadOrders()]); }
    setNet(navigator.onLine === false ? t('offline') : '');
  } catch (e) { if (e.code === 'NETWORK') setNet(navigator.onLine === false ? t('offline') : ''); }
  finally { _rfBusy = false; }
}
const isTyping = () => { const a = document.activeElement; return !!(a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && $('#admin').contains(a)); };
function beep() {
  try { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = new C(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.value = 0.15; o.connect(g); g.connect(c.destination); o.start(); setTimeout(() => { o.stop(); c.close(); }, 260); } catch (e) { /* ovoz ruxsati yo‘q */ }
}
let STREAM = { ctl: null, run: false, retry: 0 }, _rfT = 0;
function startStream() { if (STREAM.run || !TOKEN) return; STREAM.run = true; streamLoop(); }
function stopStream() { STREAM.run = false; try { if (STREAM.ctl) STREAM.ctl.abort(); } catch (e) { /* yopilgan */ } STREAM.ctl = null; }
async function streamLoop() {
  while (STREAM.run && TOKEN) {
    try {
      STREAM.ctl = new AbortController();
      const r = await fetch(API_BASE + '/api/stream', { headers: { authorization: 'Bearer ' + TOKEN }, signal: STREAM.ctl.signal });
      if (r.status === 401) { STREAM.run = false; sessionExpired(); return; }
      if (!r.ok || !r.body) throw new Error('stream ' + r.status);
      STREAM.retry = 0;
      const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '';
      for (;;) {
        const { value, done } = await rd.read(); if (done) break;
        buf += dec.decode(value, { stream: true });
        let i; while ((i = buf.indexOf('\n\n')) >= 0) { const blk = buf.slice(0, i); buf = buf.slice(i + 2); onStreamEvent(blk); }
      }
    } catch (e) { if (!STREAM.run) return; }
    if (!STREAM.run) return;
    STREAM.retry = Math.min(STREAM.retry + 1, 5);
    await new Promise(res => setTimeout(res, 1000 * 2 ** STREAM.retry));
  }
  STREAM.run = false;
}
function onStreamEvent(blk) {
  let ev = '', data = '';
  blk.split('\n').forEach(l => { if (l.indexOf('event:') === 0) ev = l.slice(6).trim(); else if (l.indexOf('data:') === 0) data += l.slice(5).trim(); });
  if (!ev) return;
  if (ev === 'order_new' && U.role === 'admin') { toast('🛍 Yangi buyurtma!'); beep(); try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) { /* qo‘llab-quvvatlanmaydi */ } }
  clearTimeout(_rfT); _rfT = setTimeout(refreshData, 250);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && U.loggedIn) { startStream(); refreshData(); } });
setInterval(() => { if (U.loggedIn && !document.hidden) refreshData(); }, 30000);


/* ---------- Buyurtma berish ---------- */
function checkCart() {
  const s = S.settings, T0 = totals(), d = U.draft;
  if (!s.open) { toast(t('closed') + ' ' + s.hours); return false; }
  if (!T0.L.length) { toast(t('cartEmpty')); return false; }
  return true;
}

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
  toCheckout: () => { if (!checkCart()) return; go('checkout'); },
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
  share: () => shareText(t('inviteText') + '\n' + t('myCode') + ': ' + U.refCode, baseUrl() ? inviteLink() : undefined, S.settings.brand),
  applyRef: async () => { const v = (($('#manual-ref-input') || {}).value || '').trim().toUpperCase(); if (!/^[A-Z]{4}$/.test(v) || v === U.refCode || U.hasOrdered) return toast(t('refBad')); try { const r = await api('POST', '/api/me/apply-ref', { code: v }); applyProfile(r.user); LS.del('qb_pref'); U.pendingRef = ''; toast(t('refOk')); render(); } catch (e) { toast(e.message || t('refBad')); } },
  lang: d => { U.lang = d.v; LS.set('qb_lang', d.v); saveU(); render(); api('PATCH', '/api/me', { lang: d.v }).catch(() => {}); },
  ext: d => openExternalUrl(d.u),
  logout: () => confirmModal(t('logout_q'), () => doLogout()),
  closeSheet: () => closeSheet(),
  ovClose: (d, b, e) => { if (e.target === b) closeSheet(); },
  mCenter: () => { if (MAP) MAP.m.setView([+S.settings.lat, +S.settings.lng], 16); },
  mSat: () => { if (MAP) MAP.setMode(MAP.mode === 'm' ? 'y' : 'm'); },
  mGoogle: () => openExternalUrl(MAP && MAP.pick && U.coords ? mapsLink(U.coords) : S.settings.mapsUrl),
  mGps: () => { if (!navigator.geolocation) return toast('GPS mavjud emas'); toast('GPS aniqlanmoqda...'); navigator.geolocation.getCurrentPosition(p => { if (MAP) { setPin(p.coords.latitude, p.coords.longitude); MAP.m.setView([p.coords.latitude, p.coords.longitude], 16); } }, () => toast('GPS ruxsati berilmadi'), { enableHighAccuracy: true, timeout: 10000 }); }
};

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
