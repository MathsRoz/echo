/* Série de jours consécutifs, objectif du jour, paliers et messages (toast). */
import { A, BONUS, gagnerPaquet } from './album/collection.js';
import { TROI, albBadge } from './album/rendu.js';
import { S } from './etat.js';
import { ondeSemaine } from './onde.js';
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
export const streak = () => {
  let d = today();
  if (!dayOk(d)) d--;
  let s = 0;
  while (dayOk(d)) {
    s++;
    d--;
  }
  return s;
};
const best = () => Math.max(S.srs.best || 0, streak());
export function logDay(fin) {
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
    if (S.ses) S.ses.won = { s, pal: PAL.includes(s), pk };
    const n = pk.length;
    /* à la dernière carte, l'écran de fin de séance l'annonce déjà */
    if (!S.ses || S.ses.q.length)
      toast(
        `Objectif du jour atteint. Série de ${s} jour${s > 1 ? 's' : ''}.${n ? ` ${n > 1 ? `${['', '', 'Deux', 'Trois'][n] || n} paquets vous attendent` : 'Un paquet vous attend'} dans l’album.` : ''}`,
      );
    albBadge();
  }
  for (const k in jj) if (+k < t - 400) delete jj[k];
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
export function streakHTML() {
  const t = today(),
    s = streak(),
    ok = dayOk(t),
    bs = best(),
    jours = [];
  let lb = '';
  for (let k = 6; k >= 0; k--) {
    const dt = new Date(),
      d = t - k,
      on = dayOk(d);
    dt.setDate(dt.getDate() - k);
    let run = on || !k ? 1 : 0;
    while (run && run < 14 && dayOk(d - run)) run++;
    jours.push({ ok: on, auj: !k, run });
    lb += `<span${k ? '' : ' class="auj"'} title="${dt.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}${on ? ', validé' : ''}">${k ? 'DLMMJVS'[dt.getDay()] : 'Auj.'}</span>`;
  }
  /* prochain paquet bonus, au prochain multiple de BONUS, et prochain palier avec son paquet doré */
  const nb = (Math.floor(s / BONUS) + 1) * BONUS,
    np = PAL.find(p => p > s && !A.pal[p]),
    quand = n => (n - s - (ok ? 0 : 1) ? `à ${n} jours` : 'dès aujourd’hui'),
    lots = [[nb, 'paquet bonus'], ...(np ? [[np, 'paquet doré']] : [])].sort((a, b) => a[0] - b[0]),
    suite = lots.map(([n, nom]) => `${nom} ${quand(n)}`).join(', ') + '.';
  return `<section class="serie" aria-label="Série de jours">${
    s
      ? `<p class="sern"><b>${s}</b> jour${s > 1 ? 's' : ''} d’affilée</p>`
      : '<p class="sern">Votre première onde</p>'
  }${ondeSemaine(jours)}<div class="ondj">${lb}</div><p class="strs">${ok ? '' : s ? 'Il manque l’onde d’aujourd’hui. ' : 'Chaque jour de révision ajoute une onde, de plus en plus haute. '}${suite[0].toUpperCase() + suite.slice(1)}${bs > s ? ` Record, ${jrs(bs)}.` : ''}</p></section>`;
}
