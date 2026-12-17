/* Onglet Fonctions : menu des fonctions, curseurs, liste des propriétés et leurs événements. */
import { render } from '../app.js';
import { FN, S, avail, cur, props, save } from '../etat.js';
import { draw, startAnim } from './graphique.js';
import { tab } from './tableau.js';
import { $, K, LV, RM, esc, fmtP, lines, mixed, setHash } from '../util.js';

export const list = $('list');
const pView = F => {
  if (!F || !F.views || S.top !== 'fn') return null;
  const pr = props(F)[S.sel],
    v = pr && F.views[pr.id];
  if (!v) return null;
  if (v.when && !v.when(S.p[F.id])) return null;
  return v;
};
const fxs = (F, P) => {
  const v = F === cur() && S.vw;
  return v && v.formula ? 'f(x)=' + v.formula(P) : F.fx ? F.fx(P) : 'f(x)=' + F.formula(P);
};
function animLabel(a) {
  if (!a.length) return '';
  if (a[0].t === 'sweep') return S.anim && !S.anim.done ? '⏸ Arrêter' : '▶ Faire tourner M';
  return a[0].t === 'sec' ? '▶ Sécante → tangente' : '▶ Animer la limite';
}
function detail(pr, P, opt = {}) {
  const F = cur();
  let h = '';
  if (pr.txt) h += `<p class="tx">${esc(pr.txt(P))}</p>`;
  const t = pr.tab && pr.tab(P, S.lv);
  if (t) h += tab(t);
  if (opt.fiche) {
    const an = pr.anim ? pr.anim(P) : [];
    let b = '';
    if (an.length && !(RM && an[0].t === 'sweep'))
      b += `<button class="act" data-anim>${animLabel(an)}</button>`;
    b += `<button class="act sub" data-link>Copier le lien</button>`;
    h += `<div class="acts">${b}</div>`;
    if (pr.demo)
      h += `<details class="demo"><summary>Pourquoi ?</summary>${pr.demo.map(l => (l[0] === '=' ? `<div class="dm">${K(l.slice(1), 1)}</div>` : `<p class="dl">${mixed(l)}</p>`)).join('')}</details>`;
  }
  return h;
}

