/* Utilitaires : échappement HTML, rendu KaTeX, formats de nombres, dates, DOM. */
import katex from 'katex';
import { figure } from './figures.js';

export const PI = Math.PI;

/* flèches de l'app : retour (avec tige), avant et après (chevrons) */
const flecheH = d =>
  `<svg class="fle" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
export const RETOUR = flecheH('M20 12H5M11 5.5L4.5 12l6.5 6.5');
export const AVANT = flecheH('M15 5l-7 7 7 7');
export const APRES = flecheH('M9 5l7 7-7 7');
/* ---------- utilitaires ---------- */
export const esc = s =>
  String(s).replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const MAC = {
  '\\R': '\\mathbb{R}',
  '\\N': '\\mathbb{N}',
  '\\Z': '\\mathbb{Z}',
  '\\e': '\\mathrm{e}',
  '\\E': '\\mathrm{E}',
  '\\V': '\\mathrm{V}',
  '\\Card': '\\mathrm{Card}',
  '\\vect': '\\overrightarrow{#1}',
  '\\norme': '\\left\\|#1\\right\\|',
  '\\prodscal': '\\overrightarrow{#1}\\cdot\\overrightarrow{#2}',
  '\\intervalleff': '\\left[#1\\,;#2\\right]',
  '\\intervallefo': '\\left[#1\\,;#2\\right[',
  '\\intervalleoo': '\\left]#1\\,;#2\\right[',
  '\\intervalleof': '\\left]#1\\,;#2\\right]',
  '\\vcoord': '\\begin{pmatrix}#1\\end{pmatrix}',
  '\\pp': '\\left(#1\\right)',
  '\\ijk': '\\left(\\vec{\\imath},\\vec{\\jmath},\\vec{k}\\right)',
  '\\Oijk': '\\left(O\\,;\\vec{\\imath},\\vec{\\jmath},\\vec{k}\\right)',
  '\\droite': '(#1)',
  '\\donc': '\\text{ donc }',
  '\\et': '\\text{ et }',
  '\\ou': '\\text{ ou }',
  '\\car': '\\text{ car }',
  '\\avec': '\\text{ avec }',
  '\\cad': '\\text{ c’est-à-dire }',
  '\\pv': '\\,;\\,',
  '\\bm': '\\boldsymbol{#1}',
  '\\mtc': '\\mathcal{#1}',
  '\\Coord': '\\begin{pmatrix}#1\\\\#2\\end{pmatrix}',
  '\\Noeud': '#1',
  '\\py': '\\texttt{#1}',
  '\\Oij': '\\left(O\\,;\\vec{\\imath},\\vec{\\jmath}\\right)',
  '\\ij': '\\left(\\vec{\\imath},\\vec{\\jmath}\\right)',
};
export const K = (s, d) => {
  s = String(s).replace(/\\lim(?!its)_/g, '\\lim\\limits_');
  try {
    return katex.renderToString(s, {
      throwOnError: false,
      strict: false,
      displayMode: !!d,
      macros: { ...MAC },
    });
  } catch (e) {
    return esc(s);
  }
};
export const mixed = s =>
  s
    .split(/(?<!\\)\$/)
    .map((p, i) =>
      i % 2
        ? K(p)
        : esc(p)
            .replace(/`([^`]+)`/g, (m, c) => '<code>' + c.replace(/\*/g, '&#42;') + '</code>')
            .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'),
    )
    .join('');
/* une ligne de réponse : « = » calcul centré, « ``` » code, « § » encadré,
   « !nom légende » figure du dossier src/donnees/figures/,
   « !!nom légende » figure montrée dès la question */
export const desQ = l => l.startsWith('!!');
export const lineH = l => {
  if (l.startsWith('```')) return `<pre class="code">${esc(l.slice(3))}</pre>`;
  if (l[0] === '§') return `<div class="rp">${lineH(l.slice(1))}</div>`;
  if (l === '…') return '<p class="blank">…………</p>';
  const m = l.match(/^!!?([\w-]+)\s*(.*)$/);
  if (m) {
    const f = figure(m[1]);
    return `<figure class="figc">${f || `<p class="figko">Figure introuvable, ${esc(m[1])}</p>`}${m[2] ? `<figcaption>${mixed(m[2])}</figcaption>` : ''}</figure>`;
  }
  return l[0] === '='
    ? `<div class="dm">${K(l.slice(1), 1)}</div>`
    : `<p class="dl">${mixed(l)}</p>`;
};
export const fmt = v =>
  String(Math.round(v * 100) / 100)
    .replace('.', ',')
    .replace('-', '−');
export const fmtN = v =>
  isFinite(v)
    ? (Math.abs(v) < 1e-9
        ? '0'
        : v.toLocaleString('fr-FR', { maximumSignificantDigits: 4 })
      ).replace('-', '−')
    : '—';
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
export const fmtPi = t => {
  const k = Math.round(t / (PI / 12));
  if (!k) return '0';
  const g = gcd(k, 12),
    n = k / g,
    d = 12 / g;
  return (
    (n === 1 ? '' : n === -1 ? '−' : String(n).replace('-', '−')) + 'π' + (d === 1 ? '' : '/' + d)
  );
};
export const piLab = v => {
  const k = Math.round(v / (PI / 2));
  if (!k) return '0';
  if (k % 2 === 0) {
    const m = k / 2;
    return (m === 1 ? '' : m === -1 ? '−' : fmt(m)) + 'π';
  }
  return (k === 1 ? '' : k === -1 ? '−' : fmt(k)) + 'π/2';
};
export const fmtP = (p, v) => (p.choice ? p.choice[v] : p.pi ? fmtPi(v) : fmt(v));
export const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const defP = F => Object.fromEntries(F.params.map(p => [p.k, p.def]));
export const today = () => {
  const d = new Date();
  return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5);
};
export const shuffle = a => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const $ = id => document.getElementById(id);
export const setHash = h => {
  try {
    history.replaceState(null, '', '#' + h);
  } catch (e) {}
};
/* animations désactivées si l'utilisateur préfère moins de mouvement */
export const calme = () =>
  matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate;
