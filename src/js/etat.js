/* État de l’application et enregistrement dans le navigateur (localStorage). */
import { FN, PG } from '../donnees/index.js';
import { defP } from './util.js';

/* ---------- état ----------
   allure.srs1 : révision et série */
export const S = {
  p: {},
  pk: {},
  view: null,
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
  const r = JSON.parse(localStorage.getItem('allure.srs1') || 'null');
  if (r && r.st) S.srs = Object.assign(S.srs, r);
} catch (e) {}
/* les clés « allure.* » sont gardées après le changement de nom, pour ne pas perdre la progression des élèves */
export const saveSrs = () => {
  try {
    localStorage.setItem('allure.srs1', JSON.stringify(S.srs));
  } catch (e) {}
};
/* courbe affichée à côté de la carte ouverte */
export const cur = () => S.scnF;
export { FN, PG };
