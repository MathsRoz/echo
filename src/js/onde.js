/* Images de l'accueil et de la séance : le paquet du jour qui se remplit, et les ondes de la série. */
import { packH } from './album/paquet.js';
import { calme } from './util.js';

/* ===== Paquet qui se remplit =====
   Le même paquet deux fois, gris dessous et en couleurs dessus, coupé au niveau atteint (0 à 1). */
const vide = n => `${((1 - n) * 100).toFixed(1)}%`,
  coupe = n => `inset(${vide(n)} -15% -15% -15%)`;
export const rempliH = (n, cls = '') =>
  `<span class="rem ${cls}${n > 0 && n < 1 ? ' ligne' : ''}" aria-hidden="true"><span class="remg">${packH({ k: 'j' }, cls)}</span><span class="remp" style="clip-path:${coupe(n)}">${packH({ k: 'j' }, cls)}</span><i style="top:${vide(n)}"></i></span>`;
/* fait monter le niveau de a à b, puis un petit rebond */
export function monter(el, a, b) {
  if (!el || a === b || calme()) return;
  const o = { duration: 520, delay: 260, easing: 'cubic-bezier(.3,.9,.3,1)', fill: 'backwards' };
  el.querySelector('.remp').animate([{ clipPath: coupe(a) }, { clipPath: coupe(b) }], o);
  el.querySelector('i').animate([{ top: vide(a) }, { top: vide(b) }], o);
  el.animate(
    [
      { transform: 'scale(1)' },
      { transform: `scale(${b >= 1 ? 1.3 : 1.1})`, offset: 0.4 },
      { transform: 'scale(1)' },
    ],
    { duration: b >= 1 ? 620 : 340, delay: 260, easing: 'ease-out' },
  );
}

/* ===== Ondes ===== */
/* n oscillations entre les abscisses x0 et x0 + l, d'amplitude a, qui naissent et s'éteignent en douceur */
const onde = (x0, l, y, a, n, e = 1) => {
  let d = '';
  const N = n * 16;
  for (let i = 0; i <= N; i++) {
    const t = i / N,
      v = y - a * Math.sin(Math.PI * t) ** e * Math.sin(2 * Math.PI * n * t);
    d += `${i ? 'L' : 'M'}${(x0 + l * t).toFixed(1)} ${v.toFixed(1)}`;
  }
  return d;
};
/* la semaine : une onde par jour, d'autant plus haute que la série est longue.
   jours : liste de { ok, auj, run }, run étant la longueur de la série ce jour-là */
export const ondeSemaine = jours =>
  `<svg class="ondes" viewBox="0 0 350 100" preserveAspectRatio="none" aria-hidden="true">${jours
    .map(({ ok, auj, run }, i) => {
      const a = 16 + (30 * Math.min(run, 14)) / 14;
      return `<path class="${ok ? 'on' : auj ? 'auj' : 'off'}" d="${ok || auj ? onde(i * 50, 50, 50, a, 4) : `M${i * 50} 50h50`}"/>`;
    })
    .join('')}</svg>`;
/* fin de séance : une grande onde et ses échos */
export const ondeFin = () =>
  `<svg class="ondef" viewBox="0 0 390 190" preserveAspectRatio="none" aria-hidden="true">${[
    4, 3, 2, 1, 0,
  ]
    .map(
      i =>
        `<path style="--i:${i}" d="${onde(0, 390, 88 + i * 16, 82 - i * 13, 6, 1.5)}" opacity="${(1 - i * 0.19).toFixed(2)}"/>`,
    )
    .join('')}</svg>`;
