/* Allure — programme de Terminale spécialité : chapitres et cartes de révision.
   Ce fichier ne contient que des données.

   Une carte :
   id (unique dans le chapitre), k (def, thm, prop, form, meth, demo, ex),
   ty : 'flash' (question / réponse, auto-évaluée), 'vf' (vrai/faux), 'qcm', 'ordre' (étapes à remettre
        dans l'ordre), 'pt' (point à placer sur le graphique)
   q : recto (texte, $...$ = maths)
   a : verso (lignes ; une ligne qui commence par "=" est une ligne de calcul centrée)
   code : code Python (facultatif)
   sc : illustration { f, view, fx, params, il, disc } (facultatif)
   Les cartes « gen » reprennent automatiquement des propriétés de contenu.js (fiches Fonctions).
*/
export default (() => {
const PI = Math.PI;
const simpson = (f, a, b, n = 400) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };

const PROG = {
  niveau: 'Terminale spécialité',
  themes: [
    { t: 'Analyse', ch: [['suites', 'Suites'], ['limites', 'Limites de fonctions'], ['continuite', 'Continuité'], ['derivation', 'Compléments sur la dérivation'], ['ln', 'Fonction logarithme'], ['trigo', 'Fonctions sinus et cosinus'], ['primitives', 'Primitives, équations différentielles'], ['integ', 'Calcul intégral']] },
    { t: 'Algèbre et géométrie', ch: [['denombrement', 'Combinatoire et dénombrement'], ['espace', 'Vecteurs, droites et plans de l’espace'], ['ortho', 'Orthogonalité et distances dans l’espace'], ['repr', 'Représentations paramétriques et équations cartésiennes']] },
    { t: 'Probabilités', ch: [['bernoulli', 'Succession d’épreuves indépendantes, schéma de Bernoulli'], ['sommes', 'Sommes de variables aléatoires'], ['concentration', 'Concentration, loi des grands nombres']] }
  ]
};

/* suites illustrées */
const rec = n => { let u = 0; for (let i = 0; i < Math.round(n); i++) u = 0.5 * u + 2; return n < 0 ? NaN : u; };
const gend = n => n < 0 ? NaN : 2 + Math.sin(1.7 * Math.round(n)) / (Math.round(n) + 1);

const CH = {

/* ======================= SUITES ======================= */
suites: { cards: [
  { id: 'rec', k: 'meth', ty: 'flash', q: 'Quelles sont les étapes d’un raisonnement par récurrence ?',
    a: ['On note $P_n$ la proposition à démontrer pour tout $n\\geqslant n_0$.', '**Initialisation**, on vérifie que $P_{n_0}$ est vraie.', '**Hérédité**, soit $k\\geqslant n_0$, on suppose $P_k$ vraie. Montrons que $P_{k+1}$ est vraie.', '**Conclusion**, $P_{n_0}$ est vraie et $P_n$ est héréditaire, donc par récurrence, $P_n$ est vraie pour tout $n\\geqslant n_0$.'] },
  { id: 'conv', k: 'def', ty: 'flash', q: 'Que signifie « la suite $(u_n)$ converge vers $\\ell$ » ?',
    a: ['Tout intervalle ouvert contenant $\\ell$ contient tous les termes de la suite à partir d’un certain rang.', 'On note $\\lim\\limits_{n\\to+\\infty}u_n=\\ell$.'],
    sc: { disc: 1, f: rec, fx: 'u_0=0,\\ u_{n+1}=0{,}5\\,u_n+2', view: { cx: 5, cy: 2.5, span: 12 }, params: [{ k: 'e', sym: 'ε', lab: 'Demi-largeur de l’intervalle', min: 0.05, max: 1.5, step: 0.05, def: 0.5 }], il: P => [{ t: 'band', y: 4, e: P.e }] } },
  { id: 'inf', k: 'def', ty: 'flash', q: 'Que signifie « la suite $(u_n)$ tend vers $+\\infty$ » ?',
    a: ['Tout intervalle $]A\\,;+\\infty[$ contient tous les termes de la suite à partir d’un certain rang.'],
    sc: { disc: 1, f: n => n < 0 ? NaN : 0.6 * 1.35 ** Math.round(n), fx: 'u_n=0{,}6\\times1{,}35^n', view: { cx: 5, cy: 5, span: 12 }, params: [{ k: 'A', sym: 'A', lab: 'Seuil A', min: 1, max: 9, step: 0.5, def: 4 }], il: P => [{ t: 'above', y: P.A }] } },
  { id: 'qn', k: 'thm', ty: 'flash', q: 'Limite de $q^n$ selon les valeurs de $q$ ?',
    a: ['Si $q>1$, $\\lim\\limits_{n\\to+\\infty}q^n=+\\infty$.', 'Si $-1<q<1$, $\\lim\\limits_{n\\to+\\infty}q^n=0$.', 'Si $q=1$, la suite est constante égale à 1.', 'Si $q\\leqslant-1$, pas de limite.'],
    sc: { fn: 'geom', il: () => [{ t: 'whole' }] } },
  { id: 'comp', k: 'thm', ty: 'flash', q: 'Énoncez le théorème de comparaison (limite infinie).',
    a: ['Si $u_n\\leqslant v_n$ à partir d’un certain rang et $\\lim\\limits_{n\\to+\\infty}u_n=+\\infty$, alors $\\lim\\limits_{n\\to+\\infty}v_n=+\\infty$.', 'De même vers $-\\infty$ avec $v_n\\leqslant u_n$.'] },
  { id: 'gend', k: 'thm', ty: 'flash', q: 'Énoncez le théorème des gendarmes.',
    a: ['Si $v_n\\leqslant u_n\\leqslant w_n$ à partir d’un certain rang et si $(v_n)$ et $(w_n)$ convergent vers la même limite $\\ell$, alors $(u_n)$ converge vers $\\ell$.', 'Par exemple, $2-\\dfrac{1}{n+1}\\leqslant2+\\dfrac{\\sin n}{n+1}\\leqslant2+\\dfrac1{n+1}$.'],
    sc: { disc: 1, f: gend, fx: 'u_n=2+\\dfrac{\\sin(1{,}7n)}{n+1}', view: { cx: 6, cy: 2, span: 14 }, il: () => [{ t: 'dseq', f: n => 2 - 1 / (n + 1), l: 'vₙ' }, { t: 'dseq', f: n => 2 + 1 / (n + 1), l: 'wₙ' }, { t: 'as', y: 2 }] } },
  { id: 'mono', k: 'thm', ty: 'flash', q: 'Énoncez le théorème de convergence monotone.',
    a: ['Toute suite croissante et majorée converge.', 'Toute suite décroissante et minorée converge.', 'Une suite croissante non majorée tend vers $+\\infty$.'],
    sc: { disc: 1, f: rec, fx: 'u_0=0,\\ u_{n+1}=0{,}5\\,u_n+2', view: { cx: 5, cy: 2.5, span: 12 }, il: () => [{ t: 'whole' }, { t: 'as', y: 4 }] } },
  { id: 'meth', k: 'meth', ty: 'flash', q: 'Comment étudier une suite définie par $u_{n+1}=f(u_n)$ ?',
    a: ['1. Par récurrence, encadrer $u_n$ et établir le sens de variation (souvent avec la croissance de $f$).', '2. Conclure par le théorème de convergence monotone.', '3. Si $f$ est continue, la limite $\\ell$ vérifie $f(\\ell)=\\ell$.'],
    sc: { fn: 'recur', il: () => [{ t: 'web' }] } },
  { id: 'q1', k: 'ex', ty: 'qcm', q: 'Déterminer $\\lim\\limits_{n\\to+\\infty}\\dfrac{2n^2-3n+1}{n^2+5}$.', opts: ['$0$', '$2$', '$+\\infty$', '$\\dfrac15$'], ok: 1, why: 'On factorise par $n^2$, $\\lim\\limits_{n\\to+\\infty}\\dfrac{2-\\frac3n+\\frac1{n^2}}{1+\\frac5{n^2}}=2$.' },
  { id: 'q2', k: 'ex', ty: 'qcm', q: 'La suite $\\left((-1)^n\\right)$ par exemple.', opts: ['converge vers 0', 'converge vers 1', 'n’a pas de limite', 'tend vers $+\\infty$'], ok: 2, why: 'Elle vaut alternativement 1 et −1.' },
  { id: 'q3', k: 'ex', ty: 'qcm', q: 'Déterminer $\\lim\\limits_{n\\to+\\infty}\\left(3-0{,}8^n\\right)$.', opts: ['$3$', '$2{,}2$', '$-\\infty$', '$0$'], ok: 0, why: '$-1<0{,}8<1$ donc $\\lim\\limits_{n\\to+\\infty}0{,}8^n=0$, donc la limite vaut $3$.' },
  { id: 'v1', k: 'ex', ty: 'vf', s: '(u_n)\\text{ croissante}\\implies\\lim_{n\\to+\\infty}u_n=+\\infty', ok: false, why: 'Elle peut converger, par exemple $u_n=4-\\frac1{n+1}$.' },
  { id: 'v2', k: 'ex', ty: 'vf', s: '(u_n)\\text{ croissante et majorée par }4\\implies\\lim_{n\\to+\\infty}u_n=4', ok: false, why: 'Elle converge, mais vers une limite $\\ell\\leqslant4$ qui n’est pas forcément 4.' },
  { id: 'v3', k: 'ex', ty: 'vf', s: '\\lim_{n\\to+\\infty}u_n=+\\infty\\implies(u_n)\\text{ croissante}', ok: false, why: '$u_n=n+2(-1)^n$ tend vers $+\\infty$ sans être croissante.' },
  { id: 'p1', k: 'ex', ty: 'pt', q: 'Touchez le point qui représente $u_3$ pour $u_0=0$ et $u_{n+1}=0{,}5\\,u_n+2$.', p: [3, 3.5],
    sc: { disc: 1, f: rec, fx: 'u_0=0,\\ u_{n+1}=0{,}5\\,u_n+2', view: { cx: 4, cy: 2.5, span: 10 }, il: () => [] } }
], gen: [{ fn: 'recur', props: ['rec'] }] },

/* ======================= LIMITES ======================= */
limites: { cards: [
  { id: 'asyH', k: 'def', ty: 'flash', q: 'Quand dit-on que la droite $y=\\ell$ est asymptote horizontale à $\\mathcal{C}_f$ en $+\\infty$ ?',
    a: ['Lorsque $\\lim\\limits_{x\\to+\\infty}f(x)=\\ell$.'], sc: { f: x => 2 - Math.exp(-x), fx: 'f(x)=2-e^{-x}', view: { cx: 2, cy: 1, span: 9 }, il: () => [{ t: 'as', y: 2 }, { t: 'br', a: 2, b: Infinity }] } },
  { id: 'asyV', k: 'def', ty: 'flash', q: 'Quand dit-on que la droite $x=a$ est asymptote verticale à $\\mathcal{C}_f$ ?',
    a: ['Lorsque la limite de $f$ en $a$ (à gauche ou à droite) est infinie.'], sc: { fn: 'inverse', il: () => [{ t: 'as', x: 0 }, { t: 'br', a: 0.001, b: 0.35, rev: 1 }, { t: 'br', a: -0.35, b: -0.001 }] } },
  { id: 'fi', k: 'form', ty: 'flash', q: 'Quelles sont les quatre formes indéterminées ?',
    a: ['=\\infty-\\infty\\qquad0\\times\\infty\\qquad\\dfrac{\\infty}{\\infty}\\qquad\\dfrac00', 'Il faut alors transformer l’expression, factoriser, développer, simplifier…'] },
  { id: 'fact', k: 'meth', ty: 'flash', q: 'Comment lever l’indétermination pour un polynôme ou un quotient en $\\pm\\infty$ ?',
    a: ['On factorise par le terme de plus haut degré.', '=x^3-5x^2+1=x^3\\left(1-\\dfrac5x+\\dfrac1{x^3}\\right)', 'Or $\\lim\\limits_{x\\to+\\infty}x^3=+\\infty$ et $\\lim\\limits_{x\\to+\\infty}\\left(1-\\dfrac5x+\\dfrac1{x^3}\\right)=1$, donc $\\lim\\limits_{x\\to+\\infty}(x^3-5x^2+1)=+\\infty$.'] },
  { id: 'cc', k: 'thm', ty: 'flash', q: 'Croissances comparées, que valent $\\lim\\limits_{x\\to+\\infty}\\dfrac{e^x}{x^n}$ et $\\lim\\limits_{x\\to+\\infty}\\dfrac{\\ln x}{x^n}$ ?',
    a: ['=\\lim_{x\\to+\\infty}\\dfrac{e^x}{x^n}=+\\infty\\qquad\\lim_{x\\to+\\infty}\\dfrac{\\ln x}{x^n}=0', 'En $-\\infty$, $\\lim\\limits_{x\\to-\\infty}x^ne^x=0$ et en $0^+$, $\\lim\\limits_{x\\to0^+}x^n\\ln x=0$.', '« L’exponentielle l’emporte sur les puissances, qui l’emportent sur le logarithme. »'],
    sc: { fn: 'puiss', il: () => [{ t: 'cv', c: [{ f: Math.exp, l: 'y = eˣ' }, { f: x => x > 0 ? Math.log(x) : NaN, l: 'y = ln x' }] }] } },
  { id: 'comp', k: 'thm', ty: 'flash', q: 'Énoncez le théorème sur la limite d’une fonction composée.',
    a: ['Si $\\lim\\limits_{x\\to a}u(x)=b$ et $\\lim\\limits_{X\\to b}v(X)=c$, alors $\\lim\\limits_{x\\to a}v\\big(u(x)\\big)=c$.', 'Par exemple, $\\lim\\limits_{x\\to+\\infty}-x^2=-\\infty$ et $\\lim\\limits_{X\\to-\\infty}e^X=0$, donc $\\lim\\limits_{x\\to+\\infty}e^{-x^2}=0$.'],
    sc: { f: x => Math.exp(-x * x), fx: 'f(x)=e^{-x^2}', view: { cx: 0, cy: 0.5, span: 7 }, il: () => [{ t: 'as', y: 0 }, { t: 'br', a: 1.3, b: Infinity }, { t: 'br', a: -Infinity, b: -1.3, rev: 1 }] } },
  { id: 'gend', k: 'thm', ty: 'flash', q: 'Énoncez le théorème des gendarmes pour les fonctions, et un exemple.',
    a: ['Si $g(x)\\leqslant f(x)\\leqslant h(x)$ pour $x$ assez grand et $\\lim\\limits_{x\\to+\\infty}g(x)=\\lim\\limits_{x\\to+\\infty}h(x)=\\ell$, alors $\\lim\\limits_{x\\to+\\infty}f(x)=\\ell$.', 'Par exemple, $-\\dfrac1x\\leqslant\\dfrac{\\sin x}{x}\\leqslant\\dfrac1x$ pour $x>0$, donc $\\lim\\limits_{x\\to+\\infty}\\dfrac{\\sin x}{x}=0$.'],
    sc: { f: x => x === 0 ? 1 : Math.sin(x) / x, fx: 'f(x)=\\dfrac{\\sin x}{x}', view: { cx: 4.5, cy: 0, span: 9 }, il: () => [{ t: 'cv', c: [{ f: x => x > 0 ? 1 / x : NaN, l: 'y = 1/x' }, { f: x => x > 0 ? -1 / x : NaN, l: 'y = −1/x' }] }] } },
  { id: 'q1', k: 'ex', ty: 'qcm', q: 'Déterminer $\\lim\\limits_{x\\to+\\infty}\\left(x^2-3x\\right)$.', opts: ['$-\\infty$', '$0$', '$+\\infty$', 'on ne peut pas conclure'], ok: 2, why: '$x^2-3x=x^2\\left(1-\\frac3x\\right)$, produit de limites $+\\infty\\times1$.' },
  { id: 'q2', k: 'ex', ty: 'qcm', q: 'Déterminer $\\lim\\limits_{x\\to+\\infty}\\dfrac{e^x}{x^3}$.', opts: ['$0$', '$1$', '$+\\infty$', '$3$'], ok: 2, why: 'Croissances comparées.' },
  { id: 'q3', k: 'ex', ty: 'qcm', q: 'Déterminer $\\lim\\limits_{x\\to0^-}\\dfrac{1}{x}$.', opts: ['$0$', '$+\\infty$', '$-\\infty$', 'pas de limite'], ok: 2, why: 'À gauche de 0, $x<0$ et $\\lim\\limits_{x\\to0^-}\\dfrac1x=-\\infty$.' },
  { id: 'v1', k: 'ex', ty: 'vf', s: '\\lim f=\\lim g=+\\infty\\implies\\lim\\dfrac fg=1', ok: false, why: 'Forme indéterminée, avec $f(x)=x^2$ et $g(x)=x$, le quotient tend vers $+\\infty$.' },
  { id: 'v2', k: 'ex', ty: 'vf', s: '\\lim_{x\\to+\\infty}x\\,e^{-x}=0', ok: true, why: '$x\\,e^{-x}=\\dfrac{x}{e^x}$ et $\\lim\\limits_{x\\to+\\infty}\\dfrac{e^x}{x}=+\\infty$, donc $\\lim\\limits_{x\\to+\\infty}x\\,e^{-x}=0$.' },
  { id: 'v3', k: 'ex', ty: 'vf', s: '\\lim_{x\\to+\\infty}f(x)=2\\implies f(x)<2\\text{ pour }x\\text{ assez grand}', ok: false, why: '$f$ peut s’approcher de 2 par au-dessus, ou osciller autour, comme $2+\\frac{\\sin x}{x}$.' }
] },

/* ======================= CONTINUITÉ ======================= */
continuite: { cards: [
  { id: 'def', k: 'def', ty: 'flash', q: 'Quand dit-on qu’une fonction $f$ est continue en $a$ ?',
    a: ['Lorsque $\\lim\\limits_{x\\to a}f(x)=f(a)$.', 'Graphiquement, la courbe se trace « sans lever le crayon ». Ci-contre, la partie entière n’est pas continue aux entiers.'],
    sc: { f: x => { const fr = x - Math.floor(x); return fr < 0.003 ? NaN : Math.floor(x); }, fx: 'f(x)=\\lfloor x\\rfloor', view: { cx: 0.5, cy: 0.5, span: 8 }, il: () => [{ t: 'pt', p: [[1, 1, ''], [2, 2, ''], [0, 0, ''], [-1, -1, '']] }] } },
  { id: 'der', k: 'thm', ty: 'flash', q: 'Quel lien entre dérivabilité et continuité ?',
    a: ['Toute fonction dérivable sur un intervalle est continue sur cet intervalle.', 'La réciproque est fausse, $x\\mapsto|x|$ est continue en 0 mais pas dérivable en 0.'],
    sc: { f: Math.abs, fx: 'f(x)=|x|', view: { cx: 0, cy: 1, span: 7 }, il: () => [{ t: 'pt', p: [[0, 0, 'pointe en O']] }] } },
  { id: 'tvi', k: 'thm', ty: 'flash', q: 'Énoncez le théorème des valeurs intermédiaires.',
    a: ['Si $f$ est continue sur $[a\\,;b]$, alors pour tout réel $k$ compris entre $f(a)$ et $f(b)$, l’équation $f(x)=k$ admet au moins une solution dans $[a\\,;b]$.'],
    sc: { f: x => x ** 3 - x - 1, fx: 'f(x)=x^3-x-1', view: { cx: 1.2, cy: 0, span: 6 }, il: () => [{ t: 'tvi', a: 1, b: 2, k: 0, n: 0 }] } },
  { id: 'cor', k: 'thm', ty: 'flash', q: 'Énoncez le corollaire du TVI (fonction strictement monotone).',
    a: ['Si $f$ est continue et strictement monotone sur $[a\\,;b]$, alors pour tout $k$ compris entre $f(a)$ et $f(b)$, l’équation $f(x)=k$ admet une unique solution dans $[a\\,;b]$.', 'Le résultat s’étend aux intervalles ouverts en utilisant les limites aux bornes.'] },
  { id: 'dicho', k: 'meth', ty: 'flash', q: 'Comment encadrer la solution de $f(x)=0$ par dichotomie ?',
    a: ['On coupe l’intervalle en deux, on garde la moitié où $f$ change de signe, et on recommence. L’amplitude est divisée par 2 à chaque étape. Faites varier le nombre d’étapes.'],
    code: 'def dichotomie(f, a, b, e):\n    while b - a > e:\n        m = (a + b) / 2\n        if f(a) * f(m) <= 0:\n            b = m\n        else:\n            a = m\n    return a, b',
    sc: { f: x => x ** 3 - x - 1, fx: 'f(x)=x^3-x-1', view: { cx: 1.5, cy: 0, span: 3 }, params: [{ k: 'n', sym: 'n', lab: 'Nombre d’étapes', min: 0, max: 10, step: 1, def: 2 }], il: P => [{ t: 'tvi', a: 1, b: 2, k: 0, n: P.n }] } },
  { id: 'pf', k: 'thm', ty: 'flash', q: 'Si $u_{n+1}=f(u_n)$ et $(u_n)$ converge vers $\\ell$, que peut-on dire de $\\ell$ ?',
    a: ['Si $f$ est continue en $\\ell$, alors $f(\\ell)=\\ell$, donc $\\ell$ est un point fixe de $f$.'], sc: { fn: 'recur', il: () => [{ t: 'web' }] } },
  { id: 'q1', k: 'ex', ty: 'qcm', q: 'Combien de solutions l’équation $x^3+x-1=0$ admet-elle sur $\\mathbb{R}$ ?', opts: ['aucune', 'une seule', 'deux', 'trois'], ok: 1, why: 'La fonction est continue, strictement croissante ($3x^2+1>0$), de limites $-\\infty$ et $+\\infty$, donc une unique solution.' },
  { id: 'v1', k: 'ex', ty: 'vf', s: 'f\\text{ continue sur }[a\\,;b]\\text{ et }f(a)f(b)<0\\implies f\\text{ s’annule exactement une fois}', ok: false, why: 'Au moins une fois. « Exactement une fois » demande en plus la stricte monotonie.' },
  { id: 'v2', k: 'ex', ty: 'vf', s: 'f\\text{ continue en }a\\implies f\\text{ dérivable en }a', ok: false, why: '$|x|$ est continue en 0 sans y être dérivable.' },
  { id: 'p1', k: 'ex', ty: 'pt', q: 'Touchez (à peu près) la solution de $x^3-x-1=0$.', p: [1.3247, 0],
    sc: { f: x => x ** 3 - x - 1, fx: 'f(x)=x^3-x-1', view: { cx: 1, cy: 0, span: 5 }, il: () => [] } }
] },

/* ======================= LOGARITHME ======================= */
ln: { cards: [
  { id: 'eq', k: 'meth', ty: 'flash', q: 'Comment résoudre une équation $\\ln\\big(u(x)\\big)=\\ln\\big(v(x)\\big)$ ?',
    a: ['1. Conditions d’existence, $u(x)>0$ et $v(x)>0$.', '2. Comme $\\ln$ est strictement croissante, $u(x)=v(x)$.', '3. On ne garde que les solutions qui vérifient les conditions.'] },
  { id: 'eqk', k: 'meth', ty: 'flash', q: 'Comment résoudre $e^x=k$ et $\\ln x=k$ ?',
    a: ['$e^x=k$ a pour solution $x=\\ln k$ si $k>0$, aucune solution si $k\\leqslant0$.', '$\\ln x=k$ a pour unique solution $x=e^k$ (pour tout réel $k$).'], sc: { fn: 'ln', il: () => [{ t: 'cv', c: [{ f: Math.exp, l: 'y = eˣ' }, { f: x => x, l: 'y = x' }] }] } },
  { id: 'dlnu', k: 'form', ty: 'flash', q: 'Dérivée de $\\ln\\big(u(x)\\big)$ ?', a: ['=\\big(\\ln u\\big)\'=\\dfrac{u\'}{u}\\quad(u>0)', 'Par exemple, $\\big(\\ln(x^2+1)\\big)\'=\\dfrac{2x}{x^2+1}$.'] },
  { id: 'ordre', k: 'demo', ty: 'ordre', q: 'Remettez dans l’ordre la démonstration de $\\ln(ab)=\\ln a+\\ln b$ (pour $a>0$, $b>0$).',
    steps: ['Par définition, $e^{\\ln a}=a$ et $e^{\\ln b}=b$.', 'Donc $e^{\\ln a+\\ln b}=e^{\\ln a}\\times e^{\\ln b}=ab$.', 'Par ailleurs, $e^{\\ln(ab)}=ab$.', 'Ainsi $e^{\\ln a+\\ln b}=e^{\\ln(ab)}$, et comme exp est strictement croissante, $\\ln a+\\ln b=\\ln(ab)$.'] },
  { id: 'q1', k: 'ex', ty: 'qcm', q: 'Simplifier $\\ln8-\\ln2$.', opts: ['$\\ln6$', '$\\ln4$', '$4$', '$\\ln16$'], ok: 1, why: '$\\ln8-\\ln2=\\ln\\frac82=\\ln4$ (soit $2\\ln2$).' },
  { id: 'q2', k: 'ex', ty: 'qcm', q: 'Résoudre $\\ln x=2$.', opts: ['$x=2e$', '$x=e^2$', '$x=\\ln2$', '$x=\\sqrt e$'], ok: 1, why: '$\\ln x=2\\iff x=e^2$.' },
  { id: 'q3', k: 'ex', ty: 'qcm', q: 'Plus petit entier $n$ tel que $0{,}5^n<0{,}01$ ?', opts: ['$n=6$', '$n=7$', '$n=8$', '$n=10$'], ok: 1, why: '$n>\\dfrac{\\ln0{,}01}{\\ln0{,}5}\\approx6{,}64$ (on divise par $\\ln0{,}5<0$, le sens change), donc $n=7$.' }
], gen: [{ fn: 'ln', props: 'all', vf: 1, pts: 1 }] },

/* ======================= CALCUL INTÉGRAL ======================= */
integ: { cards: [
  { id: 'def', k: 'def', ty: 'flash', q: 'Pour $f$ continue et positive sur $[a\\,;b]$, que représente $\\displaystyle\\int_a^b f(x)\\,\\mathrm dx$ ?',
    a: ['L’aire, en unités d’aire, du domaine compris entre la courbe, l’axe des abscisses et les droites $x=a$ et $x=b$.'],
    sc: { f: x => 0.3 * x * x + 0.5, fx: 'f(x)=0{,}3x^2+0{,}5', view: { cx: 1.5, cy: 1.2, span: 6 }, il: () => [{ t: 'area', a: 0, b: 2 }] } },
  { id: 'riem', k: 'meth', ty: 'flash', q: 'Comment approcher une intégrale par la méthode des rectangles ?',
    a: ['On découpe $[a\\,;b]$ en $n$ intervalles de largeur $h=\\dfrac{b-a}{n}$ et on additionne les aires des rectangles. Plus $n$ est grand, meilleure est l’approximation, faites varier $n$.'],
    code: 'def rectangles(f, a, b, n):\n    h = (b - a) / n\n    s = 0\n    for k in range(n):\n        s = s + f(a + k * h) * h\n    return s',
    sc: { f: x => 0.3 * x * x + 0.5, fx: 'f(x)=0{,}3x^2+0{,}5', view: { cx: 1.5, cy: 1.2, span: 6 }, params: [{ k: 'n', sym: 'n', lab: 'Nombre de rectangles', min: 1, max: 60, step: 1, def: 4 }], il: P => [{ t: 'riemann', a: 0, b: 2, n: P.n }] } },
  { id: 'prim', k: 'thm', ty: 'flash', q: 'Comment calcule-t-on $\\displaystyle\\int_a^b f(x)\\,\\mathrm dx$ à l’aide d’une primitive ?',
    a: ['=\\int_a^b f(x)\\,\\mathrm dx=\\Big[F(x)\\Big]_a^b=F(b)-F(a)', 'où $F$ est une primitive de $f$ sur $[a\\,;b]$. Par exemple, $\\displaystyle\\int_0^2(0{,}3x^2+0{,}5)\\,\\mathrm dx=\\Big[0{,}1x^3+0{,}5x\\Big]_0^2=1{,}8$.'],
    sc: { f: x => 0.3 * x * x + 0.5, fx: 'f(x)=0{,}3x^2+0{,}5', view: { cx: 1.5, cy: 1.2, span: 6 }, il: () => [{ t: 'area', a: 0, b: 2 }] } },
  { id: 'chasles', k: 'prop', ty: 'flash', q: 'Énoncez la relation de Chasles pour les intégrales.',
    a: ['=\\int_a^b f(x)\\,\\mathrm dx=\\int_a^c f(x)\\,\\mathrm dx+\\int_c^b f(x)\\,\\mathrm dx'],
    sc: { f: x => 0.3 * x * x + 0.5, fx: 'f(x)=0{,}3x^2+0{,}5', view: { cx: 1.5, cy: 1.2, span: 6 }, params: [{ k: 'c', sym: 'c', lab: 'Point de découpe c', min: 0.25, max: 1.75, step: 0.25, def: 1 }], il: P => [{ t: 'area', a: 0, b: P.c }, { t: 'area', a: P.c, b: 2, alt: 1 }] } },
  { id: 'lin', k: 'prop', ty: 'flash', q: 'Linéarité, positivité et croissance de l’intégrale ?',
    a: ['=\\int_a^b\\big(\\alpha f+\\beta g\\big)=\\alpha\\int_a^b f+\\beta\\int_a^b g', 'Si $f\\geqslant0$ sur $[a\\,;b]$ ($a\\leqslant b$), alors $\\displaystyle\\int_a^b f\\geqslant0$.', 'Si $f\\leqslant g$ sur $[a\\,;b]$, alors $\\displaystyle\\int_a^b f\\leqslant\\int_a^b g$.'] },
  { id: 'signe', k: 'prop', ty: 'flash', q: 'Que se passe-t-il si $f$ change de signe sur $[a\\,;b]$ ?',
    a: ['L’intégrale est une aire algébrique, les parties sous l’axe comptent négativement.', 'Ci-contre, $\\displaystyle\\int_0^{2\\pi}\\sin x\\,\\mathrm dx=0$.'],
    sc: { f: Math.sin, fx: 'f(x)=\\sin x', view: { cx: 3.2, cy: 0, span: 8 }, il: () => [{ t: 'area', a: 0, b: 2 * PI }] } },
  { id: 'moy', k: 'def', ty: 'flash', q: 'Définition de la valeur moyenne de $f$ sur $[a\\,;b]$ ?',
    a: ['=\\mu=\\dfrac{1}{b-a}\\int_a^b f(x)\\,\\mathrm dx', 'Le rectangle de hauteur $\\mu$ a la même aire que le domaine sous la courbe.'],
    sc: { f: x => 0.3 * x * x + 0.5, fx: 'f(x)=0{,}3x^2+0{,}5', view: { cx: 1.5, cy: 1.2, span: 6 }, il: () => [{ t: 'mean', a: 0, b: 2 }] } },
  { id: 'ipp', k: 'form', ty: 'flash', q: 'Formule d’intégration par parties ?',
    a: ['=\\int_a^b u(x)\\,v\'(x)\\,\\mathrm dx=\\Big[u(x)\\,v(x)\\Big]_a^b-\\int_a^b u\'(x)\\,v(x)\\,\\mathrm dx', 'Par exemple, $\\displaystyle\\int_0^1x\\,e^x\\,\\mathrm dx=\\Big[x\\,e^x\\Big]_0^1-\\int_0^1e^x\\,\\mathrm dx=e-(e-1)=1$.'] },
  { id: 'q1', k: 'ex', ty: 'qcm', q: 'Calculer $\\displaystyle\\int_0^1x^2\\,\\mathrm dx$.', opts: ['$\\dfrac12$', '$\\dfrac13$', '$1$', '$\\dfrac23$'], ok: 1, why: '$\\Big[\\frac{x^3}{3}\\Big]_0^1=\\frac13$.' },
  { id: 'q2', k: 'ex', ty: 'qcm', q: 'Calculer $\\displaystyle\\int_1^e\\frac1x\\,\\mathrm dx$.', opts: ['$0$', '$1$', '$e$', '$e-1$'], ok: 1, why: '$\\Big[\\ln x\\Big]_1^e=\\ln e-\\ln1=1$.' },
  { id: 'q3', k: 'ex', ty: 'qcm', q: 'Valeur moyenne de $x\\mapsto2x$ sur $[0\\,;3]$ ?', opts: ['$3$', '$6$', '$9$', '$\\dfrac32$'], ok: 0, why: '$\\frac13\\displaystyle\\int_0^3 2x\\,\\mathrm dx=\\frac13\\times9=3$.' },
  { id: 'v1', k: 'ex', ty: 'vf', s: '\\int_a^b f(x)g(x)\\,\\mathrm dx=\\int_a^b f(x)\\,\\mathrm dx\\times\\int_a^b g(x)\\,\\mathrm dx', ok: false, why: 'Faux en général, par exemple $\\int_0^1x\\cdot x\\,\\mathrm dx=\\frac13$ mais $\\left(\\int_0^1x\\,\\mathrm dx\\right)^2=\\frac14$.' },
  { id: 'v2', k: 'ex', ty: 'vf', s: '\\int_0^{\\pi}\\sin x\\,\\mathrm dx=2', ok: true, why: '$\\Big[-\\cos x\\Big]_0^\\pi=1+1=2$.' }
] }
};

return { PROG, CH, simpson };
})();
