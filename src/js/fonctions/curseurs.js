/* Sous le graphique d'une carte : formule de la courbe, curseurs et bouton pour recentrer. */
import { S, cur } from '../etat.js';
import { $, K, esc, fmtP } from '../util.js';
import { draw } from './graphique.js';

export function renderFx() {
  const F = cur();
  if (!F) return;
  const P = S.p[F.id],
    t = F.fx ? F.fx(P) : 'f(x)=' + F.formula(P);
  $('fx').innerHTML = t ? K(t) : '';
  $('fx').style.visibility = !t ? 'hidden' : '';
}
export function renderParam() {
  const F = cur(),
    box = $('param');
  if (!F) {
    box.hidden = true;
    return;
  }
  const ps = F.params;
  box.hidden = !ps.length || (S.top === 'today' && S.ses && S.ses.phase === 'ask');
  if (!ps.length) return;
  const p = ps.find(q => q.k === S.pk[F.id]) || ps[0],
    v = S.p[F.id][p.k];
  const left =
    ps.length > 1
      ? `<div class="pks">${ps.map(q => `<button data-pk="${q.k}" aria-pressed="${q.k === p.k}" title="${esc(q.lab)}" aria-label="${esc(q.lab)}">${esc(q.sym)}</button>`).join('')}</div>`
      : `<span class="pl">${esc(p.lab)}</span>`;
  const ctl = p.choice
    ? `<div class="chs">${p.choice.map((c, i) => `<button data-ch="${i}" aria-pressed="${i === v}">${esc(c)}</button>`).join('')}</div>`
    : `<input type="range" id="pr" min="${p.min}" max="${p.max}" step="${p.step}" value="${v}" aria-label="${esc(p.lab)}">`;
  box.innerHTML = left + ctl + `<output class="pv" id="pv">${p.choice ? '' : fmtP(p, v)}</output>`;
}
$('reset').addEventListener('click', () => {
  S.view = null;
  draw();
});
$('param').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const F = cur();
  if (b.dataset.pk) {
    S.pk[F.id] = b.dataset.pk;
    renderParam();
  } else if (b.dataset.ch != null) {
    S.p[F.id].g = +b.dataset.ch;
    S.view = null;
    renderParam();
    renderFx();
    draw();
  }
});
$('param').addEventListener('input', e => {
  if (e.target.id !== 'pr') return;
  const F = cur(),
    p = F.params.find(q => q.k === S.pk[F.id]) || F.params[0];
  let v = +e.target.value;
  const old = S.p[F.id][p.k];
  if (p.nz && v === 0) {
    v = old > 0 ? -p.step : p.step;
    e.target.value = v;
  }
  S.p[F.id][p.k] = v;
  $('pv').textContent = fmtP(p, v);
  renderFx();
  draw();
});
