'use strict';
// Rasmiy menyu (27 ta mahsulot): [kategoriya, nomi, sotuv narxi, tannarx, tavsif]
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

const DEFAULT_CATS = [
  { id: 'hotdog', e: '🌭', uz: 'Hot Dog', ru: 'Хот-дог', en: 'Hot Dog' },
  { id: 'lavash', e: '🌯', uz: 'Lavash', ru: 'Лаваш', en: 'Lavash' },
  { id: 'burger', e: '🍔', uz: 'Burger', ru: 'Бургер', en: 'Burger' },
  { id: 'pizza', e: '🍕', uz: 'Pizza', ru: 'Пицца', en: 'Pizza' },
  { id: 'kfc', e: '🍗', uz: 'KFC & Fri', ru: 'KFC и фри', en: 'KFC & Fries' },
  { id: 'drinks', e: '🥤', uz: 'Ichimliklar', ru: 'Напитки', en: 'Drinks' },
  { id: 'sauce', e: '🥫', uz: 'Souslar', ru: 'Соусы', en: 'Sauces' }
];

const DEFAULT_SETTINGS = {
  brand: 'QORAQOSH BURGER',
  slogan: 'Eng mazali burgerlar faqat bizda!',
  address: 'D221, Qoraqosh, Xonqa tumani (Qoraqosh Burger)',
  mapsUrl: 'https://maps.app.goo.gl/x7ePkA9Nyx1hQeqDA',
  lat: 41.42801, lng: 60.73220,
  hours: '11:00 – 23:00',
  phone1: '+998 97 211 09 59', phone2: '+998 88 211 09 59',
  card: '9860 0617 1718 1810',
  near: 5000, far: 10000,
  open: true,
  cashbackPct: 3,
  refTarget: 10,
  logo: '', splashImg: '', heroImg1: '', heroImg2: '',
  catImgs: {},
  cats: DEFAULT_CATS
};

const DEFAULT_INVENTORY = [
  ['Mol go‘shti', 'kg', 5], ['Tovuq go‘shti', 'kg', 5], ['Sosiska', 'dona', 30], ['Non / lavash noni', 'dona', 50],
  ['Pishloq', 'kg', 2], ['Kartoshka', 'kg', 10], ['Un', 'kg', 10], ['Yog‘ (fri uchun)', 'l', 5], ['Sous va ziravorlar', 'kg', 2]
];

module.exports = { MENU, DEFAULT_CATS, DEFAULT_SETTINGS, DEFAULT_INVENTORY };
