/* Dessins animés des cartes légendaires : grande carte et ouverture des paquets.
   Chaque légendaire a un champ `v` dans donnees/album.js, le nom de son animation ici.
   Une animation donne `fixe` (facultatif, dessiné une fois) et `f(t)`, le dessin à t secondes, dans un carré 100 × 100. */
import { AL } from './collection.js';
import { calme } from '../util.js';

const OR = '#ffdf85',
  TAU = 2 * Math.PI,
  T =
    'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"',
  TO = `fill="none" stroke="${OR}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`,
  F = 'font-family="KaTeX_Main,Times,serif" fill="currentColor"',
  n = x => x.toFixed(2),
  /* 0 avant a, 1 après a + d, en douceur entre les deux */
  va = (t, a, d) => {
    const u = Math.max(0, Math.min(1, (t - a) / d));
    return u * u * (3 - 2 * u);
  },
  mix = (a, b, u) => a + (b - a) * u,
  /* une boucle de D secondes s'efface à la fin et revient au début */
  fondu = (t, D, h) =>
    `<g opacity="${n(Math.min(va(t, 0, 0.4), 1 - va(t, D - 0.5, 0.5)))}">${h}</g>`,
  rond = (x, y, r, a = T) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" ${a}/>`,
  point = (x, y, r = 3, c = OR) => rond(x, y, r, `fill="${c}"`),
  trait = (d, a = T) => `<path d="${d}" ${a}/>`,
  texte = (x, y, s, h, a = '') =>
    `<text x="${n(x)}" y="${n(y)}" font-size="${s}" text-anchor="middle" ${F} ${a}>${h}</text>`,
  ligne = P => 'M' + P.map(p => n(p[0]) + ' ' + n(p[1])).join('L');

/* Ramanujan : les cinq partitions de 4 */
const PART = [[4], [3, 1], [2, 2], [2, 1, 1], [1, 1, 1, 1]],
  CASES = PART.map(p =>
    p.flatMap((k, j) =>
      Array.from({ length: k }, (_, i) => [50 + (i - p[0] / 2) * 12, 38 + (j - p.length / 2) * 12]),
    ),
  );

/* Anticythère : une grande roue de 14 dents entraîne deux roues de 8 dents */
const roue = (r, k, x, y) => {
    const P = [];
    for (let i = 0; i < k; i++)
      [
        [-0.29, r - 2],
        [-0.17, r + 2],
        [0.17, r + 2],
        [0.29, r - 2],
      ].forEach(([a, R]) => {
        const b = ((i + a) / k) * TAU;
        P.push([x + R * Math.cos(b), y + R * Math.sin(b)]);
      });
    return trait(ligne(P) + 'Z');
  },
  G = [38, 52],
  PETITES = [-0.55, 0.49].map(a => [G[0] + 41.7 * Math.cos(a), G[1] + 41.7 * Math.sin(a), a]);

/* Riemann : zêta(1/2 + it), calculée une seule fois (somme alternée accélérée, méthode de Borwein) */
let ZETA;
function zeta() {
  if (ZETA) return ZETA;
  const N = 40,
    d = [];
  let s = 0,
    q = 1 / N;
  for (let i = 0; i <= N; i++) {
    s += q;
    d.push(N * s);
    q *= (4 * (N + i) * (N - i)) / ((2 * i + 1) * (2 * i + 2));
  }
  ZETA = [];
  for (let t = 0; t <= 34; t += 0.1) {
    let a = 0,
      b = 0;
    for (let k = 0; k < N; k++) {
      const m = ((k % 2 ? -1 : 1) * (d[N] - d[k])) / d[N] / Math.sqrt(k + 1),
        w = -t * Math.log(k + 1);
      a += m * Math.cos(w);
      b += m * Math.sin(w);
    }
    /* division par 1 - 2^(1 - s) */
    const w = -t * Math.LN2,
      u = 1 - Math.SQRT2 * Math.cos(w),
      v = -Math.SQRT2 * Math.sin(w),
      D = u * u + v * v;
    ZETA.push([28 + (17 * (a * u + b * v)) / D, 54 - (17 * (b * u - a * v)) / D]);
  }
  return ZETA;
}
const ZEROS = [14.135, 21.022, 25.011, 30.425, 32.935];

