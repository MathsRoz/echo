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
   jours : liste de { ok, auj, rp, run }, run étant la longueur de la série ce jour-là, rp un jour de repos */
export const ondeSemaine = jours =>
  `<svg class="ondes" viewBox="0 0 350 100" preserveAspectRatio="none" aria-hidden="true">${jours
    .map(({ ok, auj, rp, run }, i) => {
      const a = rp ? 5 : 16 + (30 * Math.min(run, 14)) / 14;
      return `<path class="${ok ? 'on' : auj ? 'auj' : rp ? 'rp' : 'off'}" d="${ok || auj || rp ? onde(i * 50, 50, 50, a, 4) : `M${i * 50} 50h50`}"/>`;
    })
    .join('')}</svg>`;
/* ===== Fin de séance =====
   L'onde grandit un peu chaque jour : plus haute, plus serrée, avec plus d'échos (jusqu'à 100 jours). */
const { PI, sin, cos, exp, log, min, round } = Math;
const echos = (n, f) => Array.from({ length: n }, (_, k) => f(n - 1 - k)).join('');
function ondeJour(s) {
  const k = min(1, log(s) / log(100)),
    a = 20 + 66 * k,
    n = 2 + round(k * 6),
    e = 1 + round(k * 7);
  return echos(
    e,
    i =>
      `<path style="--i:${i}" d="${onde(0, 390, 92 + i * 9, a * (1 - i * 0.1), n, 1.5)}" opacity="${(1 - (i * 0.8) / e).toFixed(2)}"/>`,
  );
}
/* Les jours de palier, une courbe particulière se trace à la place de l'onde.
   f(t) donne un point centré en (0, 0), t va de 0 à m tours ; n est le nombre de points */
const polaire = r => t => [r(t) * cos(t), r(t) * sin(t)];
const COURBES = {
  3: {
    nom: 'une somme de deux sinusoïdes',
    f: t => [(195 * t) / PI - 195, 48 * sin(2 * t) + 26 * sin(6 * t)],
    n: 220,
    large: 1,
  },
  7: {
    nom: 'battements',
    f: t => [(195 * t) / PI - 195, 85 * sin(1.5 * t) * sin(18 * t)],
    n: 600,
    large: 1,
  },
  14: {
    nom: 'une courbe de Lissajous',
    f: t => [150 * sin(3 * t + PI / 4), 88 * sin(4 * t)],
    n: 300,
  },
  30: { nom: 'une rosace à huit pétales', f: polaire(t => 92 * cos(4 * t)), n: 400 },
  50: {
    nom: 'une étoile tracée par un cercle qui roule',
    f: t => [26 * sin(t) - 65 * sin((2 * t) / 3), 26 * cos(t) + 65 * cos((2 * t) / 3)],
    m: 3,
    n: 300,
  },
  100: { nom: 'une couronne', f: polaire(t => 62 + 30 * cos((12 * t) / 5)), m: 5, n: 900 },
  200: {
    nom: 'papillon',
    f: t => {
      const r = 27 * (exp(cos(t)) - 2 * cos(4 * t) - sin(t / 12) ** 5);
      return [r * sin(t), r * cos(t) - 14];
    },
    m: 12,
    n: 2400,
  },
  365: {
    nom: 'une étoile tracée par trois cercles',
    f: t => [
      50 * (cos(t) + cos(6 * t) / 2 + sin(14 * t) / 3),
      50 * (sin(t) + sin(6 * t) / 2 + cos(14 * t) / 3),
    ],
    n: 700,
  },
};
export const nomCourbe = s => COURBES[s]?.nom;
function trace({ f, m = 1, n, large }, i) {
  const k = 1 - i * 0.2;
  let d = '';
  for (let j = 0; j <= n; j++) {
    const t = (j * m * 2 * PI) / n,
      [x, y] = f(t),
      /* une onde garde toute la largeur, une courbe fermée rétrécit vers son centre */
      kx = large ? 1 : k;
    d += `${j ? 'L' : 'M'}${(195 + x * kx).toFixed(1)} ${(95 - y * k).toFixed(1)}`;
  }
  return `<path pathLength="1" style="--i:${i}" d="${d}" opacity="${(1 - i * 0.36).toFixed(2)}"/>`;
}
/* s : longueur de la série */
export const ondeFin = s => {
  const c = COURBES[s];
  return `<svg class="ondef${c ? ' palier' : ''}" viewBox="0 0 390 190" preserveAspectRatio="${c ? 'xMidYMid meet' : 'none'}" aria-hidden="true">${c ? echos(3, i => trace(c, i)) : ondeJour(s)}</svg>`;
};
