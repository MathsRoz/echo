/* Tableaux de signes et de variations. */
import { K } from '../util.js';

/* ---------- tableaux ---------- */
let TVN = 0;
export function tab(t, o) {
  const n = t.x.length,
    cols = [],
    dbl = t.dbl || [];
  for (let i = 0; i < n; i++) {
    cols.push(['n', i]);
    if (i < n - 1) cols.push(['g', i]);
  }
  const arrow = a => {
    const id = 'tva' + ++TVN,
      u = a === 'u';
    return `<svg class="tvar" aria-hidden="true"><defs><marker id="${id}" viewBox="0 0 12 10" refX="10.5" refY="5" markerWidth="6" markerHeight="5" markerUnits="strokeWidth" orient="auto"><path d="M0 0L12 5L0 10L3.2 5z" fill="currentColor"/></marker></defs><line x1="12%" y1="${u ? 84 : 16}%" x2="88%" y2="${u ? 16 : 84}%" stroke="currentColor" stroke-width="2" stroke-linecap="round" marker-end="url(#${id})"/></svg><span class="sr">${u ? 'croissante' : 'décroissante'}</span>`;
  };
  let h =
    `<div class="c lab">${K('x')}</div>` +
    cols
      .map(([k, i]) => (k === 'n' ? `<div class="c">${K(t.x[i])}</div>` : '<div class="c"></div>'))
      .join('');
  h += `<div class="c lab r2">${K(t.k === 'var' ? 'f' : 'f(x)')}</div>`;
  h += cols
    .map(([k, i]) => {
      const first = k === 'n' && i === 0 && dbl.includes(0) ? ' dbl' : '',
        mid = k === 'n' && i > 0 && i < n - 1 && dbl.includes(i);
      if (t.k === 'var') {
        if (k === 'n') {
          const v = t.v[i];
          if (v.l)
            return `<div class="c r2 split"><span class="${v.l[1]}">${v.l[0] ? K(v.l[0]) : ''}</span><i class="vb"></i><span class="${v.r[1]}">${v.r[0] ? K(v.r[0]) : ''}</span></div>`;
          return `<div class="c r2 ${v[1]}${first}">${v[0] ? K(v[0]) : ''}</div>`;
        }
        if (o && o.inter) {
          const a = o.ans[i];
          return `<button class="c r2 ar${o.show ? (a === t.a[i] ? ' good' : ' bad') : ''}" data-ai="${i}" aria-label="Flèche ${i + 1}">${o.show ? arrow(t.a[i]) : a ? arrow(a) : '?'}</button>`;
        }
        return `<div class="c r2 ar">${arrow(t.a[i])}</div>`;
      }
      if (k === 'n')
        return mid
          ? `<div class="c r2 split"><i class="vb"></i></div>`
          : `<div class="c r2${first}">${t.z.includes(i) ? K('0') : ''}</div>`;
      return `<div class="c r2 ${t.s[i] === '+' ? 'sp' : 'sm'}">${K(t.s[i])}</div>`;
    })
    .join('');
  const tpl =
    '2.8em ' +
    cols
      .map(([k]) =>
        k === 'n' ? 'auto' : t.k === 'var' ? 'minmax(4.6em,1fr)' : 'minmax(2.6em,1fr)',
      )
      .join(' ');
  return `<div class="tv" style="grid-template-columns:${tpl};grid-template-rows:auto ${t.k === 'var' ? '5.4em' : '2.4em'}">${h}</div>`;
}