/* Banach-Tarski : un secteur de disque */
const part = (x, y, r, a, b, o) =>
  trait(
    `M${n(x)} ${n(y)}L${n(x + r * Math.cos(a))} ${n(y + r * Math.sin(a))}A${r} ${r} 0 ${b - a > Math.PI + 0.001 ? 1 : 0} 1 ${n(x + r * Math.cos(b))} ${n(y + r * Math.sin(b))}Z`,
    T.replace('fill="none"', `fill="currentColor" fill-opacity="${o}"`),
  );

let PAYS;
const COUL = ['#7d95ff', '#5fd39a', '#ffb35c', '#ff6fa8'];

export const VIE = {
  euler: {
    fixe:
      rond(50, 50, 45, T + ' opacity=".35"') +
      trait('M14 56H86M44 88V18', T + ' opacity=".45"') +
      rond(44, 56, 24, T + ' opacity=".55"'),
    f(t) {
      const a = (t * 0.8) % TAU,
        c = Math.cos(a),
        s = Math.sin(a),
        L = a > Math.PI ? 1 : 0,
        x = 44 + 24 * c,
        y = 56 - 24 * s;
      return (
        trait(`M68 56A24 24 0 ${L} 0 ${n(x)} ${n(y)}`, TO) +
        trait(
          `M${n(x)} 56V${n(y)}H44`,
          'fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="2.5 3" opacity=".8"',
        ) +
        trait(`M44 56L${n(x)} ${n(y)}`) +
        trait(`M54 56A10 10 0 ${L} 0 ${n(44 + 10 * c)} ${n(56 - 10 * s)}`) +
        point(x, y, 3.8) +
        texte(
          44 + 35 * c,
          60 - 34 * s,
          11,
          'e<tspan font-size="8" dy="-5" font-style="italic">iθ</tspan>',
          'font-weight="700"',
        )
      );
    },
  },
  ramanujan: {
    f(t) {
      const D = 11.5,
        u = t % D,
        k = Math.min(4, Math.floor(u / 1.9)),
        p = k ? va(u, k * 1.9, 0.6) : 1,
        A = CASES[Math.max(0, k - 1)],
        B = CASES[k];
      let h = B.map(
        (b, i) =>
          `<rect x="${n(mix(A[i][0], b[0], p))}" y="${n(mix(A[i][1], b[1], p))}" width="12" height="12" ${T} style="fill:currentColor;fill-opacity:.28"/>`,
      ).join('');
      h += texte(50, 73, 11, PART[k].join(' + '), `opacity="${n(p)}"`);
      const fin = va(u, 9.4, 0.4);
      for (let i = 0; i < 5; i++)
        h += point(34 + 8 * i, 82, i <= k ? 2.5 : 1.6, i <= k ? OR : 'currentColor');
      h += texte(
        50,
        95,
        9.5,
        '<tspan font-style="italic">p</tspan>(4) = 5',
        `opacity="${n(fin)}" style="fill:${OR}"`,
      );
      return fondu(u, D, h);
    },
  },
  couleurs: {
    f(t) {
      PAYS ??= [...AL.DES.couleurs.matchAll(/<path d="([^"]+)" fill="(#\w+)"/g)].map(m => [
        m[1],
        m[2],
      ]);
      const teintes = [...new Set(PAYS.map(p => p[1]))],
        D = 7,
        u = t % D,
        tour = Math.floor(t / D);
      return PAYS.map(([d, c], i) => {
        const o = va(u, 0.4 + 0.6 * i, 0.5) * (1 - va(u, D - 0.6, 0.6));
        return `<path d="${d}" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="${COUL[(teintes.indexOf(c) + tour) % 4]}" fill-opacity="${n(o * 0.9)}"/>`;
      }).join('');
    },
  },
  pi: {
    fixe:
      trait('M8 73H94', T + ' opacity=".4"') +
      [0, 1, 2, 3]
        .map(
          i =>
            trait(`M${15 + 22 * i} 73v4`, T + ' opacity=".6"') +
            texte(15 + 22 * i - (i === 3 ? 2 : 0), 88, 9, i, 'opacity=".8"'),
        )
        .join(''),
    f(t) {
      const D = 7.5,
        u = t % D,
        a = va(u, 0.6, 4) * TAU,
        fin = va(u, 4.6, 0.4) * (1 - va(u, D - 0.6, 0.5)),
        x = 15 + 11 * a,
        px = x - 11 * Math.sin(a),
        py = 62 + 11 * Math.cos(a);
      return (
        texte(50, 38, n(46 + 5 * fin), 'π', fin > 0.5 ? `style="fill:${OR}"` : '') +
        fondu(
          u,
          D,
          trait(`M15 73H${n(x + 0.01)}`, TO) +
            rond(x, 62, 11) +
            trait(`M${n(x)} 62L${n(px)} ${n(py)}`) +
            point(px, py, 2.4) +
            trait('M84.1 73v5', TO + ` opacity="${n(fin)}"`),
        )
      );
    },
  },
  e: {
    fixe:
      trait('M6 78H94M58 90V8', T + ' opacity=".45"') +
      texte(24, 40, 46, 'e') +
      trait(
        ligne(
          Array.from({ length: 41 }, (_, i) => -2.5 + i * 0.094).map(x => [
            58 + 21 * x,
            78 - 21 * Math.exp(x),
          ]),
        ),
      ),
    f(t) {
      /* le point s'arrête en 0, où la pente vaut 1 */
      const D = 8,
        u = t % D,
        x = -2.2 + 2.2 * va(u, 0, 2.6) + 1.05 * va(u, 4.6, 1.2) - 3.25 * va(u, 6.2, 1.8),
        y = Math.exp(x),
        X = 58 + 21 * x,
        Y = 78 - 21 * y,
        l = 17 / Math.hypot(1, y),
        o = va(u, 2.5, 0.4) * (1 - va(u, 4.4, 0.3));
      return (
        trait(`M${n(X - l)} ${n(Y + l * y)}L${n(X + l)} ${n(Y - l * y)}`, TO) +
        point(X, Y, 3.4) +
        `<g opacity="${n(o)}">${trait('M58 57H79V36', `fill="none" stroke="${OR}" stroke-width="1.5" stroke-dasharray="2.5 2.5"`)}${trait('M58 57L79 36', TO)}${texte(69, 67, 9, '1')}${texte(85, 50, 9, '1')}</g>`
      );
    },
  },
  banach: {
    f(t) {
      const D = 7.5,
        u = t % D,
        e = va(u, 0.9, 0.7),
        v = va(u, 2, 1.7),
        serre = 1 - va(u, 3.5, 0.6);
      let h = '';
      for (let i = 0; i < 5; i++) {
        /* deux morceaux pour la première boule, trois pour la seconde */
        const g = i < 2,
          j = g ? i : i - 2,
          m = g ? 2 : 3,
          a = mix((i / 5) * TAU, (j / m) * TAU, v),
          b = mix(((i + 1) / 5) * TAU, ((j + 1) / m) * TAU, v),
          c = (a + b) / 2,
          w = 8 * e * serre;
        h += part(
          mix(50, g ? 25 : 75, v) + w * Math.cos(c),
          50 + w * Math.sin(c),
          20,
          a,
          b,
          0.12 + 0.1 * i,
        );
      }
      const o = va(u, 4, 0.4) * (1 - va(u, 5.4, 1));
      h += rond(25, 50, 20 + 3 * va(u, 4, 1.6), TO + ` opacity="${n(o)}"`);
      h += rond(75, 50, 20 + 3 * va(u, 4, 1.6), TO + ` opacity="${n(o)}"`);
      return fondu(u, D, h);
    },
  },
  riemann: {
    fixe:
      trait('M4 54H80M28 14V94', T + ' opacity=".35"') +
      trait('M91 14V94', T + ' opacity=".45"') +
      texte(15, 24, 12, 'ζ(s)'),
    f(t) {
      const Z = zeta(),
        D = 14,
        u = t % D,
        k = Math.min(Z.length - 1, Math.floor(va(u / 11.5, 0, 1) * (Z.length - 1))),
        h = k / 10,
        p = Z[k],
        i = Math.max(0, k - 70);
      let s =
        trait(ligne(Z.slice(0, k + 1)), T.replace('2.2', '1.3') + ' opacity=".35"') +
        trait(ligne(Z.slice(i, k + 1)), T) +
        trait(`M91 94V${n(94 - (h / 34) * 80)}`, T);
      ZEROS.forEach(z => {
        const d = h - z;
        if (d < 0) return;
        s += point(91, 94 - (z / 34) * 80, 2.8);
        if (d < 1.6) s += rond(28, 54, 3 + 7 * d, TO + ` opacity="${n(1 - d / 1.6)}"`);
      });
      return fondu(u, D, s + point(p[0], p[1], 3));
    },
  },
  antik: {
    f(t) {
      const w = t * 0.4,
        deg = a => n((a * 180) / Math.PI),
        tour = (a, x, y, h) => `<g transform="rotate(${deg(a)} ${n(x)} ${n(y)})">${h}</g>`;
      return (
        tour(
          w,
          G[0],
          G[1],
          roue(26.5, 14, ...G) + rond(...G, 7.5) + trait(`M${G[0]} ${G[1]}V33`, TO),
        ) +
        /* un creux de la petite roue fait toujours face à une dent de la grande */
        PETITES.map(([x, y, a]) =>
          tour(
            a + Math.PI + TAU / 16 - ((w - a) * 14) / 8,
            x,
            y,
            roue(15.2, 8, x, y) + rond(x, y, 3.6),
          ),
        ).join('')
      );
    },
  },
  vide: {
    f(t) {
      let h = '',
        choc = 0;
      for (let i = 0; i < 7; i++) {
        /* chaque point fonce vers l'ensemble, rebondit et repart */
        const a = (i / 7) * TAU + 0.35,
          u = (t / 3.4 + i * 0.43) % 1,
          d = u < 0.5 ? mix(54, 31, (u * 2) ** 1.6) : mix(31, 54, 1 - (1 - (u - 0.5) * 2) ** 1.6),
          b = a + (u < 0.5 ? 0 : (u - 0.5) * 0.9),
          x = 50 + d * Math.cos(b),
          y = 50 + d * Math.sin(b),
          c = u - 0.5;
        h += `<g opacity="${n(Math.min(1, (54 - d) / 9))}">${point(x, y, 2.7)}</g>`;
        if (c > 0 && c < 0.16) {
          choc = Math.max(choc, 1 - c / 0.16);
          h += trait(
            `M${n(50 + 25 * Math.cos(a - 0.35))} ${n(50 + 25 * Math.sin(a - 0.35))}A25 25 0 0 1 ${n(50 + 25 * Math.cos(a + 0.35))} ${n(50 + 25 * Math.sin(a + 0.35))}`,
            TO.replace('"3"', '"5"') + ` opacity="${n(1 - c / 0.16)}"`,
          );
        }
      }
      const g = T.replace('2.2', '4.4');
      return rond(50, 50, 25 - 0.7 * choc, g) + trait('M28 74L72 26', g) + h;
    },
  },
  indet: {
    fixe: texte(50, 44, 14, '(+∞) − (+∞)'),
    f(t) {
      /* selon les suites, tout peut arriver : aucune réponse ne tient */
      const R = ['0', '1', '+∞', '7', '−∞', '−3'],
        d = 1.5,
        i = Math.floor(t / d) % R.length,
        u = t % d,
        s = va(u, 0.55, 0.25),
        o = Math.min(va(u, 0, 0.2), 1 - va(u, d - 0.2, 0.2)),
        k = 1 + 0.12 * Math.sin(Math.PI * va(u, 0.5, 0.4));
      return (
        `<g transform="translate(50 17) scale(${n(k)})">${trait('M-7 -7L7 7M7 -7L-7 7', T.replace('2.2', '4'))}</g>` +
        `<g opacity="${n(o)}">${texte(50, 78, 25, '= ' + R[i])}</g>` +
        (s > 0.01
          ? trait(`M28 80L${n(28 + 46 * s)} ${n(80 - 20 * s)}`, TO + ` opacity="${n(o)}"`)
          : '')
      );
    },
  },
  mandel: {
    fixe: () => `<g opacity=".5">${AL.DES.mandel}</g>`,
    f(t) {
      /* c longe le bord : dedans la suite reste bornée, dehors elle s'échappe */
      const a = t * 0.33,
        r = 0.9 + 0.2 * Math.sin(t * 0.71),
        cx = r * (0.5 * Math.cos(a) - 0.25 * Math.cos(2 * a)),
        cy = r * (0.5 * Math.sin(a) - 0.25 * Math.sin(2 * a)),
        S = 88 / 2.8,
        P = [];
      let x = 0,
        y = 0;
      for (let i = 0; i < 60 && x * x + y * y < 9; i++) {
        P.push([6 + (x + 2.15) * S, 50 - y * S]);
        [x, y] = [x * x - y * y + cx, 2 * x * y + cy];
      }
      if (P.length < 60) P.push([6 + (x + 2.15) * S, 50 - y * S]);
      return (
        trait(ligne(P), TO.replace('"3"', '"1.1"') + ' opacity=".85"') +
        P.slice(1)
          .map(p => point(p[0], p[1], 1.3))
          .join('') +
        point(6 + (cx + 2.15) * S, 50 - cy * S, 3, '#fff')
      );
    },
  },
  poincare: {
    fixe:
      rond(50, 50, 34, T.replace('fill="none"', 'fill="currentColor" fill-opacity=".1"')) +
      trait('M16 50A34 9 0 0 0 84 50', T + ' opacity=".45"') +
      trait('M16 50A34 9 0 0 1 84 50', T + ' opacity=".2"'),
    f(t) {
      const D = 5.8,
        u = t % D,
        al = 1.25 * (1 - va(u, 0.5, 3.6)) + 0.001,
        A = [0.42, 0.5, Math.sqrt(1 - 0.42 ** 2 - 0.25)],
        m = Math.hypot(A[0], A[2]),
        U = [A[2] / m, 0, -A[0] / m],
        V = [A[1] * U[2], A[2] * U[0] - A[0] * U[2], -A[1] * U[0]],
        X = 50 + 34 * A[0],
        Y = 50 - 34 * A[1];
      let dv = '',
        dr = '',
        av = null;
      for (let i = 0; i <= 80; i++) {
        const p = (i / 80) * TAU,
          q = [0, 1, 2].map(
            j => Math.cos(al) * A[j] + Math.sin(al) * (Math.cos(p) * U[j] + Math.sin(p) * V[j]),
          ),
          v = q[2] >= 0,
          z = `${n(50 + 34 * q[0])} ${n(50 - 34 * q[1])}`;
        if (v) dv += (av === true ? 'L' : 'M') + z;
        else dr += (av === false ? 'L' : 'M') + z;
        av = v;
      }
      const o = va(u, 3.9, 0.25) * (1 - va(u, 4.3, 0.8));
      return fondu(
        u,
        D,
        (dr ? trait(dr, TO + ' opacity=".35"') : '') +
          trait(dv, TO) +
          point(X, Y, 1 + 1.8 * va(u, 3, 1)) +
          rond(X, Y, 3 + 13 * va(u, 3.9, 1.1), TO + ` opacity="${n(o * 0.8)}"`),
      );
    },
  },
  tiroirs: {
    fixe:
      `<rect x="20" y="24" width="60" height="70" rx="3" ${T.replace('fill="none"', 'fill="currentColor" fill-opacity=".08"')}/>` +
      trait('M20 47.3H80M20 70.7H80') +
      trait('M45 30H55M45 53.3H55M45 76.7H55', T + ' opacity=".5"'),
    f(t) {
      const D = 8.5,
        u = t % D,
        y = [38, 61.3, 84.7];
      let h = '';
      for (let i = 0; i < 3; i++) {
        const v = va(u, 0.4 + 0.9 * i, 0.8);
        h += point(50, mix(9, y[i], v), 4.2 * va(u, 0.1 + 0.9 * i, 0.3), 'currentColor');
      }
      /* le quatrième objet cherche une place, puis doit partager */
      const Y = mix(9, 38, va(u, 3.4, 0.6)) + 23.3 * va(u, 4.3, 0.5) + 23.4 * va(u, 5.1, 0.5),
        fin = va(u, 5.7, 0.4),
        X = 66 - 5 * fin;
      h += point(X, Y, 4.2 * va(u, 3.1, 0.3));
      if (fin > 0)
        h +=
          `<rect x="20" y="70.7" width="60" height="23.3" rx="3" ${TO} opacity="${n(fin)}"/>` +
          point(50, 84.7, 4.2 * fin);
      return fondu(u, D, h);
    },
  },
  cigales: {
    fixe:
      trait('M11 36H90M11 64H90', T + ' opacity=".4"') +
      texte(4.5, 39, 9, '13', 'font-weight="700"') +
      texte(4.5, 67, 9, '17', 'font-weight="700"'),
    f(t) {
      const D = 11,
        u = t % D,
        an = 221 * Math.max(0, Math.min(1, (u - 0.5) / 7.5)),
        X = a => 11 + (a / 221) * 79;
      let h = '';
      [
        [13, 36],
        [17, 64],
      ].forEach(([p, y]) => {
        for (let a = p; a <= an; a += p) {
          const k = Math.max(0, 1 - (an - a) / 9);
          h += trait(
            `M${n(X(a))} ${n(y - 4 - 4 * k)}V${n(y + 4 + 4 * k)}`,
            k > 0 ? TO.replace('"3"', '"2.2"') : T,
          );
        }
      });
      const fin = va(u, 8, 0.3);
      h += trait(
        `M${n(X(an))} 22V78`,
        T.replace('2.2', '1.4') + ' stroke-dasharray="3 3" opacity=".8"',
      );
      if (fin > 0)
        [36, 64].forEach(y => {
          h += point(90, y, 4 * fin);
          h += rond(90, y, 4 + 5 * va(u, 8, 1.2), TO + ` opacity="${n(1 - va(u, 8.2, 1.2))}"`);
        });
      h += texte(
        50,
        94,
        12,
        fin > 0.5 ? '221 ans' : `${Math.floor(an)} an${an >= 2 ? 's' : ''}`,
        fin > 0.5 ? `style="fill:${OR}"` : '',
      );
      return fondu(u, D, h);
    },
  },
};

