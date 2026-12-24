/* Jeux de cartes des chapitres : domaine, nom court et illustration (viewBox 0 0 100 100).
   Rien ici ne dépend de l'ordre des chapitres, qui change d'un professeur à l'autre.
   Classes des dessins : f = trait fin (axes, pointillés), s = forme pleine, g = trait épais. */

/* domaines, dans l'ordre d'affichage ; `n` vaut pour tous les niveaux sauf précision */
export const DOMAINES = [
  { k: 'a', n: 'Analyse', '2d': 'Fonctions' },
  { k: 'n', n: 'Nombres et calcul', '1s': 'Algèbre' },
  { k: 'g', n: 'Géométrie' },
  { k: 'p', n: 'Probabilités', '2d': 'Statistiques et probabilités' },
  { k: 's', n: 'Algorithmique' },
];

/* ---------- outils de dessin ---------- */
const r1 = v => +v.toFixed(1),
  courbe = (f, a = 14, b = 90) => {
    let d = '';
    for (let i = 0; i <= 40; i++) {
      const x = a + ((b - a) * i) / 40;
      d += `${i ? 'L' : 'M'}${r1(x)} ${r1(f(x))}`;
    }
    return d;
  },
  tr = (d, c = '') => `<path${c ? ` class="${c}"` : ''} d="${d}"/>`,
  pt = (x, y, r = 4) => `<circle class="s" cx="${r1(x)}" cy="${r1(y)}" r="${r}"/>`,
  tirets = d => `<path class="f" stroke-dasharray="4 4" d="${d}"/>`,
  suite = (f, n = 7) => Array.from({ length: n }, (_, i) => pt(24 + i * 10, f(i), 3.6)).join(''),
  barres = (h, x0 = 20, l = 10, e = 3) =>
    h
      .map(
        (v, i) =>
          `<rect class="s" x="${x0 + i * (l + e)}" y="${82 - v}" width="${l}" height="${v}" rx="1.5"/>`,
      )
      .join('');
const axes = tr('M12 82H90M18 90V12', 'f'),
  croix = tr('M10 50H90M50 10V90', 'f'),
  sol = tr('M12 82H90', 'f'),
  cube =
    tr('M22 42H62V82H22ZM22 42L40 24H80L62 42M80 24V64L62 82') +
    tirets('M40 24V64H80M40 64L22 82'),
  plan = '<path class="s" fill-opacity=".35" d="M10 66L38 46H92L64 66Z"/>',
  cloche = x => 82 - 60 * Math.exp(-(((x - 50) / 13) ** 2)),
  vague = x => 44 - 14 * Math.sin((x - 20) / 10),
  cercle = '<circle cx="50" cy="50" r="34"/>',
  angle =
    cercle + croix + tr('M50 50L74 26', 'g') + tirets('M74 26V50') + pt(74, 26),
  tangente =
    axes + tr(courbe(x => 78 - 0.012 * (x - 14) ** 2, 16, 84)) + tirets('M36 82L84 32') + pt(57, 56);

