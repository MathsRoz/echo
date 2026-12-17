/* Allure — contenu mathématique.
   Une entrée par fonction. Ce fichier ne contient que des données : on peut
   ajouter ou corriger une propriété sans toucher à l'interface (index.html).

   Champs d'une fonction :
   id, name, lv (0 = 2de, 1 = 1re, 2 = Tle), params, formula(P), f(P), d(P),
   view {cx, cy, span, pi}, props, vf (vrai/faux), pts (placer un point), ex (exercices)

   Champs d'une propriété :
   id, lv, title, tex(P, L), txt(P), tab(P, L), il(P) (illustration),
   anim(P) (animation), demo (démonstration, lignes de texte ; $...$ = maths,
   une ligne qui commence par "=" est une ligne de calcul centrée)
*/
export default (() => {
const fT = v => String(Math.round(v * 100) / 100).replace('.', '{,}');
const cx = (c, v) => c === 1 ? v : c === -1 ? '-' + v : fT(c) + v;
const T = s => `\\text{${s}}`;
const inf = '+\\infty', minf = '-\\infty', R = '\\mathbb{R}', PI = Math.PI;
const lin = (a, b, v = 'x') => { const s = a === 0 ? '' : cx(a, v); if (b === 0) return s || '0'; return s ? s + (b > 0 ? '+' : '') + fT(b) : fT(b); };
const f3 = v => String(Math.round(v * 1000) / 1000).replace('.', '{,}');
const poly3 = (a, b, c) => (b = r9(b), c = r9(c), a = r9(a), a === 1 ? '' : a === -1 ? '-' : f3(a)) + 'x^2' + (b ? (b > 0 ? '+' : '-') + (Math.abs(b) === 1 ? '' : f3(Math.abs(b))) + 'x' : '') + (c ? (c > 0 ? '+' : '') + f3(c) : '');
const poly = (a, b, c) => cx(a, 'x^2') + (b ? (b > 0 ? '+' : '') + cx(b, 'x') : '') + (c ? (c > 0 ? '+' : '') + fT(c) : '');
const r9 = v => { const w = Math.round(v * 1e9) / 1e9; return w === 0 ? 0 : w; };
/* racines du second degré, dans l'ordre choisi (P.sw : x₁ est la plus grande) */
const rac = P => { const r = Math.sqrt(Math.max(0, -P.be / P.a)); return P.sw ? [P.al + r, P.al - r] : [P.al - r, P.al + r]; };
const sh = h => { h = r9(h); return h === 0 ? 'x' : h > 0 ? `(x-${fT(h)})` : `(x+${fT(-h)})`; };
const add = k => k === 0 ? '' : (k > 0 ? '+' : '') + fT(k);
const lim = (a, l) => `\\lim_{x\\to ${a}}f(x)=${l}`;

const FN = [

/* ================= SECONDE ================= */
{ id: 'affine', name: 'Affine', lv: 0,
  params: [{ k: 'a', sym: 'a', lab: 'Coefficient directeur a', min: -3, max: 3, step: 0.5, def: 1 },
           { k: 'b', sym: 'b', lab: "Ordonnée à l'origine b", min: -4, max: 4, step: 0.5, def: 1 }],
  formula: P => lin(P.a, P.b),
  f: P => x => P.a * x + P.b, d: P => () => P.a,
  view: { cx: 0, cy: 1, span: 9 },
  props: [
  { id: 'dom', lv: 0, title: 'Ensemble de définition', tex: () => 'D_f=' + R, txt: () => 'La courbe est une droite.', il: () => [{ t: 'whole' }] },
  { id: 'coef', lv: 0, title: 'Coefficient directeur', tex: P => ['a=' + fT(P.a), 'a=\\dfrac{f(x_2)-f(x_1)}{x_2-x_1}'],
    txt: () => "Quand x augmente de 1, f(x) varie de a : c'est la pente de la droite.", il: () => [{ t: 'step', x: 0 }],
    demo: ['$f(x_2)-f(x_1)=(ax_2+b)-(ax_1+b)=a(x_2-x_1)$, donc le quotient vaut $a$ pour tous $x_1\\neq x_2$.'] },
  { id: 'ord', lv: 0, title: "Ordonnée à l'origine", tex: P => 'f(0)=b=' + fT(P.b), txt: () => "La droite coupe l'axe des ordonnées au point (0 ; b).", il: P => [{ t: 'pt', p: [[0, P.b, '(0 ; b)']] }] },
  { id: 'var', lv: 0, title: 'Variations',
    tex: P => P.a > 0 ? T('croissante sur ') + R : P.a < 0 ? T('décroissante sur ') + R : T('constante sur ') + R,
    txt: () => 'Le sens de variation ne dépend que du signe de a.',
    tab: (P, L) => P.a === 0 ? null : { k: 'var', x: [minf, inf], v: P.a > 0 ? [[L > 1 ? minf : '', 'b'], [L > 1 ? inf : '', 't']] : [[L > 1 ? inf : '', 't'], [L > 1 ? minf : '', 'b']], a: [P.a > 0 ? 'u' : 'd'] },
    il: () => [{ t: 'br', a: -Infinity, b: Infinity }],
    demo: ['Si $x_1<x_2$ alors $f(x_2)-f(x_1)=a(x_2-x_1)$ est du signe de $a$.'] },
  { id: 'sig', lv: 0, title: 'Signe',
    tex: P => P.a === 0 ? T('f(x) a le signe de b') : ['f(x)=0 \\iff x=-\\dfrac{b}{a}=' + fT(-P.b / P.a), T(P.a > 0 ? 'négatif puis positif' : 'positif puis négatif')],
    tab: P => P.a === 0 ? null : { k: 'sign', x: [minf, fT(-P.b / P.a), inf], s: P.a > 0 ? ['-', '+'] : ['+', '-'], z: [1] },
    il: P => P.a === 0 ? [] : [{ t: 'sign', a: -Infinity, b: -P.b / P.a, s: P.a > 0 ? '-' : '+' }, { t: 'sign', a: -P.b / P.a, b: Infinity, s: P.a > 0 ? '+' : '-' }] },
  { id: 'der', lv: 1, title: 'Dérivée', tex: P => "f'(x)=a=" + fT(P.a), txt: () => 'La tangente en tout point est la droite elle-même.', il: () => [{ t: 'tan', x: 1 }], anim: () => [{ t: 'sec', x: 1 }] },
  { id: 'lim', lv: 2, title: 'Limites', tex: P => P.a > 0 ? [lim('-\\infty', minf), lim('+\\infty', inf)] : P.a < 0 ? [lim('-\\infty', inf), lim('+\\infty', minf)] : T('f est constante'),
    il: () => [{ t: 'br', a: -Infinity, b: -2, rev: 1 }, { t: 'br', a: 2, b: Infinity }], anim: () => [{ t: 'lim', from: 1, to: Infinity }, { t: 'lim', from: -1, to: -Infinity }] }
  ],
  vf: [
  { lv: 0, s: 'f(x)=-2x+3 ' + T('est croissante sur ') + R, ok: false, why: 'Le coefficient directeur −2 est négatif : f est décroissante.' },
  { lv: 0, s: T('La droite ') + 'y=3x-1' + T(' passe par ') + '(0\\,;-1)', ok: true, why: "f(0) = −1 : c'est l'ordonnée à l'origine." },
  { lv: 0, s: 'f(x)=4' + T(' est une fonction affine'), ok: true, why: 'Oui : a = 0 et b = 4, c’est une fonction constante.' },
  { lv: 0, s: 'f(x)=x^2+1' + T(' est une fonction affine'), ok: false, why: 'Le terme en x² l’en empêche : sa courbe n’est pas une droite.' }
  ],
  pts: [{ lv: 0, q: "Touchez le point où la droite y = x + 1 coupe l'axe des abscisses.", p: () => [-1, 0] },
        { lv: 0, q: "Touchez le point d'intersection avec l'axe des ordonnées.", p: () => [0, 1] }],
  ex: [{ lv: 0, q: 'Déterminer la fonction affine $f$ telle que $f(1)=3$ et $f(3)=7$.', a: '$a=\\dfrac{7-3}{3-1}=2$, puis $f(1)=2+b=3$ donc $b=1$ : $f(x)=2x+1$.' },
       { lv: 0, q: 'Étudier le signe de $f(x)=-3x+6$.', a: '$-3x+6=0\\iff x=2$. Comme $a=-3<0$ : $f(x)>0$ sur $]-\\infty\\,;2[$ et $f(x)<0$ sur $]2\\,;+\\infty[$.' }]
},

{ id: 'carre', name: 'Carré', lv: 0,
  params: [{ k: 'a', sym: 'a', lab: 'Coefficient a', min: -3, max: 3, step: 0.5, def: 1, nz: 1 }],
  formula: P => cx(P.a, 'x^2'),
  f: P => x => P.a * x * x, d: P => x => 2 * P.a * x,
  view: { cx: 0, cy: 1.5, span: 8 },
  props: [
  { id: 'dom', lv: 0, title: 'Ensemble de définition', tex: () => 'D_f=' + R, txt: () => 'La courbe est une parabole de sommet O.', il: () => [{ t: 'whole' }] },
  { id: 'var', lv: 0, title: 'Variations',
    tex: P => P.a > 0 ? [T('décroissante sur ') + ']-\\infty\\,;0]', T('croissante sur ') + '[0\\,;+\\infty['] : [T('croissante sur ') + ']-\\infty\\,;0]', T('décroissante sur ') + '[0\\,;+\\infty['],
    tab: (P, L) => ({ k: 'var', x: [minf, '0', inf], v: P.a > 0 ? [[L > 1 ? inf : '', 't'], ['0', 'b'], [L > 1 ? inf : '', 't']] : [[L > 1 ? minf : '', 'b'], ['0', 't'], [L > 1 ? minf : '', 'b']], a: P.a > 0 ? ['d', 'u'] : ['u', 'd'] }),
    il: () => [{ t: 'br', a: -Infinity, b: -0.2 }, { t: 'br', a: 0.2, b: Infinity }],
    demo: ['Pour la fonction carré ($a=1$). Soit $0\\leqslant u<v$ :', '=v^2-u^2=(v-u)(v+u)>0', 'car $v-u>0$ et $v+u>0$. Donc $u^2<v^2$ : la fonction est croissante sur $[0\\,;+\\infty[$. Sur $]-\\infty\\,;0]$, $v+u<0$ et le produit est négatif.'] },
  { id: 'sig', lv: 0, title: 'Signe',
    tex: P => [(P.a > 0 ? 'f(x)\\geqslant 0' : 'f(x)\\leqslant 0') + T(' pour tout ') + 'x\\in' + R, 'f(x)=0 \\iff x=0'],
    tab: P => ({ k: 'sign', x: [minf, '0', inf], s: P.a > 0 ? ['+', '+'] : ['-', '-'], z: [1] }),
    il: P => [{ t: 'sign', a: -Infinity, b: 0, s: P.a > 0 ? '+' : '-' }, { t: 'sign', a: 0, b: Infinity, s: P.a > 0 ? '+' : '-' }] },
  { id: 'par', lv: 0, title: 'Parité', tex: () => 'f(-x)=f(x)', txt: () => "f est paire : sa courbe est symétrique par rapport à l'axe des ordonnées.", il: () => [{ t: 'sym', x: 1.5 }],
    demo: ['Pour tout réel $x$ :', '=f(-x)=a(-x)^2=ax^2=f(x)'] },
  { id: 'ext', lv: 0, title: 'Extremum', tex: P => (P.a > 0 ? T('minimum ') : T('maximum ')) + 'f(0)=0' + T(' atteint en ') + 'x=0', il: () => [{ t: 'pt', p: [[0, 0, 'S(0 ; 0)']] }] },
  { id: 'cmp', lv: 0, title: 'Comparer x, x² et x³',
    tex: () => ['0\\leqslant x\\leqslant 1 \\implies x^3\\leqslant x^2\\leqslant x', 'x\\geqslant 1 \\implies x\\leqslant x^2\\leqslant x^3'],
    txt: () => 'En pointillés : y = x, y = x² et y = x³.',
    il: () => [{ t: 'cv', c: [{ f: x => x, l: 'y = x' }, { f: x => x * x, l: 'y = x²' }, { f: x => x ** 3, l: 'y = x³' }] }, { t: 'pt', p: [[0, 0, ''], [1, 1, '(1 ; 1)']] }],
    demo: ['Pour $x\\geqslant0$ : $x^2-x=x(x-1)$, du signe de $x-1$.', 'Donc $x^2\\leqslant x$ sur $[0\\,;1]$ et $x^2\\geqslant x$ sur $[1\\,;+\\infty[$.'] },
  { id: 'der', lv: 1, title: 'Dérivée', tex: P => "f'(x)=" + cx(2 * P.a, 'x'), txt: () => "Tangente au point d'abscisse 1.", il: () => [{ t: 'tan', x: 1 }], anim: () => [{ t: 'sec', x: 1 }],
    demo: ['Taux de variation entre $1$ et $1+h$ (avec $a=1$) :', '=\\dfrac{(1+h)^2-1^2}{h}=\\dfrac{2h+h^2}{h}=2+h', 'qui tend vers $2$ quand $h$ tend vers $0$ : $f\'(1)=2$.'] },
  { id: 'lim', lv: 2, title: 'Limites', tex: P => { const l = P.a > 0 ? inf : minf; return [lim('-\\infty', l), lim('+\\infty', l)]; },
    il: () => [{ t: 'br', a: -Infinity, b: -1.5, rev: 1 }, { t: 'br', a: 1.5, b: Infinity }], anim: () => [{ t: 'lim', from: 1, to: Infinity }, { t: 'lim', from: -1, to: -Infinity }] },
  { id: 'cvx', lv: 2, title: 'Convexité', tex: P => (P.a > 0 ? T('convexe sur ') : T('concave sur ')) + R,
    txt: P => P.a > 0 ? 'La courbe est au-dessus de chacune de ses tangentes.' : 'La courbe est en dessous de chacune de ses tangentes.', il: () => [{ t: 'tans', xs: [-2, -1, 0, 1, 2] }] }
  ],
  vf: [
  { lv: 0, s: 'x^2\\geqslant x' + T(' pour tout réel ') + 'x', ok: false, why: 'Faux sur ]0 ; 1[ : 0,5² = 0,25 < 0,5.' },
  { lv: 0, s: '-3<2 \\implies (-3)^2<2^2', ok: false, why: "La fonction carré n'est pas monotone sur ℝ : ici (−3)² = 9 > 2² = 4." },
  { lv: 0, s: 'x^2=9 \\iff x=3', ok: false, why: 'Il y a deux solutions : −3 et 3.' },
  { lv: 0, s: '(-x)^2=x^2', ok: true, why: 'La fonction carré est paire.' }
  ],
  pts: [{ lv: 0, q: 'Touchez le sommet de la parabole.', p: () => [0, 0] },
        { lv: 0, q: "Touchez le point de la courbe d'abscisse −2.", p: () => [-2, 4] }],
  ex: [{ lv: 0, q: 'Résoudre $x^2<4$.', a: '$x^2<4\\iff -2<x<2$ : $S=]-2\\,;2[$.' },
       { lv: 0, q: 'Comparer $1{,}1^2$ et $1{,}2^2$ sans calculer.', a: '$0\\leqslant1{,}1<1{,}2$ et la fonction carré est croissante sur $[0\\,;+\\infty[$, donc $1{,}1^2<1{,}2^2$.' }]
},

{ id: 'inverse', name: 'Inverse', lv: 0, params: [],
  formula: () => '\\dfrac{1}{x}',
  f: () => x => x === 0 ? NaN : 1 / x, d: () => x => -1 / (x * x),
  view: { cx: 0, cy: 0, span: 8 },
  props: [
  { id: 'dom', lv: 0, title: 'Ensemble de définition', tex: () => ['D_f=' + R + '^*=]-\\infty\\,;0[\\,\\cup\\,]0\\,;+\\infty['], txt: () => "0 n'a pas d'inverse. La courbe est une hyperbole, en deux morceaux.", il: () => [{ t: 'whole' }] },
  { id: 'var', lv: 0, title: 'Variations', tex: () => [T('décroissante sur ') + ']-\\infty\\,;0[', T('décroissante sur ') + ']0\\,;+\\infty['],
    txt: () => "Attention : f n'est pas décroissante sur ℝ* tout entier, car −1 < 1 et f(−1) < f(1).",
    tab: (P, L) => ({ k: 'var', x: [minf, '0', inf], v: [[L > 1 ? '0' : '', 't'], { l: [L > 1 ? minf : '', 'b'], r: [L > 1 ? inf : '', 't'] }, [L > 1 ? '0' : '', 'b']], a: ['d', 'd'], dbl: [1] }),
    il: () => [{ t: 'br', a: -Infinity, b: -0.25 }, { t: 'br', a: 0.25, b: Infinity }],
    demo: ['Soit $0<u<v$ :', '=\\dfrac1v-\\dfrac1u=\\dfrac{u-v}{uv}<0', 'car $u-v<0$ et $uv>0$. Donc $\\dfrac1v<\\dfrac1u$. Même raisonnement pour $u<v<0$ (on a encore $uv>0$).'] },
  { id: 'sig', lv: 0, title: 'Signe', tex: () => ['\\dfrac1x<0 \\iff x<0', '\\dfrac1x>0 \\iff x>0'],
    tab: () => ({ k: 'sign', x: [minf, '0', inf], s: ['-', '+'], z: [], dbl: [1] }),
    il: () => [{ t: 'sign', a: -Infinity, b: -0.001, s: '-' }, { t: 'sign', a: 0.001, b: Infinity, s: '+' }] },
  { id: 'par', lv: 0, title: 'Parité', tex: () => 'f(-x)=-f(x)', txt: () => "f est impaire : sa courbe est symétrique par rapport à l'origine.", il: () => [{ t: 'symO', x: 1.5 }] },
  { id: 'der', lv: 1, title: 'Dérivée', tex: () => "f'(x)=-\\dfrac{1}{x^2}", txt: () => "Tangente au point d'abscisse 1 : y = −x + 2.", il: () => [{ t: 'tan', x: 1 }], anim: () => [{ t: 'sec', x: 1 }] },
  { id: 'lim', lv: 2, title: 'Limites et asymptotes', tex: () => [lim('0^-', minf) + '\\qquad ' + lim('0^+', inf), lim('\\pm\\infty', '0')],
    txt: () => 'Asymptotes : l’axe des ordonnées (x = 0) et l’axe des abscisses (y = 0).',
    il: () => [{ t: 'br', a: 0.001, b: 0.35, rev: 1 }, { t: 'br', a: -0.35, b: -0.001 }, { t: 'as', x: 0 }, { t: 'as', y: 0 }],
    anim: () => [{ t: 'lim', from: 1, to: { a: 0, s: 1 } }, { t: 'lim', from: 1, to: Infinity }] },
  { id: 'cvx', lv: 2, title: 'Convexité', tex: () => [T('concave sur ') + ']-\\infty\\,;0[', T('convexe sur ') + ']0\\,;+\\infty['], il: () => [{ t: 'tans', xs: [-2, -1, -0.6, 0.6, 1, 2] }] }
  ],
  vf: [
  { lv: 0, s: '\\dfrac1x' + T(' est décroissante sur ') + R + '^*', ok: false, why: 'Décroissante sur chacun des deux intervalles, mais pas sur leur réunion : −1 < 1 et f(−1) = −1 < f(1) = 1.' },
  { lv: 0, s: '2<3 \\implies \\dfrac12>\\dfrac13', ok: true, why: 'La fonction inverse est décroissante sur ]0 ; +∞[.' },
  { lv: 0, s: '-2<3 \\implies -\\dfrac12>\\dfrac13', ok: false, why: '−2 et 3 ne sont pas dans le même intervalle : −1/2 < 1/3.' },
  { lv: 2, s: '\\lim_{x\\to0}\\dfrac1x=+\\infty', ok: false, why: 'Il faut distinguer : +∞ à droite de 0, −∞ à gauche.' }
  ],
  pts: [{ lv: 0, q: "Touchez le point de la courbe d'abscisse 2.", p: () => [2, 0.5] },
        { lv: 0, q: "Touchez le point de la courbe d'ordonnée −1.", p: () => [-1, -1] }],
  ex: [{ lv: 0, q: 'Résoudre $\\dfrac1x\\leqslant2$.', a: 'Sur $]-\\infty\\,;0[$ : $\\dfrac1x<0\\leqslant2$, toujours vrai. Sur $]0\\,;+\\infty[$ : $\\dfrac1x\\leqslant2\\iff x\\geqslant\\dfrac12$. Donc $S=]-\\infty\\,;0[\\,\\cup\\,[\\tfrac12\\,;+\\infty[$.' },
       { lv: 0, q: 'Comparer $\\dfrac1\\pi$ et $\\dfrac13$.', a: '$\\pi>3>0$ et la fonction inverse est décroissante sur $]0\\,;+\\infty[$, donc $\\dfrac1\\pi<\\dfrac13$.' }]
},

{ id: 'racine', name: 'Racine', lv: 0, params: [],
  formula: () => '\\sqrt{x}',
  f: () => x => x >= 0 ? Math.sqrt(x) : NaN, d: () => x => 1 / (2 * Math.sqrt(x)),
  view: { cx: 2.5, cy: 1, span: 7 },
  props: [
  { id: 'dom', lv: 0, title: 'Ensemble de définition', tex: () => 'D_f=[0\\,;+\\infty[', txt: () => "Un nombre négatif n'a pas de racine carrée réelle.", il: () => [{ t: 'whole' }] },
  { id: 'var', lv: 0, title: 'Variations', tex: () => T('croissante sur ') + '[0\\,;+\\infty[',
    tab: (P, L) => ({ k: 'var', x: ['0', inf], v: [['0', 'b'], [L > 1 ? inf : '', 't']], a: ['u'] }), il: () => [{ t: 'br', a: 0, b: Infinity }],
    demo: ['Soit $0\\leqslant u<v$ :', '=\\sqrt v-\\sqrt u=\\dfrac{(\\sqrt v-\\sqrt u)(\\sqrt v+\\sqrt u)}{\\sqrt v+\\sqrt u}=\\dfrac{v-u}{\\sqrt v+\\sqrt u}>0'] },
  { id: 'sig', lv: 0, title: 'Signe', tex: () => ['\\sqrt x\\geqslant0' + T(' pour tout ') + 'x\\geqslant0', '\\sqrt x=0\\iff x=0'], il: () => [{ t: 'sign', a: 0, b: Infinity, s: '+' }] },
  { id: 'calc', lv: 0, title: 'Règles de calcul', tex: () => ['\\left(\\sqrt a\\right)^2=a \\qquad \\sqrt{a^2}=a\\ (a\\geqslant0)', '\\sqrt{ab}=\\sqrt a\\times\\sqrt b'],
    txt: () => 'Mais en général √(a + b) ≠ √a + √b.', il: () => [{ t: 'h', x: [[1, '1'], [4, '2'], [9, '3']] }] },
  { id: 'cmp', lv: 0, title: 'Comparer x, √x et x²',
    tex: () => ['0\\leqslant x\\leqslant1 \\implies x^2\\leqslant x\\leqslant\\sqrt x', 'x\\geqslant1 \\implies \\sqrt x\\leqslant x\\leqslant x^2'],
    il: () => [{ t: 'cv', c: [{ f: x => x, l: 'y = x' }, { f: x => x * x, l: 'y = x²' }] }, { t: 'pt', p: [[0, 0, ''], [1, 1, '(1 ; 1)']] }] },
  { id: 'der', lv: 1, title: 'Dérivée', tex: () => "(\\sqrt x)'=\\dfrac{1}{2\\sqrt x}" + T(' sur ') + ']0\\,;+\\infty[',
    txt: () => "√ n'est pas dérivable en 0 : la tangente y est verticale.", il: () => [{ t: 'tan', x: 1 }, { t: 'as', x: 0 }], anim: () => [{ t: 'sec', x: 1 }] },
  { id: 'lim', lv: 2, title: 'Limite', tex: () => '\\lim_{x\\to+\\infty}\\sqrt x=+\\infty', txt: () => 'La croissance est lente, mais sans limite finie.', il: () => [{ t: 'br', a: 3, b: Infinity }], anim: () => [{ t: 'lim', from: 1, to: Infinity }] },
  { id: 'ccv', lv: 2, title: 'Concavité', tex: () => T('concave sur ') + '[0\\,;+\\infty[', il: () => [{ t: 'tans', xs: [0.5, 1, 2.5, 4.5] }] }
  ],
  vf: [
  { lv: 0, s: '\\sqrt{a+b}=\\sqrt a+\\sqrt b', ok: false, why: 'Faux : √(9 + 16) = 5 mais √9 + √16 = 7.' },
  { lv: 0, s: '\\sqrt{x^2}=x' + T(' pour tout réel ') + 'x', ok: false, why: 'Faux pour x < 0 : √((−3)²) = 3. En fait √(x²) = |x|.' },
  { lv: 0, s: '0{,}25<\\sqrt{0{,}25}', ok: true, why: '√0,25 = 0,5 : sur [0 ; 1], on a √x ⩾ x.' }
  ],
  pts: [{ lv: 0, q: "Touchez le point de la courbe d'abscisse 4.", p: () => [4, 2] },
        { lv: 0, q: 'Touchez le point de la courbe d’ordonnée 1.', p: () => [1, 1] }],
  ex: [{ lv: 0, q: 'Résoudre $\\sqrt x=3$.', a: '$x\\geqslant0$ et $x=9$ (fonction strictement croissante) : $S=\\{9\\}$.' },
       { lv: 0, q: 'Comparer $\\sqrt{0{,}3}$ et $0{,}3$.', a: '$0{,}3\\in[0\\,;1]$ donc $\\sqrt{0{,}3}\\geqslant0{,}3$ (en fait $\\sqrt{0{,}3}\\approx0{,}55$).' }]
},

{ id: 'cube', name: 'Cube', lv: 0, params: [],
  formula: () => 'x^3',
  f: () => x => x ** 3, d: () => x => 3 * x * x,
  view: { cx: 0, cy: 0, span: 6 },
  props: [
  { id: 'dom', lv: 0, title: 'Ensemble de définition', tex: () => 'D_f=' + R, il: () => [{ t: 'whole' }] },
  { id: 'var', lv: 0, title: 'Variations', tex: () => T('croissante sur ') + R,
    tab: (P, L) => ({ k: 'var', x: [minf, inf], v: [[L > 1 ? minf : '', 'b'], [L > 1 ? inf : '', 't']], a: ['u'] }), il: () => [{ t: 'br', a: -Infinity, b: Infinity }] },
  { id: 'sig', lv: 0, title: 'Signe', tex: () => 'x^3' + T(' a le signe de ') + 'x', tab: () => ({ k: 'sign', x: [minf, '0', inf], s: ['-', '+'], z: [1] }),
    il: () => [{ t: 'sign', a: -Infinity, b: 0, s: '-' }, { t: 'sign', a: 0, b: Infinity, s: '+' }] },
  { id: 'par', lv: 0, title: 'Parité', tex: () => '(-x)^3=-x^3', txt: () => "f est impaire : sa courbe est symétrique par rapport à l'origine.", il: () => [{ t: 'symO', x: 1.2 }] },
  { id: 'der', lv: 1, title: 'Dérivée', tex: () => "f'(x)=3x^2", txt: () => "f'(0) = 0 : tangente horizontale en O, mais f reste croissante.", il: () => [{ t: 'tan', x: 0 }, { t: 'tan', x: 1 }], anim: () => [{ t: 'sec', x: 1 }] },
  { id: 'lim', lv: 2, title: 'Limites', tex: () => [lim('-\\infty', minf), lim('+\\infty', inf)], il: () => [{ t: 'br', a: -Infinity, b: -1.2, rev: 1 }, { t: 'br', a: 1.2, b: Infinity }], anim: () => [{ t: 'lim', from: 1, to: Infinity }, { t: 'lim', from: -1, to: -Infinity }] },
  { id: 'cvx', lv: 2, title: 'Convexité', tex: () => [T('concave sur ') + ']-\\infty\\,;0]', T('convexe sur ') + '[0\\,;+\\infty['], txt: () => "O est un point d'inflexion : la courbe traverse sa tangente.", il: () => [{ t: 'tans', xs: [-1, 0, 1] }, { t: 'pt', p: [[0, 0, 'O']] }] }
  ],
  vf: [
  { lv: 0, s: 'x^3\\geqslant x^2' + T(' pour tout réel ') + 'x', ok: false, why: 'Faux : pour x = 0,5, x³ = 0,125 < x² = 0,25.' },
  { lv: 1, s: "f'(0)=0 \\implies f" + T(' admet un extremum en 0'), ok: false, why: 'La dérivée s’annule sans changer de signe : f reste croissante.' },
  { lv: 0, s: '(-2)^3=-8', ok: true, why: 'La fonction cube est impaire : (−2)³ = −2³.' }
  ],
  pts: [{ lv: 0, q: "Touchez le point de la courbe d'abscisse −1.", p: () => [-1, -1] }],
  ex: [{ lv: 0, q: 'Résoudre $x^3=-8$.', a: 'La fonction cube est strictement croissante et $(-2)^3=-8$ : $S=\\{-2\\}$.' },
       { lv: 0, q: 'Résoudre $x^3<1$.', a: '$x^3<1^3\\iff x<1$ : $S=]-\\infty\\,;1[$.' }]
},

/* ================= PREMIÈRE ================= */
{ id: 'second', name: 'Second degré', lv: 1,
  params: [{ k: 'a', sym: 'a', lab: 'Coefficient a', min: -3, max: 3, step: 0.5, def: 1, nz: 1 },
           { k: 'al', sym: 'α', lab: 'Abscisse du sommet α', min: -5, max: 5, step: 0.5, def: 1 },
           { k: 'be', sym: 'β', lab: 'Ordonnée du sommet β', min: -6, max: 6, step: 0.5, def: -2 }],
  formula: P => cx(P.a, '') + (P.al === 0 ? 'x^2' : sh(P.al) + '^2') + add(P.be),
  f: P => x => P.a * (x - P.al) ** 2 + P.be, d: P => x => 2 * P.a * (x - P.al),
  view: { cx: 1, cy: 0, span: 9 },
  /* curseurs propres à chaque forme : la fonction reste la même (P.a, P.al, P.be),
     seuls les réglages proposés changent */
  views: {
    fdev: { params: [{ k: 'a', sym: 'a', lab: 'Coefficient a', min: -3, max: 3, step: 0.5, nz: 1 },
                     { k: 'b', sym: 'b', lab: 'Coefficient b', min: -6, max: 6, step: 0.5 },
                     { k: 'c', sym: 'c', lab: 'Coefficient c', min: -6, max: 6, step: 0.5 }],
      get: P => ({ a: P.a, b: r9(-2 * P.a * P.al), c: r9(P.a * P.al ** 2 + P.be) }),
      set: (P, k, v) => { const o = { a: P.a, b: -2 * P.a * P.al, c: P.a * P.al ** 2 + P.be }; o[k] = v; P.a = o.a; P.al = -o.b / (2 * o.a); P.be = o.c - o.b * o.b / (4 * o.a); },
      formula: P => { const b = -2 * P.a * P.al, c = P.a * P.al ** 2 + P.be; return poly3(P.a, b, c); } },
    fcan: null,
    ffac: { when: P => -4 * P.a * P.be >= 0,
      params: [{ k: 'a', sym: 'a', lab: 'Coefficient a', min: -3, max: 3, step: 0.5, nz: 1 },
               { k: 'x1', sym: 'x₁', lab: 'Racine x₁', min: -5, max: 5, step: 0.5 },
               { k: 'x2', sym: 'x₂', lab: 'Racine x₂', min: -5, max: 5, step: 0.5 }],
      get: P => { const [x1, x2] = rac(P); return { a: P.a, x1: r9(x1), x2: r9(x2) }; },
      set: (P, k, v) => { const [x1, x2] = rac(P), o = { a: P.a, x1, x2 }; o[k] = v; const h = (o.x2 - o.x1) / 2; P.a = o.a; P.al = (o.x1 + o.x2) / 2; P.be = -o.a * h * h; P.sw = o.x1 > o.x2; },
      formula: P => { const [x1, x2] = rac(P); return r9(x1 - x2) === 0 ? cx(P.a, '') + sh(P.al) + '^2' : cx(P.a, '') + sh(x1) + sh(x2); } }
  },
  props: [
  { id: 'fdev', lv: 1, title: 'Forme développée',
    tex: P => { const b = r9(-2 * P.a * P.al), c = r9(P.a * P.al ** 2 + P.be); return ['f(x)=ax^2+bx+c', 'f(x)=' + poly3(P.a, b, c), 'a=' + f3(P.a) + ',\\quad b=' + f3(b) + ',\\quad c=' + f3(c)]; },
    txt: P => 'c est l’ordonnée à l’origine, car f(0) = c. Le signe de a donne l’ouverture de la parabole' + (P.a > 0 ? ', ici vers le haut.' : ', ici vers le bas.'),
    il: P => [{ t: 'pt', p: [[0, P.a * P.al ** 2 + P.be, 'c']] }],
    demo: ['C’est la forme utile pour lire $f(0)=c$, dériver $f\'(x)=2ax+b$ et calculer le discriminant $\\Delta=b^2-4ac$.'] },
  { id: 'fcan', lv: 1, title: 'Forme canonique',
    tex: P => ['f(x)=a(x-\\alpha)^2+\\beta', 'f(x)=' + cx(P.a, '') + (P.al === 0 ? 'x^2' : sh(P.al) + '^2') + add(P.be), '\\alpha=-\\dfrac{b}{2a}=' + fT(P.al) + '\\qquad\\beta=f(\\alpha)=' + fT(P.be)],
    txt: () => 'Elle donne directement le sommet S(α ; β) et l’axe de symétrie x = α.',
    il: P => [{ t: 'as', x: P.al }, { t: 'pt', p: [[P.al, P.be, 'S']] }],
    demo: ['Pour $a\\neq0$, on factorise par $a$ et on complète le carré.', '=ax^2+bx+c=a\\left[\\left(x+\\dfrac{b}{2a}\\right)^2-\\dfrac{b^2-4ac}{4a^2}\\right]', 'd’où $\\alpha=-\\dfrac{b}{2a}$ et $\\beta=-\\dfrac{\\Delta}{4a}$.'] },
  { id: 'ffac', lv: 1, title: 'Forme factorisée',
    tex: P => { const D = -4 * P.a * P.be, l = [];
      if (D > 0) { const q = -P.be / P.a, s = Math.sqrt(q), [x1, x2] = rac(P), sg = P.sw ? ['+', '-'] : ['-', '+'], nice = [x1, x2].every(x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6), ex = !nice && Math.abs(q - Math.round(q)) < 1e-9;
        l.push('f(x)=a(x-x_1)(x-x_2)');
        if (nice) l.push('f(x)=' + cx(P.a, '') + sh(x1) + sh(x2));
        else if (ex) { const al = P.al === 0 ? '' : fT(P.al); l.push('x_1=' + al + sg[0] + '\\sqrt{' + fT(q) + '}\\qquad x_2=' + al + sg[1] + '\\sqrt{' + fT(q) + '}'); l.push('f(x)\\approx ' + cx(P.a, '') + sh(x1) + sh(x2)); }
        else l.push('f(x)\\approx ' + cx(P.a, '') + sh(x1) + sh(x2));
      } else if (D === 0) { l.push('f(x)=a(x-x_0)^2'); l.push('f(x)=' + cx(P.a, '') + sh(P.al) + '^2'); }
      else { l.push('\\Delta=' + fT(D) + '<0'); l.push(T('pas de forme factorisée dans ') + R); }
      return l; },
    txt: P => { const D = -4 * P.a * P.be; return D > 0 ? 'Elle existe quand Δ > 0. Les racines x₁ et x₂ se lisent directement, ce sont les abscisses des points d’intersection avec l’axe des abscisses.' : D === 0 ? 'Quand Δ = 0, la racine double x₀ = α est l’abscisse du sommet, posé sur l’axe des abscisses.' : 'Quand Δ < 0, la parabole ne coupe pas l’axe des abscisses : f n’a pas de racine réelle.'; },
    il: P => { const D = -4 * P.a * P.be; if (D < 0) return [{ t: 'as', y: 0 }]; const [x1, x2] = rac(P); return [{ t: 'pt', p: D > 0 ? [[x1, 0, 'x₁'], [x2, 0, 'x₂']] : [[P.al, 0, 'x₀']] }]; },
    demo: ['Si $\\Delta>0$, les racines sont $x_1=\\dfrac{-b-\\sqrt\\Delta}{2a}$ et $x_2=\\dfrac{-b+\\sqrt\\Delta}{2a}$, et $f(x)=a(x-x_1)(x-x_2)$.', 'C’est la forme utile pour résoudre $f(x)=0$ et étudier le signe de $f(x)$.'] },
  { id: 'fpas', lv: 1, title: 'Passer d’une forme à l’autre',
    tex: () => ['\\alpha=-\\dfrac{b}{2a}\\qquad\\beta=f(\\alpha)=-\\dfrac{\\Delta}{4a}', 'x_1+x_2=-\\dfrac ba\\qquad x_1x_2=\\dfrac ca\\qquad\\alpha=\\dfrac{x_1+x_2}{2}'],
    txt: () => 'De la forme canonique ou factorisée vers la forme développée, on développe. Dans l’autre sens, on calcule α et β, ou Δ et les racines.',
    il: P => { const D = -4 * P.a * P.be, [x1, x2] = rac(P); return [{ t: 'as', x: P.al }, { t: 'pt', p: [[P.al, P.be, 'S'], ...(D > 0 ? [[x1, 0, 'x₁'], [x2, 0, 'x₂']] : [])] }]; },
    demo: ['Le sommet est au milieu des racines, car la parabole est symétrique par rapport à la droite $x=\\alpha$.'] },
  { id: 'som', lv: 1, title: 'Sommet', tex: P => ['S(\\alpha\\,;\\beta)=(' + fT(P.al) + '\\,;' + fT(P.be) + ')', (P.a > 0 ? T('minimum ') : T('maximum ')) + '\\beta=' + fT(P.be)], il: P => [{ t: 'pt', p: [[P.al, P.be, 'S']] }] },
  { id: 'axe', lv: 1, title: 'Axe de symétrie', tex: P => 'x=\\alpha=' + fT(P.al), txt: () => 'La parabole est symétrique par rapport à la droite verticale passant par le sommet.', il: P => [{ t: 'as', x: P.al }, { t: 'symX', c: P.al, x: 1.5 }] },
  { id: 'var', lv: 1, title: 'Variations',
    tex: P => P.a > 0 ? [T('décroissante sur ') + ']-\\infty\\,;' + fT(P.al) + ']', T('croissante sur ') + '[' + fT(P.al) + '\\,;+\\infty['] : [T('croissante sur ') + ']-\\infty\\,;' + fT(P.al) + ']', T('décroissante sur ') + '[' + fT(P.al) + '\\,;+\\infty['],
    tab: (P, L) => ({ k: 'var', x: [minf, fT(P.al), inf], v: P.a > 0 ? [[L > 1 ? inf : '', 't'], [fT(P.be), 'b'], [L > 1 ? inf : '', 't']] : [[L > 1 ? minf : '', 'b'], [fT(P.be), 't'], [L > 1 ? minf : '', 'b']], a: P.a > 0 ? ['d', 'u'] : ['u', 'd'] }),
    il: P => [{ t: 'br', a: -Infinity, b: P.al - 0.2 }, { t: 'br', a: P.al + 0.2, b: Infinity }] },
  { id: 'disc', lv: 1, title: 'Discriminant et racines',
    tex: P => { const D = -4 * P.a * P.be, l = ['\\Delta=b^2-4ac=' + fT(D)];
      if (D > 0) { const [x1, x2] = rac(P), ok = [x1, x2].every(x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6), e = ok ? '=' : '\\approx '; l.push('x_1' + e + fT(x1) + '\\qquad x_2' + e + fT(x2)); } else if (D === 0) l.push(T('une racine double : ') + 'x_0=' + fT(P.al)); else l.push(T('pas de racine réelle')); return l; },
    txt: () => 'Δ > 0 : deux racines ; Δ = 0 : une racine double ; Δ < 0 : aucune.',
    il: P => { const D = -4 * P.a * P.be; if (D < 0) return [{ t: 'as', y: 0 }]; const [x1, x2] = rac(P); return [{ t: 'pt', p: D > 0 ? [[x1, 0, 'x₁'], [x2, 0, 'x₂']] : [[P.al, 0, 'x₀']] }]; } },
  { id: 'sig', lv: 1, title: 'Signe',
    tex: P => { const D = -4 * P.a * P.be; return D > 0 ? T('signe de a à l’extérieur des racines, de −a entre elles') : T('signe de a sur ') + R + (D === 0 ? T(' (nul en ') + 'x_0' + T(')') : ''); },
    tab: P => { const D = -4 * P.a * P.be, s = P.a > 0 ? '+' : '-', o = P.a > 0 ? '-' : '+'; if (D > 0) { const r = Math.sqrt(-P.be / P.a); return { k: 'sign', x: [minf, fT(P.al - r), fT(P.al + r), inf], s: [s, o, s], z: [1, 2] }; } return D === 0 ? { k: 'sign', x: [minf, fT(P.al), inf], s: [s, s], z: [1] } : { k: 'sign', x: [minf, inf], s: [s], z: [] }; },
    il: P => { const D = -4 * P.a * P.be, s = P.a > 0 ? '+' : '-', o = P.a > 0 ? '-' : '+'; if (D > 0) { const r = Math.sqrt(-P.be / P.a); return [{ t: 'sign', a: -Infinity, b: P.al - r, s }, { t: 'sign', a: P.al - r, b: P.al + r, s: o }, { t: 'sign', a: P.al + r, b: Infinity, s }]; } return [{ t: 'sign', a: -Infinity, b: Infinity, s }]; } },
  { id: 'der', lv: 1, title: 'Dérivée', tex: P => "f'(x)=2a(x-\\alpha)=" + cx(2 * P.a, '') + sh(P.al), txt: () => "f' s'annule et change de signe en α : c'est le sommet.", il: P => [{ t: 'tan', x: P.al + 1 }, { t: 'tan', x: P.al }], anim: P => [{ t: 'sec', x: P.al + 1 }] }
  ],
  vf: [
  { lv: 1, s: '\\Delta<0 \\implies f(x)<0' + T(' pour tout ') + 'x', ok: false, why: 'Si Δ < 0, f(x) est du signe de a : positif si a > 0.' },
  { lv: 1, s: 'f(x)=2(x-1)^2+3' + T(' a pour sommet ') + 'S(-1\\,;3)', ok: false, why: 'Le sommet est S(1 ; 3) : attention au signe dans (x − α).' },
  { lv: 1, s: 'f(x)=-x^2+4' + T(' admet un maximum égal à 4'), ok: true, why: 'a = −1 < 0 : maximum β = 4 atteint en α = 0.' },
  { lv: 1, s: 'x^2+x+1' + T(' a deux racines'), ok: false, why: 'Δ = 1 − 4 = −3 < 0 : aucune racine réelle.' },
  { lv: 1, s: 'f(x)=3(x-2)(x+4)' + T(' a pour racines ') + '2' + T(' et ') + '-4', ok: true, why: 'Dans a(x − x₁)(x − x₂), les racines sont x₁ = 2 et x₂ = −4.' },
  { lv: 1, s: 'f(x)=(x+3)^2-1' + T(' a pour sommet ') + 'S(3\\,;-1)', ok: false, why: '(x + 3)² = (x − (−3))², donc α = −3 : S(−3 ; −1).' },
  { lv: 1, s: T('Tout polynôme du second degré a une forme factorisée dans ') + '\\mathbb{R}', ok: false, why: 'Seulement si Δ ≥ 0. Par exemple x² + 1 n’a pas de racine réelle.' }
  ],
  pts: [{ lv: 1, q: 'Pour f(x) = (x − 1)² − 2 : touchez le sommet.', p: () => [1, -2] },
        { lv: 1, q: 'Pour f(x) = (x − 1)² − 2 : touchez la plus grande racine.', p: () => [1 + Math.SQRT2, 0] }],
  ex: [{ lv: 1, q: 'Mettre $f(x)=x^2-6x+5$ sous forme canonique.', a: '$x^2-6x+5=(x-3)^2-9+5=(x-3)^2-4$. Sommet $S(3\\,;-4)$.' },
       { lv: 1, q: 'Factoriser $f(x)=x^2-6x+5$.', a: '$\\Delta=36-20=16$, racines $1$ et $5$, donc $f(x)=(x-1)(x-5)$.' },
       { lv: 1, q: 'Développer $f(x)=2(x+1)^2-8$.', a: '$2(x^2+2x+1)-8=2x^2+4x-6$.' },
       { lv: 1, q: 'Donner la forme canonique de $f(x)=-(x-1)(x-5)$.', a: '$\\alpha=\\dfrac{1+5}{2}=3$ et $\\beta=f(3)=-(2)(-2)=4$, donc $f(x)=-(x-3)^2+4$.' },
       { lv: 1, q: 'Résoudre $2x^2-3x-2=0$.', a: '$\\Delta=9+16=25$, $x_1=\\dfrac{3-5}{4}=-\\dfrac12$ et $x_2=\\dfrac{3+5}{4}=2$.' }]
},

{ id: 'exp', name: 'Exponentielle', lv: 1,
  params: [{ k: 'k', sym: 'k', lab: 'Coefficient k', min: -2, max: 2, step: 0.5, def: 1, nz: 1 }],
  formula: P => `e^{${cx(P.k, 'x')}}`,
  f: P => x => Math.exp(P.k * x), d: P => x => P.k * Math.exp(P.k * x),
  view: { cx: 0, cy: 2, span: 8 },
  props: [
  { id: 'def', lv: 1, title: 'Définition', tex: () => ["\\exp'=\\exp \\quad" + T('et') + '\\quad \\exp(0)=1', '\\exp(x)=e^x'],
    txt: () => "L'exponentielle est l'unique fonction dérivable sur ℝ, égale à sa dérivée, et qui vaut 1 en 0.", il: () => [{ t: 'pt', p: [[0, 1, '(0 ; 1)']] }] },
  { id: 'sig', lv: 1, title: 'Signe', tex: P => `e^{${cx(P.k, 'x')}}>0` + T(' pour tout ') + 'x\\in' + R, tab: () => ({ k: 'sign', x: [minf, inf], s: ['+'], z: [] }), il: () => [{ t: 'sign', a: -Infinity, b: Infinity, s: '+' }],
    demo: ['Pour tout réel $x$ :', '=e^x=e^{\\frac x2+\\frac x2}=\\left(e^{\\frac x2}\\right)^2\\geqslant0', 'et $e^x\\times e^{-x}=e^0=1$, donc $e^x\\neq0$. Ainsi $e^x>0$.'] },
  { id: 'der', lv: 1, title: 'Dérivée', tex: P => [P.k === 1 ? "(e^x)'=e^x" : `\\left(e^{${cx(P.k, 'x')}}\\right)'=${cx(P.k, '')}e^{${cx(P.k, 'x')}}`, "\\left(e^{kx}\\right)'=k\\,e^{kx}"],
    txt: () => "Tangente au point d'abscisse 0,5.", il: () => [{ t: 'tan', x: 0.5 }], anim: () => [{ t: 'sec', x: 0.5 }] },
  { id: 'var', lv: 1, title: 'Variations', tex: P => (P.k > 0 ? T('strictement croissante sur ') : T('strictement décroissante sur ')) + R,
    tab: (P, L) => ({ k: 'var', x: [minf, inf], v: P.k > 0 ? [[L > 1 ? '0' : '', 'b'], [L > 1 ? inf : '', 't']] : [[L > 1 ? inf : '', 't'], [L > 1 ? '0' : '', 'b']], a: [P.k > 0 ? 'u' : 'd'] }),
    il: () => [{ t: 'br', a: -Infinity, b: Infinity }], demo: ["$(e^{kx})'=k\\,e^{kx}$ est du signe de $k$, puisque $e^{kx}>0$."] },
  { id: 'rel', lv: 1, title: 'Relation fonctionnelle', tex: () => ['e^{a+b}=e^a\\times e^b', 'e^{-a}=\\dfrac{1}{e^a}\\qquad \\left(e^a\\right)^n=e^{na}'],
    txt: () => 'Illustré avec a = 0,5 et b = 1 : f(1,5) = f(0,5) × f(1).', il: () => [{ t: 'h', x: [[0.5, 'f(a)'], [1, 'f(b)'], [1.5, 'f(a+b)']] }] },
  { id: 'tan0', lv: 1, title: 'Tangente en 0', tex: P => 'y=' + cx(P.k, 'x') + '+1', il: () => [{ t: 'tan', x: 0 }] },
  { id: 'lim', lv: 2, title: 'Limites',
    tex: P => { const e = `e^{${cx(P.k, 'x')}}`; return P.k > 0 ? ['\\lim_{x\\to-\\infty}' + e + '=0', '\\lim_{x\\to+\\infty}' + e + '=+\\infty'] : ['\\lim_{x\\to-\\infty}' + e + '=+\\infty', '\\lim_{x\\to+\\infty}' + e + '=0']; },
    txt: () => "Asymptote horizontale d'équation y = 0.",
    il: P => P.k > 0 ? [{ t: 'br', a: -Infinity, b: -1.5, rev: 1 }, { t: 'br', a: 1, b: Infinity }, { t: 'as', y: 0 }] : [{ t: 'br', a: -Infinity, b: -1, rev: 1 }, { t: 'br', a: 1.5, b: Infinity }, { t: 'as', y: 0 }],
    anim: () => [{ t: 'lim', from: 0, to: Infinity }, { t: 'lim', from: 0, to: -Infinity }] },
  { id: 'cc', lv: 2, title: 'Croissances comparées', tex: () => ['\\lim_{x\\to+\\infty}\\dfrac{e^x}{x}=+\\infty', '\\lim_{x\\to-\\infty}x\\,e^x=0'],
    txt: () => "L'exponentielle l'emporte sur x. En pointillés : y = eˣ/x et y = x.", il: () => [{ t: 'cv', c: [{ f: x => x > 0 ? Math.exp(x) / x : NaN, l: 'y = eˣ/x' }, { f: x => x, l: 'y = x' }] }] },
  { id: 'cvx', lv: 2, title: 'Convexité', tex: () => T('convexe sur ') + R, txt: () => 'La courbe est au-dessus de ses tangentes ; en particulier eˣ ⩾ x + 1.', il: () => [{ t: 'tans', xs: [-1.5, -0.5, 0, 0.5] }] }
  ],
  vf: [
  { lv: 1, s: 'e^{a+b}=e^a+e^b', ok: false, why: 'Faux : e^(a+b) = e^a × e^b.' },
  { lv: 1, s: "\\left(e^{2x}\\right)'=e^{2x}", ok: false, why: '(e^(2x))′ = 2e^(2x).' },
  { lv: 1, s: 'e^{-x}<0' + T(' pour ') + 'x>0', ok: false, why: 'Une exponentielle est toujours strictement positive.' },
  { lv: 2, s: 'e^x\\geqslant x+1' + T(' pour tout réel ') + 'x', ok: true, why: 'Par convexité : la courbe est au-dessus de sa tangente en 0.' }
  ],
  pts: [{ lv: 1, q: "Touchez le point de la courbe d'abscisse 0.", p: () => [0, 1] },
        { lv: 1, q: "Touchez le point de la courbe d'ordonnée e.", p: () => [1, Math.E] }],
  ex: [{ lv: 1, q: 'Résoudre $e^{2x}=e^{x+3}$.', a: 'La fonction exp est strictement croissante, donc $2x=x+3$, soit $x=3$.' },
       { lv: 1, q: 'Dériver $f(x)=x\\,e^x$.', a: "$f'(x)=1\\times e^x+x\\times e^x=(1+x)e^x$." }]
},

{ id: 'cos', name: 'Cosinus', lv: 1,
  params: [{ k: 't', sym: 't', lab: 'Angle t', min: 0, max: 2 * PI, step: PI / 12, def: PI / 3, pi: 1 }],
  formula: () => '\\cos x',
  f: () => Math.cos, d: () => x => -Math.sin(x),
  view: { cx: 1.95, cy: 0, span: 9.2, pi: 1 },
  props: [
  { id: 'def', lv: 1, title: 'Définition', tex: () => 'M(\\cos t\\,;\\sin t)', txt: () => 'cos t est l’abscisse du point M du cercle trigonométrique associé à t. Faites varier t ou lancez l’animation.', il: () => [{ t: 'circ', fn: 'cos' }], anim: () => [{ t: 'sweep' }] },
  { id: 'val', lv: 1, title: 'Valeurs remarquables', tex: () => '\\begin{array}{c|c|c|c|c|c}t&0&\\frac{\\pi}{6}&\\frac{\\pi}{4}&\\frac{\\pi}{3}&\\frac{\\pi}{2}\\\\\\hline\\cos t&1&\\frac{\\sqrt3}{2}&\\frac{\\sqrt2}{2}&\\frac12&0\\end{array}',
    il: () => [{ t: 'pt', p: [[0, 1, ''], [PI / 6, Math.sqrt(3) / 2, ''], [PI / 4, Math.SQRT1_2, ''], [PI / 3, 0.5, ''], [PI / 2, 0, '']] }] },
  { id: 'enc', lv: 1, title: 'Encadrement et Pythagore', tex: () => ['-1\\leqslant\\cos t\\leqslant1', '\\cos^2t+\\sin^2t=1'], il: () => [{ t: 'circ', fn: 'cos' }, { t: 'as', y: 1 }, { t: 'as', y: -1 }],
    demo: ['Dans le cercle trigonométrique, $OM=1$ avec $M(\\cos t\\,;\\sin t)$. Par le théorème de Pythagore :', '=OM^2=\\cos^2t+\\sin^2t=1'] },
  { id: 'per', lv: 1, title: 'Périodicité', tex: () => '\\cos(t+2\\pi)=\\cos t', txt: () => 'La courbe se répète tous les 2π.', il: () => [{ t: 'h', x: [[1, 'cos 1'], [1 + 2 * PI, 'cos(1 + 2π)']] }] },
  { id: 'par', lv: 1, title: 'Parité', tex: () => '\\cos(-t)=\\cos t', txt: () => "cos est paire : courbe symétrique par rapport à l'axe des ordonnées.", il: () => [{ t: 'sym', x: 1 }] },
  { id: 'var', lv: 1, title: 'Variations sur [0 ; π]', tex: () => T('décroissante sur ') + '[0\\,;\\pi]', tab: () => ({ k: 'var', x: ['0', '\\pi'], v: [['1', 't'], ['-1', 'b']], a: ['d'] }), il: () => [{ t: 'br', a: 0, b: PI }] },
  { id: 'der', lv: 2, title: 'Dérivée', tex: () => "(\\cos x)'=-\\sin x", txt: () => 'Tangente au point d’abscisse t (curseur).', il: P => [{ t: 'tan', x: P.t }], anim: P => [{ t: 'sec', x: P.t }] }
  ],
  vf: [
  { lv: 1, s: '\\cos\\dfrac{\\pi}{3}=\\dfrac{\\sqrt3}{2}', ok: false, why: 'cos(π/3) = 1/2 ; c’est sin(π/3) qui vaut √3/2.' },
  { lv: 1, s: '\\cos(-x)=-\\cos x', ok: false, why: 'cos est paire : cos(−x) = cos x.' },
  { lv: 1, s: '\\cos^2x+\\sin^2x=1', ok: true, why: 'Théorème de Pythagore dans le cercle trigonométrique.' },
  { lv: 2, s: "(\\cos x)'=\\sin x", ok: false, why: '(cos x)′ = −sin x.' }
  ],
  pts: [{ lv: 1, q: "Touchez le point de la courbe d'abscisse π.", p: () => [PI, -1] },
        { lv: 1, q: "Touchez le point de la courbe d'abscisse π/2.", p: () => [PI / 2, 0] }],
  ex: [{ lv: 1, q: 'Résoudre $\\cos x=\\dfrac12$ sur $[0\\,;2\\pi[$.', a: '$x=\\dfrac\\pi3$ ou $x=2\\pi-\\dfrac\\pi3=\\dfrac{5\\pi}3$.' },
       { lv: 1, q: 'Calculer $\\cos\\dfrac{2\\pi}{3}$.', a: '$\\cos\\left(\\pi-\\dfrac\\pi3\\right)=-\\cos\\dfrac\\pi3=-\\dfrac12$.' }]
},

{ id: 'sin', name: 'Sinus', lv: 1,
  params: [{ k: 't', sym: 't', lab: 'Angle t', min: 0, max: 2 * PI, step: PI / 12, def: PI / 3, pi: 1 }],
  formula: () => '\\sin x',
  f: () => Math.sin, d: () => Math.cos,
  view: { cx: 1.95, cy: 0, span: 9.2, pi: 1 },
  props: [
  { id: 'def', lv: 1, title: 'Définition', tex: () => 'M(\\cos t\\,;\\sin t)', txt: () => 'sin t est l’ordonnée du point M : en tournant sur le cercle, M dessine la sinusoïde.', il: () => [{ t: 'circ', fn: 'sin' }], anim: () => [{ t: 'sweep' }] },
  { id: 'val', lv: 1, title: 'Valeurs remarquables', tex: () => '\\begin{array}{c|c|c|c|c|c}t&0&\\frac{\\pi}{6}&\\frac{\\pi}{4}&\\frac{\\pi}{3}&\\frac{\\pi}{2}\\\\\\hline\\sin t&0&\\frac12&\\frac{\\sqrt2}{2}&\\frac{\\sqrt3}{2}&1\\end{array}',
    il: () => [{ t: 'pt', p: [[0, 0, ''], [PI / 6, 0.5, ''], [PI / 4, Math.SQRT1_2, ''], [PI / 3, Math.sqrt(3) / 2, ''], [PI / 2, 1, '']] }] },
  { id: 'enc', lv: 1, title: 'Encadrement', tex: () => ['-1\\leqslant\\sin t\\leqslant1', '\\cos^2t+\\sin^2t=1'], il: () => [{ t: 'circ', fn: 'sin' }, { t: 'as', y: 1 }, { t: 'as', y: -1 }] },
  { id: 'per', lv: 1, title: 'Périodicité', tex: () => '\\sin(t+2\\pi)=\\sin t', il: () => [{ t: 'h', x: [[1, 'sin 1'], [1 + 2 * PI, 'sin(1 + 2π)']] }] },
  { id: 'par', lv: 1, title: 'Parité', tex: () => '\\sin(-t)=-\\sin t', txt: () => "sin est impaire : courbe symétrique par rapport à l'origine.", il: () => [{ t: 'symO', x: 1 }] },
  { id: 'var', lv: 1, title: 'Variations sur [−π/2 ; π/2]', tex: () => T('croissante sur ') + '\\left[-\\frac{\\pi}{2}\\,;\\frac{\\pi}{2}\\right]', tab: () => ({ k: 'var', x: ['-\\frac{\\pi}{2}', '\\frac{\\pi}{2}'], v: [['-1', 'b'], ['1', 't']], a: ['u'] }), il: () => [{ t: 'br', a: -PI / 2, b: PI / 2 }] },
  { id: 'der', lv: 2, title: 'Dérivée', tex: () => "(\\sin x)'=\\cos x", txt: () => 'Tangente au point d’abscisse t (curseur).', il: P => [{ t: 'tan', x: P.t }], anim: P => [{ t: 'sec', x: P.t }] }
  ],
  vf: [
  { lv: 1, s: '\\sin\\pi=1', ok: false, why: 'sin π = 0 ; c’est sin(π/2) qui vaut 1.' },
  { lv: 1, s: '\\sin(-x)=-\\sin x', ok: true, why: 'sin est impaire.' },
  { lv: 2, s: "(\\sin x)'=-\\cos x", ok: false, why: '(sin x)′ = cos x ; c’est (cos x)′ qui vaut −sin x.' }
  ],
  pts: [{ lv: 1, q: "Touchez le point de la courbe d'abscisse π/2.", p: () => [PI / 2, 1] },
        { lv: 1, q: 'Touchez un point où la courbe atteint son minimum (entre 0 et 2π).', p: () => [3 * PI / 2, -1] }],
  ex: [{ lv: 1, q: 'Résoudre $\\sin x=0$ sur $\\mathbb{R}$.', a: '$x=k\\pi$ avec $k\\in\\mathbb{Z}$.' },
       { lv: 1, q: 'Calculer $\\sin\\dfrac{5\\pi}{6}$.', a: '$\\sin\\left(\\pi-\\dfrac\\pi6\\right)=\\sin\\dfrac\\pi6=\\dfrac12$.' }]
},

{ id: 'transfo', name: 'Transformations', lv: 1,
  params: [{ k: 'g', sym: 'g', lab: 'Fonction de départ', choice: ['x²', '1/x', '√x', 'x³', 'eˣ'], def: 0 },
           { k: 'a', sym: 'a', lab: 'Facteur a', min: -3, max: 3, step: 0.5, def: 1, nz: 1 },
           { k: 'h', sym: 'h', lab: 'Décalage horizontal h', min: -3, max: 3, step: 0.5, def: 0 },
           { k: 'k', sym: 'k', lab: 'Décalage vertical k', min: -3, max: 3, step: 0.5, def: 0 }],
  formula: P => { const X = sh(P.h), I = P.h === 0 ? 'x' : lin(1, -P.h), g = [X + '^2', '\\dfrac{1}{' + I + '}', '\\sqrt{' + I + '}', X + '^3', 'e^{' + I + '}'][P.g]; return cx(P.a, '') + g + add(P.k); },
  f: P => { const g = [x => x * x, x => x === 0 ? NaN : 1 / x, x => x >= 0 ? Math.sqrt(x) : NaN, x => x ** 3, Math.exp][P.g]; return x => P.a * g(x - P.h) + P.k; },
  base: P => [x => x * x, x => x === 0 ? NaN : 1 / x, x => x >= 0 ? Math.sqrt(x) : NaN, x => x ** 3, Math.exp][P.g],
  view: { cx: 0, cy: 1, span: 10 },
  props: [
  { id: 'vert', lv: 1, title: 'Décalage vertical', tex: () => 'y=g(x)+k', txt: () => 'La courbe monte de k (descend si k < 0). Faites varier k.', il: () => [{ t: 'tr' }] },
  { id: 'hor', lv: 1, title: 'Décalage horizontal', tex: () => 'y=g(x-h)', txt: () => 'La courbe se décale de h vers la droite : attention, x − 2 décale vers la DROITE.', il: () => [{ t: 'tr' }] },
  { id: 'fac', lv: 1, title: 'Multiplication par a', tex: () => 'y=a\\,g(x)', txt: () => 'Étirement vertical ; si a < 0, la courbe est en plus retournée (symétrie par rapport à l’axe des abscisses).', il: () => [{ t: 'tr' }] },
  { id: 'sens', lv: 1, title: 'Sens de variation', tex: () => ['a>0 : ' + T('même sens que g'), 'a<0 : ' + T('sens contraire')], txt: () => 'Ajouter k ne change rien ; décaler de h décale les intervalles.', il: () => [{ t: 'tr' }] }
  ],
  vf: [
  { lv: 1, s: 'y=(x-2)^2' + T(' : la parabole ') + 'y=x^2' + T(' décalée de 2 vers la gauche'), ok: false, why: 'Vers la droite : on remplace x par x − 2.' },
  { lv: 1, s: 'x\\mapsto-\\sqrt x' + T(' est décroissante sur ') + '[0\\,;+\\infty[', ok: true, why: 'Multiplier par −1 inverse le sens de variation.' },
  { lv: 1, s: T('Ajouter une constante change le sens de variation'), ok: false, why: 'f + k a le même sens de variation que f.' }
  ],
  pts: [{ lv: 1, q: 'Pour y = (x − 2)² + 1 : touchez le sommet.', P: { g: 0, a: 1, h: 2, k: 1 }, p: () => [2, 1] }],
  ex: [{ lv: 1, q: 'Comment obtenir la courbe de $y=(x+1)^2-3$ à partir de celle de $y=x^2$ ?', a: 'Décalage de 1 vers la gauche puis de 3 vers le bas : sommet $S(-1\\,;-3)$.' }]
},

/* ---------- Suites (notation indicielle u_n) ---------- */
{ id: 'arith', name: 'Suite arithmétique', lv: 1, disc: 1,
  params: [{ k: 'u0', sym: 'u₀', lab: 'Premier terme u₀', min: -4, max: 4, step: 0.5, def: 1 },
           { k: 'r', sym: 'r', lab: 'Raison r', min: -2, max: 2, step: 0.25, def: 0.5 }],
  formula: P => lin(P.r, P.u0, 'n'), fx: P => 'u_n=' + lin(P.r, P.u0, 'n'),
  f: P => n => P.u0 + P.r * n,
  view: { cx: 4, cy: 2, span: 10 },
  props: [
  { id: 'def', lv: 1, title: 'Définition', tex: P => ['u_{n+1}=u_n+r', 'u_0=' + fT(P.u0) + '\\qquad r=' + fT(P.r)], txt: () => "On passe d'un terme au suivant en ajoutant toujours la même raison r.", il: () => [{ t: 'dstep', ns: [0, 1, 2, 3, 4], l: '+r' }] },
  { id: 'expl', lv: 1, title: 'Terme général', tex: P => ['u_n=u_0+nr=' + lin(P.r, P.u0, 'n'), 'u_n=u_p+(n-p)\\,r'], txt: () => 'Illustré avec u₅ = u₀ + 5r.', il: () => [{ t: 'h', x: [[0, 'u₀'], [5, 'u₅']] }] },
  { id: 'var', lv: 1, title: 'Sens de variation', tex: P => P.r > 0 ? T('r > 0 : suite croissante') : P.r < 0 ? T('r < 0 : suite décroissante') : T('r = 0 : suite constante'), il: () => [{ t: 'whole' }],
    demo: ['Pour tout $n\\in\\mathbb{N}$ :', '=u_{n+1}-u_n=r', 'Le signe de $u_{n+1}-u_n$ est celui de $r$.'] },
  { id: 'align', lv: 1, title: 'Représentation graphique', tex: () => T('points alignés sur la droite ') + 'y=u_0+rx', txt: () => 'Une suite arithmétique correspond à une croissance (ou décroissance) linéaire.', il: P => [{ t: 'cv', c: [{ f: x => P.u0 + P.r * x, l: 'y = u₀ + rx' }] }] },
  { id: 'som', lv: 1, title: 'Somme des termes', tex: () => ['1+2+\\dots+n=\\dfrac{n(n+1)}{2}', 'u_0+\\dots+u_n=(n+1)\\times\\dfrac{u_0+u_n}{2}'], txt: () => 'Nombre de termes × moyenne du premier et du dernier.', il: () => [{ t: 'whole' }],
    demo: ['On écrit $S=1+2+\\dots+n$ dans les deux sens et on additionne terme à terme :', '=2S=\\underbrace{(n+1)+(n+1)+\\dots+(n+1)}_{n\\ \\text{termes}}=n(n+1)'] },
  { id: 'lim', lv: 2, title: 'Limite', tex: P => P.r > 0 ? '\\lim_{n\\to+\\infty}u_n=+\\infty' : P.r < 0 ? '\\lim_{n\\to+\\infty}u_n=-\\infty' : '\\lim_{n\\to+\\infty}u_n=u_0', il: () => [{ t: 'whole' }] }
  ],
  vf: [
  { lv: 1, s: 'u_{n+1}=2u_n' + T(' définit une suite arithmétique'), ok: false, why: 'On multiplie par 2 : c’est une suite géométrique de raison 2.' },
  { lv: 1, s: 'u_n=3n-1' + T(' est arithmétique de raison 3'), ok: true, why: 'uₙ₊₁ − uₙ = 3 pour tout n.' },
  { lv: 1, s: '1+2+\\dots+10=55', ok: true, why: '10 × 11 / 2 = 55.' }
  ],
  pts: [{ lv: 1, q: 'Pour u₀ = 1 et r = 0,5 : touchez le point qui représente u₄.', p: () => [4, 3] }],
  ex: [{ lv: 1, q: '$(u_n)$ est arithmétique, $u_0=5$ et $r=-2$. Calculer $u_{10}$.', a: '$u_{10}=u_0+10r=5-20=-15$.' },
       { lv: 1, q: 'Calculer $1+2+\\dots+100$.', a: '$\\dfrac{100\\times101}{2}=5050$.' }]
},

{ id: 'geom', name: 'Suite géométrique', lv: 1, disc: 1,
  params: [{ k: 'u0', sym: 'u₀', lab: 'Premier terme u₀', min: 0.5, max: 3, step: 0.5, def: 1 },
           { k: 'q', sym: 'q', lab: 'Raison q', min: -1.5, max: 2.5, step: 0.25, def: 1.5 }],
  formula: P => (P.u0 === 1 ? '' : fT(P.u0) + '\\times ') + (P.q < 0 ? '(' + fT(P.q) + ')' : fT(P.q)) + '^n',
  fx: P => 'u_n=' + (P.u0 === 1 ? '' : fT(P.u0) + '\\times ') + (P.q < 0 ? '(' + fT(P.q) + ')' : fT(P.q)) + '^n',
  f: P => n => P.u0 * P.q ** n,
  view: { cx: 4, cy: 3, span: 10 },
  props: [
  { id: 'def', lv: 1, title: 'Définition', tex: P => ['u_{n+1}=q\\times u_n', 'u_0=' + fT(P.u0) + '\\qquad q=' + fT(P.q)], txt: () => "On passe d'un terme au suivant en multipliant toujours par la même raison q.", il: () => [{ t: 'dstep', ns: [0, 1, 2, 3], l: '×q' }] },
  { id: 'expl', lv: 1, title: 'Terme général', tex: () => ['u_n=u_0\\times q^n', 'u_n=u_p\\times q^{\\,n-p}'], txt: () => 'Illustré avec u₄ = u₀ × q⁴.', il: () => [{ t: 'h', x: [[0, 'u₀'], [4, 'u₄']] }] },
  { id: 'var', lv: 1, title: 'Sens de variation (u₀ > 0)',
    tex: P => P.q > 1 ? T('q > 1 : suite croissante') : P.q === 1 ? T('q = 1 : suite constante') : P.q > 0 ? T('0 < q < 1 : suite décroissante') : P.q === 0 ? T('q = 0 : suite nulle à partir du rang 1') : T('q < 0 : ni croissante ni décroissante (signes alternés)'),
    il: () => [{ t: 'whole' }], demo: ['Pour tout $n\\in\\mathbb{N}$ :', '=u_{n+1}-u_n=u_0\\,q^n\\,(q-1)', 'Si $q>0$ et $u_0>0$, ce nombre est du signe de $q-1$.'] },
  { id: 'som', lv: 1, title: 'Somme des termes', tex: () => ['1+q+\\dots+q^n=\\dfrac{1-q^{n+1}}{1-q}\\quad(q\\neq1)'], il: () => [{ t: 'whole' }],
    demo: ['On note $S=1+q+\\dots+q^n$. Alors $qS=q+q^2+\\dots+q^{n+1}$, et en soustrayant :', '=S-qS=1-q^{n+1}', 'd’où $S=\\dfrac{1-q^{n+1}}{1-q}$ pour $q\\neq1$.'] },
  { id: 'lim', lv: 2, title: 'Limite de qⁿ',
    tex: P => [T('si ') + 'q>1 : \\lim_{n\\to+\\infty}q^n=+\\infty', T('si ') + '-1<q<1 : \\lim_{n\\to+\\infty}q^n=0', T('si ') + 'q\\leqslant-1 : ' + T('pas de limite')],
    txt: P => P.q > 1 ? 'Ici q > 1 : uₙ tend vers +∞.' : Math.abs(P.q) < 1 ? 'Ici −1 < q < 1 : uₙ tend vers 0.' : P.q === 1 ? 'Ici q = 1 : la suite est constante.' : 'Ici q ⩽ −1 : la suite n’a pas de limite.',
    il: P => Math.abs(P.q) < 1 ? [{ t: 'whole' }, { t: 'as', y: 0 }] : [{ t: 'whole' }] }
  ],
  vf: [
  { lv: 1, s: 'u_n=2\\times3^n' + T(' est géométrique de raison 2'), ok: false, why: 'La raison est 3 ; 2 est le premier terme u₀.' },
  { lv: 1, s: '1+2+4+\\dots+2^{10}=2^{11}-1', ok: true, why: '(1 − 2¹¹)/(1 − 2) = 2¹¹ − 1.' },
  { lv: 1, s: 'q<1 \\implies (u_n)' + T(' décroissante'), ok: false, why: 'Pas si q < 0 : les termes changent de signe à chaque rang.' },
  { lv: 2, s: '\\lim_{n\\to+\\infty}0{,}9^n=0', ok: true, why: '−1 < 0,9 < 1.' }
  ],
  pts: [{ lv: 1, q: 'Pour u₀ = 1 et q = 1,5 : touchez le point qui représente u₂.', p: () => [2, 2.25] }],
  ex: [{ lv: 1, q: '$(u_n)$ est géométrique, $u_0=3$ et $q=2$. Calculer $u_5$.', a: '$u_5=3\\times2^5=96$.' },
       { lv: 1, q: 'Calculer $1+3+9+\\dots+3^6$.', a: '$\\dfrac{1-3^7}{1-3}=\\dfrac{3^7-1}{2}=1093$.' }]
},

{ id: 'recur', name: 'Suite uₙ₊₁ = f(uₙ)', lv: 1, disc: 1,
  params: [{ k: 'a', sym: 'a', lab: 'Coefficient a de f(x) = ax + b', min: -1.5, max: 1.5, step: 0.25, def: 0.5 },
           { k: 'b', sym: 'b', lab: 'Coefficient b de f(x) = ax + b', min: -2, max: 4, step: 0.5, def: 2 },
           { k: 'u0', sym: 'u₀', lab: 'Premier terme u₀', min: -2, max: 6, step: 0.5, def: 0 }],
  formula: P => lin(P.a, P.b, 'u_n'), fx: P => 'u_0=' + fT(P.u0) + ',\\ u_{n+1}=' + lin(P.a, P.b, 'u_n'),
  f: P => { const m = [P.u0]; return n => { n = Math.round(n); if (n < 0) return NaN; while (m.length <= n && m.length < 3000) m.push(P.a * m[m.length - 1] + P.b); return m[n] ?? NaN; }; },
  g: P => x => P.a * x + P.b,
  view: { cx: 4, cy: 2, span: 11 },
  props: [
  { id: 'def', lv: 1, title: 'Définition par récurrence', tex: P => ['u_{n+1}=f(u_n)' + T(' avec ') + 'f(x)=' + lin(P.a, P.b), 'u_0=' + fT(P.u0)], txt: () => "Chaque terme se calcule à partir du précédent : il faut connaître u₀.", il: () => [{ t: 'whole' }] },
  { id: 'esc', lv: 1, title: 'Représentation en escalier', tex: () => T('courbe de f, droite ') + 'y=x' + T(', puis on reporte'),
    txt: () => 'On part de u₀ sur l’axe des abscisses, on monte jusqu’à la courbe de f (on lit u₁), on revient sur la droite y = x, et on recommence.', il: () => [{ t: 'web' }] },
  { id: 'var', lv: 1, title: 'Sens de variation (ici)',
    tex: P => { const u = P.f || null, m = [P.u0]; for (let i = 0; i < 40; i++) m.push(P.a * m[i] + P.b); const d = m.slice(1).map((v, i) => v - m[i]); return d.every(x => Math.abs(x) < 1e-12) ? T('suite constante') : d.every(x => x >= -1e-12) ? T('suite croissante') : d.every(x => x <= 1e-12) ? T('suite décroissante') : T('suite ni croissante ni décroissante'); },
    txt: () => 'Méthode : étudier le signe de uₙ₊₁ − uₙ, ou faire une récurrence.', il: () => [{ t: 'whole' }] },
  { id: 'lim', lv: 2, title: 'Limite et point fixe',
    tex: P => P.a === 1 ? [T('a = 1 : suite arithmétique de raison b')] : ['\\ell=f(\\ell)\\iff\\ell=\\dfrac{b}{1-a}=' + fT(P.b / (1 - P.a)), Math.abs(P.a) < 1 ? '|a|<1' + T(' : la suite converge vers ') + '\\ell' : '|a|\\geqslant1' + T(' : la suite ne converge pas (sauf si ') + 'u_0=\\ell' + T(')')],
    txt: () => 'Si (uₙ) converge vers ℓ et f est continue, alors ℓ = f(ℓ).', il: P => P.a === 1 ? [{ t: 'whole' }] : [{ t: 'whole' }, { t: 'as', y: P.b / (1 - P.a) }] },
  { id: 'rec', lv: 2, title: 'Exemple : récurrence et convergence', tex: () => ['u_0=0\\qquad u_{n+1}=0{,}5\\,u_n+2', '0\\leqslant u_n\\leqslant u_{n+1}\\leqslant4'], txt: () => 'Avec les réglages par défaut. La suite est croissante et majorée par 4, donc elle converge, vers 4.', il: () => [{ t: 'whole' }, { t: 'as', y: 4 }],
    demo: ['On note $P_n$ la proposition : « $0\\leqslant u_n\\leqslant u_{n+1}\\leqslant4$ ».',
           '**Initialisation.** $u_0=0$ et $u_1=0{,}5\\times0+2=2$, donc $0\\leqslant u_0\\leqslant u_1\\leqslant4$. $P_0$ est vraie.',
           '**Hérédité.** Soit $k\\in\\mathbb{N}$, on suppose $P_k$ vraie, c’est-à-dire $0\\leqslant u_k\\leqslant u_{k+1}\\leqslant4$. Montrons que $P_{k+1}$ est vraie.',
           'La fonction $f:x\\mapsto0{,}5x+2$ est croissante sur $\\mathbb{R}$, donc :',
           '=f(0)\\leqslant f(u_k)\\leqslant f(u_{k+1})\\leqslant f(4)',
           'soit $2\\leqslant u_{k+1}\\leqslant u_{k+2}\\leqslant4$, et a fortiori $0\\leqslant u_{k+1}\\leqslant u_{k+2}\\leqslant4$. Donc $P_{k+1}$ est vraie.',
           '**Conclusion.** $P_0$ est vraie et $P_n$ est héréditaire, donc par récurrence, $P_n$ est vraie pour tout $n\\in\\mathbb{N}$.',
           'La suite est croissante et majorée par 4 : elle converge vers un réel $\\ell$ qui vérifie $\\ell=0{,}5\\,\\ell+2$, soit $\\ell=4$.'] }
  ],
  vf: [
  { lv: 1, s: 'u_{n+1}=f(u_n)' + T(' et ') + 'f' + T(' croissante') + '\\implies(u_n)' + T(' croissante'), ok: false, why: 'Pas forcément : la suite est alors monotone, mais son sens dépend de la comparaison entre u₀ et u₁.' },
  { lv: 2, s: '(u_n)' + T(' croissante et majorée') + '\\implies(u_n)' + T(' converge'), ok: true, why: 'C’est le théorème de convergence monotone.' },
  { lv: 2, s: '(u_n)' + T(' croissante') + '\\implies\\lim_{n\\to+\\infty}u_n=+\\infty', ok: false, why: 'Elle peut converger : uₙ = 4 − 1/(n + 1) est croissante et tend vers 4.' }
  ],
  pts: [{ lv: 1, q: 'Pour u₀ = 0 et uₙ₊₁ = 0,5 uₙ + 2 : touchez le point qui représente u₁.', p: () => [1, 2] }],
  ex: [{ lv: 1, q: '$u_0=0$ et $u_{n+1}=0{,}5\\,u_n+2$. Calculer $u_1$, $u_2$ et $u_3$.', a: '$u_1=2$, $u_2=3$, $u_3=3{,}5$.' },
       { lv: 2, q: 'Avec la même suite, on pose $v_n=u_n-4$. Montrer que $(v_n)$ est géométrique.', a: '$v_{n+1}=u_{n+1}-4=0{,}5\\,u_n-2=0{,}5\\,(u_n-4)=0{,}5\\,v_n$ : suite géométrique de raison $0{,}5$, donc $u_n=4-4\\times0{,}5^n$.' }]
},

/* ================= TERMINALE ================= */
{ id: 'puiss', name: 'Puissances xⁿ', lv: 2,
  params: [{ k: 'n', sym: 'n', lab: 'Exposant n', min: 1, max: 6, step: 1, def: 3 }],
  formula: P => P.n === 1 ? 'x' : 'x^{' + P.n + '}',
  f: P => x => x ** P.n, d: P => x => P.n * x ** (P.n - 1),
  view: { cx: 0, cy: 0.5, span: 5 },
  props: [
  { id: 'par', lv: 2, title: 'Parité', tex: P => P.n % 2 ? T('n impair : fonction impaire') : T('n pair : fonction paire'), il: P => [P.n % 2 ? { t: 'symO', x: 0.9 } : { t: 'sym', x: 0.9 }] },
  { id: 'var', lv: 2, title: 'Variations', tex: P => P.n % 2 ? T('croissante sur ') + R : [T('décroissante sur ') + ']-\\infty\\,;0]', T('croissante sur ') + '[0\\,;+\\infty['],
    tab: P => P.n % 2 ? { k: 'var', x: [minf, inf], v: [[minf, 'b'], [inf, 't']], a: ['u'] } : { k: 'var', x: [minf, '0', inf], v: [[inf, 't'], ['0', 'b'], [inf, 't']], a: ['d', 'u'] },
    il: P => P.n % 2 ? [{ t: 'br', a: -Infinity, b: Infinity }] : [{ t: 'br', a: -Infinity, b: -0.15 }, { t: 'br', a: 0.15, b: Infinity }] },
  { id: 'der', lv: 2, title: 'Dérivée', tex: P => ["(x^n)'=n\\,x^{n-1}", P.n === 1 ? "(x)'=1" : `(x^{${P.n}})'=${P.n}x^{${P.n - 1}}`.replace('x^{1}', 'x')], il: () => [{ t: 'tan', x: 1 }], anim: () => [{ t: 'sec', x: 1 }],
    demo: ['On note $P_n$ la proposition : « pour tout réel $x$, $(x^n)\'=n\\,x^{n-1}$ ».',
           '**Initialisation.** Pour $n=1$ : $(x)\'=1=1\\times x^0$. $P_1$ est vraie.',
           '**Hérédité.** Soit $k\\in\\mathbb{N}^*$, on suppose $P_k$ vraie, c’est-à-dire $(x^k)\'=k\\,x^{k-1}$. Montrons que $P_{k+1}$ est vraie.',
           "=(x^{k+1})'=(x\\times x^k)'=1\\times x^k+x\\times k\\,x^{k-1}=(k+1)\\,x^k",
           'Donc $P_{k+1}$ est vraie.',
           '**Conclusion.** $P_1$ est vraie et $P_n$ est héréditaire, donc par récurrence, $P_n$ est vraie pour tout $n\\in\\mathbb{N}^*$.'] },
  { id: 'lim', lv: 2, title: 'Limites', tex: P => ['\\lim_{x\\to+\\infty}x^n=+\\infty', '\\lim_{x\\to-\\infty}x^n=' + (P.n % 2 ? minf : inf) + T(P.n % 2 ? ' (n impair)' : ' (n pair)')],
    il: () => [{ t: 'br', a: -Infinity, b: -1.1, rev: 1 }, { t: 'br', a: 1.1, b: Infinity }], anim: () => [{ t: 'lim', from: 1, to: Infinity }, { t: 'lim', from: -1, to: -Infinity }] },
  { id: 'cc', lv: 2, title: 'Croissances comparées', tex: () => ['\\lim_{x\\to+\\infty}\\dfrac{e^x}{x^n}=+\\infty', '\\lim_{x\\to+\\infty}\\dfrac{\\ln x}{x^n}=0'],
    txt: () => "En pointillés : y = eˣ. Elle finit toujours par dépasser xⁿ (dézoomez pour le voir quand n est grand).", il: () => [{ t: 'cv', c: [{ f: Math.exp, l: 'y = eˣ' }] }] }
  ],
  vf: [
  { lv: 2, s: 'x\\mapsto x^4' + T(' est impaire'), ok: false, why: '4 est pair : x ↦ x⁴ est paire.' },
  { lv: 2, s: "(x^5)'=5x^5", ok: false, why: '(x⁵)′ = 5x⁴.' },
  { lv: 2, s: '\\lim_{x\\to-\\infty}x^3=-\\infty', ok: true, why: 'n = 3 est impair.' }
  ],
  pts: [{ lv: 2, q: 'Pour n = 3 : touchez le point de la courbe d’abscisse 1.', p: () => [1, 1] }],
  ex: [{ lv: 2, q: 'Dériver $f(x)=3x^4-2x^3$.', a: "$f'(x)=12x^3-6x^2$." },
       { lv: 2, q: 'Déterminer $\\lim\\limits_{x\\to+\\infty}\\dfrac{e^x}{x^5}$.', a: 'Croissances comparées : $+\\infty$.' }]
},

{ id: 'ln', name: 'Logarithme', lv: 2,
  params: [{ k: 'a', sym: 'a', lab: 'Point de tangence a', min: 0.25, max: 5, step: 0.25, def: 1 }],
  formula: () => '\\ln x',
  f: () => x => x > 0 ? Math.log(x) : NaN, d: () => x => 1 / x,
  view: { cx: 2.5, cy: 0.3, span: 8 },
  props: [
  { id: 'dom', lv: 2, title: 'Définition', tex: () => ['D=]0\\,;+\\infty[', 'e^{\\ln x}=x \\qquad \\ln\\left(e^x\\right)=x'],
    txt: () => 'ln est la réciproque de exp : sa courbe est la symétrique de celle de exp par rapport à la droite y = x.', il: () => [{ t: 'cv', c: [{ f: Math.exp, l: 'y = eˣ' }, { f: x => x, l: 'y = x' }] }] },
  { id: 'val', lv: 2, title: 'Valeurs remarquables', tex: () => '\\ln 1=0 \\qquad \\ln e=1', il: () => [{ t: 'pt', p: [[1, 0, '(1 ; 0)'], [Math.E, 1, '(e ; 1)']] }] },
  { id: 'der', lv: 2, title: 'Dérivée', tex: P => ["(\\ln x)'=\\dfrac{1}{x}", T('en ') + 'a=' + fT(P.a) + '\\ :\\ ' + T('pente ') + '\\dfrac{1}{a}\\approx ' + fT(1 / P.a)],
    txt: () => 'Faites varier a avec le curseur.', il: P => [{ t: 'tan', x: P.a }], anim: P => [{ t: 'sec', x: P.a }],
    demo: ['Pour tout $x>0$, $e^{\\ln x}=x$. On dérive les deux membres :', "=\\ln'(x)\\times e^{\\ln x}=1", "soit $\\ln'(x)\\times x=1$, donc $\\ln'(x)=\\dfrac1x$."] },
  { id: 'var', lv: 2, title: 'Variations', tex: () => T('strictement croissante sur ') + ']0\\,;+\\infty[',
    tab: () => ({ k: 'var', x: ['0', inf], v: [[minf, 'b'], [inf, 't']], a: ['u'], dbl: [0] }), il: () => [{ t: 'br', a: 0.05, b: Infinity }] },
  { id: 'sig', lv: 2, title: 'Signe', tex: () => ['\\ln x<0 \\iff 0<x<1', '\\ln x>0 \\iff x>1'],
    tab: () => ({ k: 'sign', x: ['0', '1', inf], s: ['-', '+'], z: [1], dbl: [0] }), il: () => [{ t: 'sign', a: 0.001, b: 1, s: '-' }, { t: 'sign', a: 1, b: Infinity, s: '+' }] },
  { id: 'rel', lv: 2, title: 'Relation fonctionnelle', tex: () => ['\\ln(ab)=\\ln a+\\ln b', '\\ln\\dfrac{a}{b}=\\ln a-\\ln b \\qquad \\ln\\left(a^n\\right)=n\\ln a'],
    txt: () => 'Illustré avec 1,5 et 2 : ln 3 = ln 1,5 + ln 2.', il: () => [{ t: 'h', x: [[1.5, 'ln 1,5'], [2, 'ln 2'], [3, 'ln 3']] }],
    demo: ['Pour $a>0$ et $b>0$ :', '=e^{\\ln a+\\ln b}=e^{\\ln a}\\times e^{\\ln b}=ab=e^{\\ln(ab)}', 'et exp est strictement croissante, donc $\\ln a+\\ln b=\\ln(ab)$.'] },
  { id: 'lim', lv: 2, title: 'Limites', tex: () => ['\\lim_{x\\to0^+}\\ln x=-\\infty', '\\lim_{x\\to+\\infty}\\ln x=+\\infty'],
    txt: () => "Asymptote verticale : l'axe des ordonnées.", il: () => [{ t: 'br', a: 0.0001, b: 0.4, rev: 1 }, { t: 'br', a: 4, b: Infinity }, { t: 'as', x: 0 }],
    anim: () => [{ t: 'lim', from: 1, to: { a: 0, s: 1 } }, { t: 'lim', from: 1, to: Infinity }] },
  { id: 'cc', lv: 2, title: 'Croissances comparées', tex: () => ['\\lim_{x\\to+\\infty}\\dfrac{\\ln x}{x}=0', '\\lim_{x\\to0^+}x\\ln x=0'],
    txt: () => "x l'emporte sur ln x. En pointillés : y = ln(x)/x.", il: () => [{ t: 'cv', c: [{ f: x => x > 0 ? Math.log(x) / x : NaN, l: 'y = ln(x)/x' }] }],
    demo: ['On pose $X=\\ln x$, donc $x=e^X$, et $\\lim\\limits_{x\\to+\\infty}\\ln x=+\\infty$, donc $X$ tend vers $+\\infty$ quand $x$ tend vers $+\\infty$ :', '=\\dfrac{\\ln x}{x}=\\dfrac{X}{e^X}=\\dfrac{1}{\\;e^X/X\\;}', 'Or $\\lim\\limits_{X\\to+\\infty}\\dfrac{e^X}{X}=+\\infty$, donc $\\lim\\limits_{x\\to+\\infty}\\dfrac{\\ln x}{x}=0$.'] },
  { id: 'ccv', lv: 2, title: 'Concavité', tex: () => T('concave sur ') + ']0\\,;+\\infty[', txt: () => 'La courbe est en dessous de ses tangentes ; en particulier ln x ⩽ x − 1.', il: () => [{ t: 'tans', xs: [0.5, 1, 2, 4] }] }
  ],
  vf: [
  { lv: 2, s: '\\ln(a+b)=\\ln a+\\ln b', ok: false, why: 'Faux : c’est ln(ab) = ln a + ln b.' },
  { lv: 2, s: '\\ln(-2)=-\\ln2', ok: false, why: 'ln n’est défini que sur ]0 ; +∞[ : ln(−2) n’existe pas.' },
  { lv: 2, s: '\\ln\\dfrac1x=-\\ln x', ok: true, why: 'ln(1/x) = ln 1 − ln x = −ln x.' },
  { lv: 2, s: '\\ln x<0 \\iff x<0', ok: false, why: 'ln x < 0 ⇔ 0 < x < 1.' }
  ],
  pts: [{ lv: 2, q: "Touchez le point où la courbe coupe l'axe des abscisses.", p: () => [1, 0] },
        { lv: 2, q: "Touchez le point de la courbe d'ordonnée 1.", p: () => [Math.E, 1] }],
  ex: [{ lv: 2, q: 'Résoudre $\\ln(2x-1)=0$.', a: 'Condition $2x-1>0$. $\\ln(2x-1)=\\ln1\\iff2x-1=1\\iff x=1$ : $S=\\{1\\}$.' },
       { lv: 2, q: 'Résoudre $\\ln x\\leqslant2$.', a: 'Sur $]0\\,;+\\infty[$, $\\ln x\\leqslant2\\iff x\\leqslant e^2$ : $S=]0\\,;e^2]$.' }]
}
];

return { FN };
})();