/* Les solides et la courbe du dragon ont déjà leur animation sur la grande carte ; dans un paquet, elle passe par ici. */
const autre = c =>
  c.f.sol
    ? { f: t => AL.solSVG(c.f.sol, 0.6 + t / 2.6) }
    : c.f.crb && AL.ITER[c.f.crb]
      ? {
          f(t) {
            const I = AL.ITER[c.f.crb],
              u = t % 16,
              x = mix(I.a, I.b, Math.min(va(u, 0.4, 11), 1 - va(u, 14, 2)));
            return trait(AL.morph(c.f.crb, x), T.replace('2.2', n(Math.max(1, 3.2 - 0.22 * x))));
          },
        }
      : null;

/* Anime l'illustration de la carte c dans `face`, tant que la face est affichée et que `actif()` est vrai. */
export function animer(face, c, actif = () => true) {
  const v = c.r === 3 && face && !calme() && (VIE[c.v] || autre(c));
  if (!v) return;
  const zone = face.querySelector('.tcf');
  zone.innerHTML = '<svg class="tfg" viewBox="0 0 100 100" aria-hidden="true"><g></g><g></g></svg>';
  const [fond, vif] = zone.querySelectorAll('g');
  fond.innerHTML = (typeof v.fixe === 'function' ? v.fixe() : v.fixe) || '';
  let t = 0,
    av = performance.now();
  const pas = now => {
    if (!vif.isConnected) return;
    if (actif()) {
      t += Math.max(0, Math.min(0.1, (now - av) / 1000));
      vif.innerHTML = v.f(t);
    }
    av = now;
    requestAnimationFrame(pas);
  };
  pas(av);
}