/* ---------- [domaine, nom court, illustration, titre complet s'il diffère de celui du cours] ---------- */
export const JEUX = {
  /* Seconde */
  '2d-c1': ['n', 'Intervalles', tr('M8 50H92', 'f') + tr('M28 50H70', 'g') + tr('M34 34H28V66H34M76 34H70V66H76')],
  '2d-c2': ['a', 'Fonctions affines', axes + tr('M18 74L84 20') + tirets('M40 56H62V38') + pt(40, 56) + pt(62, 38)],
  '2d-c3': ['g', 'Vecteurs', tr('M18 74L50 24M50 24l-9 5M50 24l-1 10M50 24L84 60M84 60l-10-2M84 60l-2-10') + tr('M18 74L84 60M84 60l-10-3M84 60l-8 7', 'g')],
  '2d-c4': ['n', 'Calcul littéral', '<rect class="s" fill-opacity=".45" x="20" y="20" width="38" height="38"/><rect class="s" fill-opacity=".45" x="58" y="58" width="22" height="22"/>' + tr('M20 20H80V80H20ZM58 20V80M20 58H80')],
  '2d-c5': ['g', 'Repérage', croix + tr('M24 70L78 26') + pt(24, 70) + pt(78, 26) + pt(51, 48, 5)],
  '2d-c6': ['p', 'Information chiffrée', '<path class="s" d="M54 46V14A32 32 0 0 1 86 46Z"/>' + tr('M46 22A32 32 0 1 0 78 54H46Z')],
  '2d-c7': ['a', 'Équations et inéquations', axes + tr(courbe(x => 30 + 0.032 * (x - 53) ** 2, 18, 88)) + tirets('M18 52H90') + pt(26.8, 52) + pt(79.2, 52)],
  '2d-c8': ['p', 'Probabilités', '<rect x="22" y="22" width="56" height="56" rx="11"/>' + pt(36, 36, 5) + pt(64, 36, 5) + pt(50, 50, 5) + pt(36, 64, 5) + pt(64, 64, 5)],
  '2d-c9': ['a', 'Variations', axes + tr(courbe(x => 52 - 26 * Math.sin((x - 18) / 11.5), 18, 88)) + tirets('M36 82V26') + pt(36, 26) + pt(72.3, 78)],
  '2d-c10': ['a', 'Carré et racine carrée', tr('M10 80H90M42 90V12', 'f') + tr(courbe(x => 80 - 0.08 * (x - 42) ** 2, 14, 70)) + tr(courbe(x => 80 - 7 * Math.sqrt(x - 42), 42, 90), 'g')],
  '2d-c11': ['g', 'Droites et systèmes', croix + tr('M16 80L86 28M20 22L82 78') + pt(51.6, 53.6, 5)],
  '2d-c12': ['p', 'Statistiques', sol + tr('M14 46H30M72 46H88M14 36V56M88 36V56') + '<rect class="s" fill-opacity=".4" x="30" y="28" width="42" height="36"/><rect x="30" y="28" width="42" height="36"/>' + tr('M48 28V64', 'g')],
  '2d-a1': ['s', 'Conditions', tr('M50 14L74 36L50 58L26 36ZM26 36H14V80M74 36H86V80') + tr('M8 73l6 8 6-8M80 73l6 8 6-8')],
  '2d-a2': ['s', 'Boucle Pour', tr('M78 50A28 28 0 1 1 66 27M66 27l-11-3M66 27l-3 11') + pt(38, 50) + pt(50, 50) + pt(62, 50)],
  '2d-a3': ['s', 'Boucle Tant que', tr('M44 16L66 36L44 56L22 36ZM44 56V82H86V36H66M66 36l9-7M66 36l9 7')],
  '2d-a4': ['s', 'Fonctions Python', '<rect class="s" fill-opacity=".35" x="32" y="28" width="36" height="44" rx="6"/><rect x="32" y="28" width="36" height="44" rx="6"/>' + tr('M8 50H30M30 50l-8-7M30 50l-8 7M70 50H92M92 50l-8-7M92 50l-8 7')],
  /* Première */
  '1s-c1': ['n', 'Second degré', tr('M10 58H90M22 90V12', 'f') + tr(courbe(x => 20 + 0.075 * (x - 54) ** 2, 24, 84)) + pt(31.5, 58) + pt(76.5, 58) + pt(54, 20)],
  '1s-c2': ['a', 'Nombre dérivé', tangente, 'Dérivation, nombre dérivé et fonctions usuelles'],
  '1s-c3': ['n', 'Suites', axes + suite(i => [66, 40, 58, 30, 48, 24, 36][i])],
  '1s-c4': ['p', 'Probabilités conditionnelles', tr('M14 50L46 28L84 16M46 28L84 40M14 50L46 72L84 60M46 72L84 84') + pt(14, 50) + pt(46, 28) + pt(46, 72) + pt(84, 16) + pt(84, 40) + pt(84, 60) + pt(84, 84)],
  '1s-c5': ['a', 'Dérivée et variations', axes + tr(courbe(x => 78 - 52 * Math.sin((x - 18) / 22.3), 18, 88)) + tirets('M34 26H72M53 26V82') + pt(53, 26, 5), 'Dérivation, variations et extremums'],
  '1s-c6': ['a', 'Trigonométrie', angle],
  '1s-c7': ['a', 'Produit et quotient', '<rect class="s" fill-opacity=".4" x="18" y="34" width="46" height="46"/>' + tr('M18 34H64V80H18Z') + tirets('M18 20H80V80H64M64 20V34H80'), 'Dérivation, produit et quotient'],
  '1s-c8': ['n', 'Suites arithmétiques', axes + tirets('M24 74L84 20') + suite(i => 74 - 9 * i)],
  '1s-c9': ['a', 'Fonctions composées', '<rect class="s" fill-opacity=".4" x="24" y="37" width="20" height="26" rx="4"/><rect class="s" fill-opacity=".4" x="58" y="37" width="20" height="26" rx="4"/><rect x="24" y="37" width="20" height="26" rx="4"/><rect x="58" y="37" width="20" height="26" rx="4"/>' + tr('M8 50H22M22 50l-6-5M22 50l-6 5M44 50H56M56 50l-6-5M56 50l-6 5M78 50H94M94 50l-6-5M94 50l-6 5') + tirets('M17 24H85V76H17Z'), 'Dérivation, fonctions composées'],
  '1s-c10': ['n', 'Suites géométriques', axes + suite(i => 78 - 3.2 * 1.62 ** i)],
  '1s-c11': ['a', 'Exponentielle', tr('M10 82H90M40 90V12', 'f') + tr(courbe(x => 82 - 16 * Math.exp((x - 40) / 27), 10, 80)) + pt(40, 66)],
  '1s-c12': ['g', 'Produit scalaire', tr('M18 74H88M88 74l-9-6M88 74l-9 6') + tr('M18 74L64 24M64 24l-11 4M64 24l-2 11') + tirets('M64 24V74') + tr('M18 74H64', 'g') + tr('M57 74V67H64', 'f')],
  '1s-c13': ['p', 'Variables aléatoires', sol + barres([18, 44, 56, 30, 12])],
  '1s-c14': ['g', 'Droites et cercles', '<circle cx="46" cy="50" r="28"/>' + pt(46, 50) + tr('M10 88L92 26') + tirets('M46 50L56.5 60')],
  /* Terminale */
  't-c1': ['a', 'Récurrence', sol + [38, 24, 10, 0, 0].map((a, i) => `<rect${i < 2 ? ' class="s"' : ''} x="${20 + i * 14}" y="34" width="7" height="46" rx="2" transform="rotate(${a} ${27 + i * 14} 80)"/>`).join('')],
  't-c2': ['a', 'Limites de suites', axes + tirets('M18 30H90') + suite(i => 30 + 46 * 0.6 ** i * (i % 2 ? -0.5 : 1))],
  't-c3': ['a', 'Dérivation', tangente],
  't-c4': ['a', 'Limites de fonctions', croix + tr(courbe(x => 50 - 380 / (x - 50), 12, 41)) + tr(courbe(x => 50 - 380 / (x - 50), 60, 90))],
  't-c5': ['p', 'Variables aléatoires', sol + barres([14, 34, 56, 40, 18])],
  't-c6': ['a', 'Continuité', axes + tr(courbe(x => 78 - 54 / (1 + Math.exp(-(x - 50) / 9)), 18, 88)) + tirets('M18 46H90') + pt(53.4, 46)],
  't-c7': ['a', 'Logarithme', tr('M12 58H90M18 90V12', 'f') + tr(courbe(x => 58 - 24 * Math.log((x - 18) / 16), 23, 90)) + pt(34, 58)],
  't-c8': ['g', 'Vecteurs de l’espace', cube + tr('M22 82L80 24M80 24l-13 3M80 24l-3 13', 'g')],
  't-c9': ['g', 'Orthogonalité', plan + tr('M51 56V14M51 14l-7 10M51 14l7 10', 'g') + tr('M51 47h9l-3 6')],
  't-c10': ['g', 'Droites et plans', plan + tr('M51 56L80 20') + tirets('M26 86L51 56') + pt(51, 56)],
  't-c11': ['a', 'Cosinus et sinus', angle],
  't-c12': ['a', 'Primitives', [0, 1, 2, 3].map(i => tr(courbe(x => 84 - i * 15 - 0.006 * (x - 10) ** 2, 12, 90), i === 1 ? 'g' : '')).join('')],
  't-c13': ['p', 'Dénombrement', [0, 1, 2, 3, 4].map(r => Array.from({ length: r + 1 }, (_, k) => pt(50 + (k - r / 2) * 16, 20 + r * 15, k && k < r ? 6 : 4)).join('')).join('')],
  't-c14': ['p', 'Sommes de variables', sol + barres([10, 22, 34, 22, 10], 14, 6, 2) + barres([12, 30, 50, 30, 12], 52, 6, 2)],
  't-c15': ['p', 'Concentration', sol + tirets('M36 82V30M64 82V30') + `<path class="s" fill-opacity=".35" d="${courbe(cloche, 36, 64)}V82H36Z"/>` + tr(courbe(cloche, 12, 90))],
  't-c16': ['a', 'Intégrales', axes + `<path class="s" fill-opacity=".4" d="${courbe(vague, 30, 76)}V82H30Z"/>` + tr(courbe(vague, 18, 88))],
};
