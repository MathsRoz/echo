/* État de l’application et enregistrement dans le navigateur (localStorage). */
import { FN, PG } from '../donnees/index.js';
import { defP } from './util.js';

/* ---------- état ----------
   allure.v2 : réglages de l'onglet Fonctions (niveau) ; allure.srs1 : révision et série */
export const S = {
  lv: 2,
  fi: 0,
  p: {},
  pk: {},
  sel: -1,
  view: null,
  pm: false,
  mx: null,
  anim: null,
  top: 'today',
  chap: null,
  cc: -1,
  ses: null,
  scnF: null,
  scnIl: null,
  srs: { st: {}, act: null, np: 10, nd: { day: 0, n: 0 } },
};
FN.forEach(f => {
  S.p[f.id] = defP(f);
  S.pk[f.id] = f.params[0] && f.params[0].k;
});
try {
  const s2 = JSON.parse(localStorage.getItem('allure.v2') || 'null'),
    s = s2 || JSON.parse(localStorage.getItem('allure.v1') || '{}');
  if (s.lv != null) S.lv = s.lv;
} catch (e) {}
try {
  const r = JSON.parse(localStorage.getItem('allure.srs1') || 'null');
  if (r && r.st) S.srs = Object.assign(S.srs, r);
} catch (e) {}
/* les clés « allure.* » sont gardées après le changement de nom, pour ne pas perdre la progression des élèves */
export const saveSrs = () => {
  try {
    localStorage.setItem('allure.srs1', JSON.stringify(S.srs));
  } catch (e) {}
};
export const save = () => {
  try {
    localStorage.setItem('allure.v2', JSON.stringify({ lv: S.lv }));
  } catch (e) {}
};
export const cur = () => (S.top === 'fn' ? FN[S.fi] : S.scnF);
export const avail = () => FN.filter(f => f.lv <= S.lv);
export const props = F => (F || cur()).props.filter(p => p.lv <= S.lv);
export { FN, PG };
