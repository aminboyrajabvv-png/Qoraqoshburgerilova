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

