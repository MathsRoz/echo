/* Série de jours consécutifs, objectif du jour, paliers et messages (toast). */
import { A, BONUS, gagnerPaquet } from './album/collection.js';
import { packH } from './album/paquet.js';
import { TROI, albBadge } from './album/rendu.js';
import { S, saveSrs } from './etat.js';
import { rempliH } from './onde.js';
import { $, esc, today } from './util.js';

/* ===== Série de jours consécutifs =====
   Un jour est validé dès que l'élève a révisé OBJ cartes, ou terminé toute la révision du jour. */
export const OBJ = 10,
  PAL = [3, 7, 14, 30, 50, 100, 200, 365];
export const FLAME =
  '<svg class="flm" viewBox="0 0 20 24" aria-hidden="true"><path d="M10.6 1.2c.5 3.2-1.4 4.9-3 6.6C5.9 9.6 4 11.6 4 14.9 4 19 7 22.3 10.4 22.3s6.3-2.9 6.3-6.9c0-2.5-1.1-4.4-2.4-5.8.1 1.6-.5 2.9-1.6 3.5.3-4.6-1.3-9-2.1-11.9z"/></svg>';
const J = () => S.srs.jours || (S.srs.jours = {});
export const dayN = d => (J()[d] || {}).n || 0;
export const dayOk = d => {
  const j = J()[d];
  return !!j && (j.n >= OBJ || !!j.f);
};
/* aucune journée validée : l'accueil reste simple */
export const premierJour = () => !S.srs.best && !Object.keys(J()).some(d => dayOk(d));
/* ----- jours de repos -----
   Un jour de repos se gagne tous les REPOS jours de série (REPOS_MAX en réserve, dans S.srs.repos).
   Il sert tout seul quand l'élève oublie un jour : la série continue, mais ce jour n'y compte pas. */
export const REPOS = 7,
  REPOS_MAX = 2;
const jourRepos = d => !!(J()[d] || {}).r;
/* longueur de la série qui se termine le jour d */
const serieAu = d => {
  let s = 0;
  for (; dayOk(d) || jourRepos(d); d--) if (dayOk(d)) s++;
  return s;
};
export const streak = () => serieAu(dayOk(today()) ? today() : today() - 1);
/* comble les jours oubliés si la réserve suffit ; sinon la série est perdue et la réserve est gardée */
export function reposer() {
  /* première fois : on tient compte de la série déjà en cours */
  S.srs.repos ??= Math.min(REPOS_MAX, Math.floor(streak() / REPOS));
  const oublis = [];
  let d = today() - 1;
  while (!dayOk(d) && !jourRepos(d) && oublis.length <= S.srs.repos) oublis.push(d--);
  if (!oublis.length || oublis.length > S.srs.repos) return;
  for (const o of oublis) J()[o] = { ...J()[o], n: dayN(o), r: 1 };
  S.srs.repos -= oublis.length;
  saveSrs();
}
const best = () => Math.max(S.srs.best || 0, streak());
export function logDay(fin) {
  reposer();
  const t = today(),
    jj = J(),
    j = jj[t] || (jj[t] = { n: 0 }),
    was = dayOk(t);
  if (fin) j.f = 1;
  else j.n++;
  if (!was && dayOk(t)) {
    const s = streak();
    S.srs.best = Math.max(S.srs.best || 0, s);
    const pk = gagnerPaquet(t, s);
    const rep = s % REPOS === 0 && S.srs.repos < REPOS_MAX;
    if (rep) S.srs.repos++;
    if (S.ses) S.ses.won = { s, pal: PAL.includes(s), pk, rep };
    const n = pk.length;
    /* à la dernière carte, l'écran de fin de séance l'annonce déjà */
    if (!S.ses || S.ses.q.length)
      toast(
        `Objectif du jour atteint. Série de ${s} jour${s > 1 ? 's' : ''}.${n ? ` ${n > 1 ? `${['', '', 'Deux', 'Trois'][n] || n} paquets vous attendent` : 'Un paquet vous attend'} dans l’album.` : ''}${rep ? ' Vous gagnez un jour de repos.' : ''}`,
      );
    albBadge();
  }
  for (const k in jj) if (+k < t - 500) delete jj[k];
}
let toastT = null;
export function toast(msg, ico) {
  let el = $('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  el.innerHTML =
    (ico === 'tro'
      ? TROI
      : ico === 'vite'
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 13V9M9 2h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
        : FLAME) +
    '<span>' +
    esc(msg) +
    '</span>';
  el.dataset.i = ico || '';
  el.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove('on'), 3200);
}
export function streakChip() {
  const b = $('strk');
  if (!b) return;
  reposer();
  const s = streak(),
    ok = dayOk(today());
  b.innerHTML = FLAME + `<b>${s}</b>`;
  b.classList.toggle('ok', ok);
  b.classList.toggle('zero', !s);
  const lb = s
    ? `Série de ${s} jour${s > 1 ? 's' : ''}${ok ? '' : ', à prolonger aujourd’hui'}`
    : 'Pas encore de série, révisez aujourd’hui pour la commencer';
  b.title = lb;
  b.setAttribute('aria-label', lb);
}
/* cartes qu'il reste à réviser pour gagner le paquet du jour ; reste = cartes encore prévues (0 si aucune),
   car finir la révision du jour valide aussi la journée */
