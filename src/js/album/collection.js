/* Album : collection, paquets, poussière, cartes liens et trophées (données et règles). */
import { ALBUM } from '../../donnees/index.js';
import { chCards, chName } from '../cartes.js';
import { S } from '../etat.js';
import { PAL, toast } from '../serie.js';

/* ===== Album de cartes =====
   Paquets gagnés avec l'objectif du jour (jamais avec les bonnes réponses), paquet doré à chaque palier,
   doublons convertis en poussière, poussière pour acheter un paquet ou fabriquer une carte précise.
   Une carte notée trop vite ne compte pas pour l'objectif (anti-triche). */
export const AL = ALBUM;
export const ALI = {};
AL.C.forEach(c => (ALI[c.id] = c));
AL.LIENS.forEach(l => (ALI[l.id] = l));
export const TYI = Object.fromEntries(AL.TYPES.map(t => [t.k, t]));
/* ordre d'affichage : par série, puis par rareté (commune → légendaire), puis par numéro */
const TYO = Object.fromEntries(AL.TYPES.map((t, i) => [t.k, i]));
export const CORD = AL.C.slice().sort((a, b) => TYO[a.t] - TYO[b.t] || a.r - b.r || a.no - b.no);
export const DUST = [5, 15, 40, 100],
  CRAFT = [40, 100, 200, 400],
  PACKP = 80,
  RCOL = ['#9aa3b7', '#6fa8ff', '#c084fc', '#ffc83d'];
/* cartes par paquet ; paquet bonus tous les BONUS jours de série */
export const NCART = 4,
  BONUS = 5;
export const A = {
  own: {},
  dust: 0,
  packs: [],
  got: {},
  pal: {},
  liens: {},
  nv: {},
  tro: {},
  wel: 0,
};
try {
  const a = JSON.parse(localStorage.getItem('allure.album') || 'null');
  if (a) Object.assign(A, a);
} catch (e) {}
let VUE = 0;
export const saveAl = () => {
  if (VUE) return;
  try {
    localStorage.setItem('allure.album', JSON.stringify(A));
  } catch (e) {}
};
if (!A.wel) {
  A.wel = 1;
  A.packs.push({ k: 'b' });
  saveAl();
}
if (checkLiens().length) saveAl();
export const nOwn = () => AL.C.filter(c => A.own[c.id]).length;
const pickW = w => {
  let x = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < w.length; i++) {
    x -= w[i];
    if (x < 0) return i;
  }
  return w.length - 1;
};
/* chances par carte : commune, rare, épique, légendaire */
const NORMAL = [70, 22, 7, 1],
  DORE = [40, 40, 15, 5],
  DORE_GARANTIE = [0, 0, 80, 20];
export function tirer(k) {
  /* paquet doré : la dernière carte est forcément épique ou légendaire */
  const W = k === 'o' ? [...Array(NCART - 1).fill(DORE), DORE_GARANTIE] : Array(NCART).fill(NORMAL),
    ids = [];
  for (const w of W) {
    const r = pickW(w);
    let pool = AL.C.filter(c => c.r === r && !ids.includes(c.id));
    if (!pool.length) pool = AL.C.filter(c => !ids.includes(c.id));
    ids.push(pool[Math.floor(Math.random() * pool.length)].id);
  }
  /* au moins une carte nouvelle tant qu'il manque des cartes non légendaires ;
     les légendaires ne sont jamais données par cette garantie, seulement par le tirage */
  const miss = AL.C.filter(c => c.r < 3 && !A.own[c.id] && !ids.includes(c.id));
  if (!ids.some(id => !A.own[id]) && miss.length) {
    const rs = [0, 1, 2].filter(r => miss.some(c => c.r === r)),
      w = [70, 22, 7].map((v, r) => (rs.includes(r) ? v : 0)),
      r = pickW(w),
      pool = miss.filter(c => c.r === r);
    let j = 0;
    ids.forEach((id, i) => {
      if (ALI[id].r < ALI[ids[j]].r) j = i;
    });
    ids[j] = pool[Math.floor(Math.random() * pool.length)].id;
  }
  const res = ids.map(id => {
    const neuf = !A.own[id];
    A.own[id] = (A.own[id] || 0) + 1;
    const d = neuf ? 0 : DUST[ALI[id].r];
    A.dust += d;
    if (neuf) A.nv[id] = 1;
    return { id, neuf, d };
  });
  const li = checkLiens();
  saveAl();
  return { res, li };
}
export function checkLiens() {
  const o = [];
  for (const l of AL.LIENS)
    if (!A.liens[l.id] && l.need.every(id => A.own[id])) {
      A.liens[l.id] = 1;
      A.nv[l.id] = 1;
      o.push(l.id);
    }
  return o;
}
/* paquets gagnés le jour t avec une série de s jours, renvoie leurs types :
   j paquet du jour, s paquet bonus de série (tous les BONUS jours), o paquet doré (palier) */
export function gagnerPaquet(t, s) {
  if (A.got[t]) return [];
  A.got[t] = 1;
  const ks = ['j'];
  A.packs.push({ k: 'j' });
  if (s % BONUS === 0) {
    A.packs.push({ k: 's', s });
    ks.push('s');
  }
  if (PAL.includes(s) && !A.pal[s]) {
    A.pal[s] = 1;
    A.packs.push({ k: 'o', s });
    ks.push('o');
  }
  for (const d in A.got) if (+d < t - 60) delete A.got[d];
  saveAl();
  return ks;
}
export function trophee(ch) {
  if (!ch || A.tro[ch]) return;
  const cs = chCards(ch);
  if (cs.length && cs.every(c => (S.srs.st[c.id] || {}).i >= 21)) {
    A.tro[ch] = 1;
    saveAl();
    toast(`Trophée obtenu, ${chName(ch)}.`, 'tro');
  }
}
/* aperçu, toutes les cartes affichées sans toucher à la collection */
const ALLO = Object.fromEntries(AL.C.map(c => [c.id, 1])),
  ALLL = Object.fromEntries(AL.LIENS.map(l => [l.id, 1]));
export function vue(f) {
  if (!S.apercu) return f();
  const o = A.own,
    l = A.liens,
    n = A.nv,
    d = A.dust,
    p = A.packs;
  VUE = 1;
  A.own = ALLO;
  A.liens = ALLL;
  A.nv = {};
  A.dust = 0;
  A.packs = [];
  try {
    return f();
  } finally {
    A.own = o;
    A.liens = l;
    A.nv = n;
    A.dust = d;
    A.packs = p;
    VUE = 0;
  }
}