/* ---------- rendu interface ---------- */
export function renderTop() {
  document
    .querySelectorAll('#lv button')
    .forEach(b => b.setAttribute('aria-pressed', +b.dataset.l === S.lv));
  const cur = FN[S.fi],
    it = f =>
      `<button data-f="${FN.indexOf(f)}" aria-pressed="${FN.indexOf(f) === S.fi}">${esc(f.name)} <small>${LV[f.lv]}</small></button>`,
    A = avail(),
    gF = A.filter(f => !f.disc),
    gS = A.filter(f => f.disc);
  $('chips').innerHTML =
    `<div class="fmenu"><button class="fmb" id="fmb" aria-haspopup="true" aria-expanded="${!!S.fmo}" aria-controls="fpop"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><b>${esc(cur.name)}</b><small>${LV[cur.lv]}</small><svg class="chev" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="fnav" data-step="-1" aria-label="Fonction précédente">‹</button><button class="fnav" data-step="1" aria-label="Fonction suivante">›</button></div>` +
    `<div class="fpop" id="fpop" ${S.fmo ? '' : 'hidden'}>${gF.length ? `<p class="fgh">Fonctions</p><div class="fgr">${gF.map(it).join('')}</div>` : ''}${gS.length ? `<p class="fgh">Suites</p><div class="fgr">${gS.map(it).join('')}</div>` : ''}</div>`;
  $('pm').setAttribute('aria-pressed', S.pm);
}
export function renderFx() {
  const F = cur();
  if (!F) return;
  const t = fxs(F, S.p[F.id]);
  $('fx').innerHTML = t ? K(t) : '';
  $('fx').style.visibility = !t ? 'hidden' : '';
}
export function renderParam() {
  const F = cur(),
    box = $('param');
  if (!F) {
    box.hidden = true;
    S.vw = null;
    return;
  }
  S.vw = pView(F);
  const vw = S.vw,
    ps = vw ? vw.params : F.params,
    pkk = vw ? F.id + '#' + props(F)[S.sel].id : F.id,
    PV = vw ? vw.get(S.p[F.id]) : S.p[F.id];
  S.pkk = pkk;
  box.hidden = !ps.length || (S.top === 'today' && S.ses && S.ses.phase === 'ask');
  if (!ps.length) return;
  const k = S.pk[pkk],
    p = ps.find(q => q.k === k) || ps[0],
    v = PV[p.k];
  const left =
    ps.length > 1
      ? `<div class="pks">${ps.map(q => `<button data-pk="${q.k}" aria-pressed="${q.k === p.k}" title="${esc(q.lab)}" aria-label="${esc(q.lab)}">${esc(q.sym)}</button>`).join('')}</div>`
      : `<span class="pl">${esc(p.lab)}</span>`;
  const ctl = p.choice
    ? `<div class="chs">${p.choice.map((c, i) => `<button data-ch="${i}" aria-pressed="${i === v}">${esc(c)}</button>`).join('')}</div>`
    : `<input type="range" id="pr" min="${p.min}" max="${p.max}" step="${p.step}" value="${v}" aria-label="${esc(p.lab)}">`;
  box.innerHTML = left + ctl + `<output class="pv" id="pv">${p.choice ? '' : fmtP(p, v)}</output>`;
}
export function renderList() {
  const F = cur(),
    P = S.p[F.id];
  let h = `<p class="hint">Touchez une propriété pour la voir sur la courbe. Le bouton ● active un point mobile.</p>`;
  h += props()
    .map(
      (pr, i) =>
        `<article class="prop${i === S.sel ? ' on' : ''}" data-i="${i}" ${i === S.sel ? '' : 'tabindex="0" role="button"'} aria-expanded="${i === S.sel}"><div class="ph"><h3>${esc(pr.title)}</h3><span class="lvtag">${LV[pr.lv]}</span></div><div class="pm">${lines(pr.tex(P, S.lv))}</div>${i === S.sel ? detail(pr, P, { fiche: 1 }) : ''}</article>`,
    )
    .join('');
  const ex = (F.ex || []).filter(e => e.lv <= S.lv);
  if (ex.length)
    h +=
      `<h2 class="sec">Exercices</h2>` +
      ex
        .map(
          e =>
            `<details class="ex"><summary><p class="exq">${mixed(e.q)}</p></summary><p class="exa">${mixed(e.a)}</p></details>`,
        )
        .join('');
  list.innerHTML = h;
}
/* ---------- événements ---------- */
function selectFn(i) {
  S.fi = i;
  S.view = null;
  S.sel = -1;
  S.anim = null;
  S.mx = null;
  if (S.pm) initMx();
  setHash(FN[i].id);
  render();
}
export function initMx() {
  const F = cur(),
    f = F.f(S.p[F.id]);
  for (const x of [F.view.cx + 0.5, 1, 0.5, 2, F.view.cx]) {
    if (isFinite(f(x))) {
      S.mx = x;
      return;
    }
  }
}
$('lv').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  S.lv = +b.dataset.l;
  save();
  if (cur().lv > S.lv) {
    S.fi = FN.indexOf(avail()[0]);
    S.view = null;
  }
  S.sel = -1;
  S.anim = null;
  render();
});
$('chips').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.id === 'fmb') {
    S.fmo = !S.fmo;
    renderFmenu();
    if (S.fmo) {
      const on = $('fpop').querySelector('[aria-pressed=true]');
      if (on) on.focus();
    }
    return;
  }
  if (b.dataset.step) {
    const A = avail(),
      i = A.indexOf(FN[S.fi]),
      j = (i + +b.dataset.step + A.length) % A.length;
    S.fmo = false;
    selectFn(FN.indexOf(A[j]));
    return;
  }
  if (b.dataset.f !== undefined) {
    S.fmo = false;
    selectFn(+b.dataset.f);
    $('fmb').focus();
  }
});
function renderFmenu() {
  $('fpop').hidden = !S.fmo;
  $('fmb').setAttribute('aria-expanded', !!S.fmo);
}
document.addEventListener('click', e => {
  if (S.fmo && !e.target.closest('#chips')) {
    S.fmo = false;
    renderFmenu();
  }
});
document.addEventListener('keydown', e => {
  if (S.fmo && e.key === 'Escape') {
    S.fmo = false;
    renderFmenu();
    $('fmb').focus();
  }
});
$('reset').addEventListener('click', () => {
  S.view = null;
  draw();
});
$('pm').addEventListener('click', () => {
  S.pm = !S.pm;
  if (S.pm) initMx();
  $('pm').setAttribute('aria-pressed', S.pm);
  draw();
});
$('param').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const F = cur();
  if (b.dataset.pk) {
    S.pk[S.pkk || F.id] = b.dataset.pk;
    renderParam();
  } else if (b.dataset.ch != null) {
    S.p[F.id].g = +b.dataset.ch;
    S.view = null;
    renderParam();
    renderFx();
    if (S.top === 'fn') renderList();
    draw();
  }
});
$('param').addEventListener('input', e => {
  if (e.target.id !== 'pr') return;
  const F = cur(),
    vw = S.vw,
    ps = vw ? vw.params : F.params,
    p = ps.find(q => q.k === (S.pk[S.pkk || F.id] || ps[0].k)) || ps[0];
  let v = +e.target.value;
  const old = vw ? vw.get(S.p[F.id])[p.k] : S.p[F.id][p.k];
  if (p.nz && v === 0) {
    v = old > 0 ? -p.step : p.step;
    e.target.value = v;
  }
  if (S.anim && S.anim.list[0].t === 'sweep') S.anim = null;
  if (vw) vw.set(S.p[F.id], p.k, v);
  else S.p[F.id][p.k] = v;
  $('pv').textContent = fmtP(p, v);
  renderFx();
  if (S.top === 'fn') renderList();
  draw();
});
const pick = i => {
  S.sel = S.sel === i ? -1 : i;
  S.anim = null;
  const F = cur(),
    pr = props()[S.sel];
  setHash(pr ? F.id + '-' + pr.id : F.id);
  renderParam();
  renderFx();
  renderList();
  draw();
};
list.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b && b.hasAttribute('data-anim')) {
    startAnim();
    return;
  }
  if (b && b.hasAttribute('data-link')) {
    const pr = props()[S.sel],
      u = location.href.split('#')[0] + '#' + cur().id + '-' + pr.id;
    const ok = () => {
      b.textContent = 'Lien copié ✓';
    };
    try {
      navigator.clipboard.writeText(u).then(ok, () => {
        b.textContent = '#' + cur().id + '-' + pr.id;
      });
    } catch (err) {
      b.textContent = '#' + cur().id + '-' + pr.id;
    }
    return;
  }
  if (e.target.closest('details')) return;
  const a = e.target.closest('.prop');
  if (!a) return;
  if (a.classList.contains('on') && !e.target.closest('.ph')) return;
  pick(+a.dataset.i);
});
list.addEventListener('keydown', e => {
  const a = e.target.closest('.prop');
  if (a && e.target === a && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    pick(+a.dataset.i);
  }
});