export const resteJour = reste => Math.min(Math.max(1, OBJ - dayN(today())), reste || OBJ);
/* niveau du paquet du jour, entre 0 et 1 */
export const niveauJour = reste => {
  const n = dayN(today());
  return dayOk(today()) ? 1 : n / (n + resteJour(reste));
};
const jrs = n => `${n} jour${n > 1 ? 's' : ''}`;
const COCHE =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l5 5 9-11"/></svg>',
  PAUSE =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" aria-hidden="true"><path d="M9 7v10M15 7v10"/></svg>';
/* la frise : trois jours passés, aujourd'hui avec son paquet qui se remplit, et les paquets des trois jours suivants
   (deux et deux sur téléphone). reste : cartes encore prévues aujourd'hui */
export function streakHTML(reste) {
  reposer();
  const t = today(),
    s = streak(),
    ok = dayOk(t),
    bs = best(),
    /* longueur de la série dans k jours, si l'élève continue */
    dans = k => s + (ok ? 0 : 1) + k,
    dore = n => PAL.includes(n) && !A.pal[n],
    bonus = n => n % BONUS === 0;
  let h = '';
  for (let k = -3; k <= 3; k++) {
    const dt = new Date();
    dt.setDate(dt.getDate() + k);
    const valide = k <= 0 && dayOk(t + k),
      rp = k < 0 && jourRepos(t + k),
      n = dans(k),
      nom =
        k === 0
          ? 'Auj.'
          : k === 1
            ? 'Demain'
            : k === -1
              ? 'Hier'
              : dt.toLocaleDateString('fr-FR', { weekday: 'short' }),
      lot = dore(n) ? 'o' : bonus(n) ? 's' : 'j',
      dit =
        k > 0
          ? { o: 'paquet doré à gagner', s: 'paquet bonus à gagner', j: 'paquet du jour à gagner' }[
              lot
            ]
          : valide
            ? 'validé'
            : rp
              ? 'jour de repos'
              : k
                ? 'pas de révision'
                : 'à valider',
      vue = valide
        ? `<i class="ok">${COCHE}</i>`
        : rp
          ? `<i class="pse">${PAUSE}</i>`
          : k < 0
            ? '<i></i>'
            : k
              ? packH({ k: lot })
              : rempliH(niveauJour(reste));
    h += `<li class="${k ? (k > 0 ? 'av' + (lot === 'j' ? ' nor' : '') : 'pa') : 'auj'}${Math.abs(k) === 3 ? ' loin' : ''}" title="${dt.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}, ${dit}">${vue}<span>${nom[0].toUpperCase() + nom.slice(1)}</span><span class="vh">, ${dit}</span></li>`;
  }
  /* prochain paquet en plus de celui du jour : bonus tous les BONUS jours, doré aux paliers pas encore gagnés */
  let k = ok ? 1 : 0;
  while (!dore(dans(k)) && !bonus(dans(k))) k++;
  const n = dans(k),
    quoi = [dore(n) && 'un paquet doré', bonus(n) && 'un paquet bonus']
      .filter(Boolean)
      .join(' et '),
    quand = k > 1 ? `Dans ${k} jours` : k ? 'Demain' : 'Aujourd’hui',
    pal = PAL.find(p => p > n && !A.pal[p]),
    r = S.srs.repos,
    phrases = [
      jourRepos(t - 1) && !ok ? 'Un jour de repos a protégé votre série.' : '',
      `${quand}, ${quoi} en plus pour vos ${n} jours d’affilée.`,
      !dore(n) && pal ? `Prochain paquet doré à ${pal} jours.` : '',
      r ? `${r > 1 ? `${r} jours` : 'Un jour'} de repos en réserve.` : '',
      bs > s ? `Record, ${jrs(bs)}.` : '',
    ].filter(Boolean);
  return `<section class="serie pan" aria-label="Série de jours">${
    s
      ? `<p class="sern"><b>${s}</b> jour${s > 1 ? 's' : ''} d’affilée</p>`
      : '<p class="sern">Commencez une nouvelle série</p>'
  }<ol class="frise">${h}</ol><p class="strs">${phrases.join(' ')}</p></section>`;
}
