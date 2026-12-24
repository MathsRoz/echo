/* Les chapitres sous forme de jeux de cartes : illustration, tranche, progression. */
import { DOMAINES, JEUX } from '../donnees/jeux.js';
import { chCards, co, titre } from './cartes.js';
import { S } from './etat.js';
import { calme, esc } from './util.js';

const J = ch => JEUX[ch] || ['a', titre(ch), ''];
export const nomCourt = ch => J(ch)[1];
export const domaine = ch => J(ch)[0];
/* domaines du niveau, avec leurs chapitres rangés par nom : l'ordre du cours n'est pas celui de tous */
export const rayons = () =>
  DOMAINES.map(d => ({
    k: d.k,
    nom: d[S.srs.niv] || d.n,
    chs: co()
      .chapitres.map(c => c.id)
      .filter(c => domaine(c) === d.k)
      .sort((a, b) => nomCourt(a).localeCompare(nomCourt(b), 'fr')),
  })).filter(d => d.chs.length);
export function progres(ch) {
  const cs = chCards(ch),
    vues = cs.filter(c => S.srs.st[c.id]).length,
    acq = cs.filter(c => (S.srs.st[c.id] || {}).i >= 21).length;
  return { n: cs.length, vues, acq };
}
export const progresTxt = ch => {
  const { n, vues, acq } = progres(ch);
  return `${n} cartes${vues ? `, ${vues} vue${vues > 1 ? 's' : ''}, ${acq} acquise${acq > 1 ? 's' : ''}` : ''}`;
};
/* un jeu : deux cartes dessous, la première face visible */
export const jeuH = (ch, cls = '') => {
  const { n, vues, acq } = progres(ch);
  return `<span class="jeu dom-${domaine(ch)} ${cls}"><u></u><u></u><span class="jf"><svg viewBox="0 0 100 100" aria-hidden="true">${J(ch)[2]}</svg><span class="jn">${esc(nomCourt(ch))}</span>${vues ? `<span class="jp" aria-hidden="true"><b style="width:${(100 * acq) / n}%"></b><i style="width:${(100 * (vues - acq)) / n}%"></i></span>` : ''}</span></span>`;
};
export const SIGNET =
  '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3h10v14l-5-4-5 4z"/></svg>';
/* les jeux posés sur la table, en éventail ; au-delà de MAX, le reste est compté */
const MAX = 7;
export function tableH(chs) {
  if (!chs.length)
    return `<div class="table vide"><span class="jeu"><span class="jf"></span></span><span class="jeu"><span class="jf"></span></span><span class="jeu"><span class="jf"></span></span></div>`;
  const L = chs.slice(-MAX),
    n = L.length;
  return `<div class="table" style="--n:${n}">${L.map((ch, i) => {
    const k = i - (n - 1) / 2;
    return `<button class="tj" data-ch="${ch}" style="--k:${k};--r:${((k * 14) / Math.max(2, n - 1)).toFixed(1)}deg" aria-label="${esc(titre(ch))}">${jeuH(ch)}</button>`;
  }).join('')}</div>`;
}
/* le dernier jeu posé arrive d'en bas */
export function poser(el) {
  if (!el || calme()) return;
  el.animate(
    [
      { translate: '0 70px', scale: '.8', opacity: 0 },
      { translate: '0 -8px', scale: '1.03', opacity: 1, offset: 0.7 },
      { translate: '0 0', scale: '1' },
    ],
    { duration: 420, easing: 'cubic-bezier(.2,.8,.3,1)' },
  );
}
