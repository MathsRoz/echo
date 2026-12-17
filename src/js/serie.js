/* Série de jours consécutifs, objectif du jour, paliers et messages (toast). */
import { BONUS, gagnerPaquet } from './album/collection.js';
import { TROI, albBadge } from './album/rendu.js';
import { S } from './etat.js';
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
export function streakHTML() {
  const t = today(),
    s = streak(),
    ok = dayOk(t),
    n = Math.min(dayN(t), OBJ),
    bs = best(),
    ini = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
  let w = '';
  for (let k = 6; k >= 0; k--) {
    const dt = new Date();
    dt.setDate(dt.getDate() - k);
    const d = t - k;
    w += `<span class="wd${dayOk(d) ? ' on' : ''}${k === 0 ? ' auj' : ''}" title="${dt.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}${dayOk(d) ? ', validé' : ''}"><i>${dayOk(d) ? FLAME : ''}</i><small>${ini[dt.getDay()]}</small></span>`;
  }
  const msg = ok
    ? 'Objectif du jour atteint'
    : s
      ? 'Révisez aujourd’hui pour garder votre série'
      : 'Révisez aujourd’hui pour commencer une série';
  /* prochain paquet bonus : au prochain multiple de BONUS jours d'affilée */
  const nb = (Math.floor(s / BONUS) + 1) * BONUS,
    dj = nb - s - (ok ? 0 : 1),
    bonus = dj
      ? `Prochain paquet bonus dans ${dj} jour${dj > 1 ? 's' : ''}, à ${nb} jours d’affilée.`
      : `Validez aujourd’hui pour gagner un paquet bonus, ${nb} jours d’affilée.`;
  return `<section class="strb${ok ? ' ok' : ''}" aria-label="Série de jours"><div class="strh">${FLAME}<div><p class="strn"><b>${s}</b> jour${s > 1 ? 's' : ''} d’affilée</p><p class="strs">${msg}${bs ? `, record ${bs} jour${bs > 1 ? 's' : ''}` : ''}.</p></div></div>
  <div class="week">${w}</div>
  ${ok ? '' : `<div class="obj"><span>Objectif du jour</span><span class="pb"><i style="width:${(100 * n) / OBJ}%"></i></span><b>${n} / ${OBJ}</b></div>`}
  <div class="pals" aria-label="Paliers">${PAL.slice(0, 7)
    .map(
      p =>
        `<span class="pal${bs >= p ? ' on' : ''}" title="${bs >= p ? 'Palier atteint' : 'Palier à atteindre'}, ${p} jours">${p}</span>`,
    )
    .join('')}</div>
  <p class="strs bonus">${bonus}</p>
  </section>`;
}
