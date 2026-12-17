/* Graphique SVG : tracé, illustrations des propriétés, animations, gestes (glisser, pincer, toucher). */
import { answered } from '../aujourdhui.js';
import { chCards } from '../cartes.js';
import { PG, S, cur, props } from '../etat.js';
import { renderList } from './fiche.js';
import { $, PI, RM, clamp, esc, fmt, fmtN, fmtPi, piLab } from '../util.js';

const svg = $('g');
/* ---------- graphique ---------- */
const nice = r => {
  const e = 10 ** Math.floor(Math.log10(r)),
    m = r / e;
  return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * e;
};
function activeIl(P) {
  if (S.top !== 'fn') {
    if (!S.scnIl) return [];
    if (S.top === 'today' && S.ses && S.ses.phase === 'ask') return [];
    const r = S.scnIl(P);
    return r || [];
  }
  const pr = props()[S.sel];
  return pr ? pr.il(P) : [];
}
export function draw() {
  const W = svg.clientWidth,
    H = svg.clientHeight;
  if (!W || !H) return;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const F = cur();
  if (!F) return;
  const P = S.p[F.id],
    f = F.f(P),
    dd = F.d ? F.d(P) : null,
    d = x => (dd ? dd(x) : (f(x + 1e-5) - f(x - 1e-5)) / 2e-5);
  if (!S.view) S.view = { cx: F.view.cx, cy: F.view.cy, s: F.view.span / Math.min(W, H * 1.6) };
  const V = S.view,
    s = V.s,
    x0 = V.cx - (W / 2) * s,
    x1 = V.cx + (W / 2) * s,
    y0 = V.cy - (H / 2) * s,
    y1 = V.cy + (H / 2) * s;
  const X = x => W / 2 + (x - V.cx) / s,
    Y = y => H / 2 - (y - V.cy) / s,
    r = n => (+n).toFixed(1);
  const path = (g, a, b, rv) => {
    a = Math.max(a, x0 - s);
    b = Math.min(b, x1 + s);
    if (!(b > a)) return '';
    const n = Math.ceil((b - a) / s / 1.5) + 1;
    let o = '',
      pen = false;
    for (let i = 0; i <= n; i++) {
      const x = rv ? b - ((b - a) * i) / n : a + ((b - a) * i) / n,
        y = g(x);
      if (!isFinite(y)) {
        pen = false;
        continue;
      }
      const py = Y(y);
      if (py < -2 * H || py > 3 * H) {
        pen = false;
        continue;
      }
      o += (pen ? 'L' : 'M') + r(X(x)) + ' ' + r(py);
      pen = true;
    }
    return o;
  };
  const lab = (x, y, t, cl = '', anc = 'start') =>
    `<text class="lb ${cl}" x="${r(x)}" y="${r(y)}" text-anchor="${anc}">${esc(t)}</text>`;
  const dot = (x, y, rr = 6, cl = 'dot') =>
    `<circle class="${cl}" cx="${r(X(x))}" cy="${r(Y(y))}" r="${rr}"/>`;
  const seg = (xa, ya, xb, yb, cl, ex = '') =>
    `<path class="${cl}" ${ex} d="M${r(X(xa))} ${r(Y(ya))}L${r(X(xb))} ${r(Y(yb))}"/>`;
  const cvLab = (g, t) => {
    for (let px = W - 14; px > 40; px -= 12) {
      const x = x0 + px * s,
        y = g(x);
      if (isFinite(y) && Y(y) > 22 && Y(y) < H - 30) return lab(px - 6, Y(y) - 10, t, 'lbp', 'end');
    }
    return '';
  };
  /* grille */
  let gd = '',
    tk = '';
  const st = nice(70 * s);
  const ax = clamp(Y(0) + 18, 16, H - 6),
    ay = clamp(X(0) - 6, 30, W - 6);
  const stx = F.view.pi ? (PI / 2) * nice((70 * s) / (PI / 2)) : st;
  for (let i = Math.ceil(x0 / stx); i <= Math.floor(x1 / stx); i++) {
    const v = i * stx,
      px = X(v);
    gd += `M${r(px)} 0V${H}`;
    if (i)
      tk += `<text class="tk" x="${r(px)}" y="${r(ax)}" text-anchor="middle">${F.view.pi ? piLab(v) : fmt(+v.toFixed(6))}</text>`;
  }
  for (let i = Math.ceil(y0 / st); i <= Math.floor(y1 / st); i++) {
    const v = i * st,
      py = Y(v);
    gd += `M0 ${r(py)}H${W}`;
    if (i)
      tk += `<text class="tk" x="${r(ay)}" y="${r(py + 4)}" text-anchor="end">${fmt(+v.toFixed(6))}</text>`;
  }
  tk += `<text class="tk" x="${r(ay)}" y="${r(ax)}" text-anchor="end">0</text>`;
  const axes = `<path class="axis" d="M0 ${r(Y(0))}H${W}M${r(X(0))} 0V${H}"/>`;
  /* illustration */
  let un = '',
    ov = '',
    webOn = false;
  const ro = [];
  const ints = () => {
    const a = [];
    const k = Math.max(1, Math.ceil(6 * s));
    for (let n = Math.max(0, Math.ceil(x0 / k) * k); n <= Math.min(Math.floor(x1), 400); n += k)
      a.push(n);
    return a;
  };
  const il = activeIl(P);
  let clip = -Infinity;
  for (const o of il) {
    if (o.t === 'whole')
      ov += F.disc
        ? ints()
            .map(n => (isFinite(f(n)) ? dot(n, f(n), 8, 'dring') : ''))
            .join('')
        : `<path class="hl" d="${path(f, -Infinity, Infinity)}"/>`;
    else if (o.t === 'br')
      ov += `<path class="hl" marker-end="url(#ar)" d="${path(f, o.a, o.b, o.rev)}"/>`;
    else if (o.t === 'sign') {
      const a = Math.max(o.a, x0),
        b = Math.min(o.b, x1);
      if (!(b > a)) continue;
      const n = Math.ceil((b - a) / s / 2) + 1,
        pts = [];
      for (let i = 0; i <= n; i++) {
        const x = a + ((b - a) * i) / n,
          y = f(x);
        if (isFinite(y)) pts.push(r(X(x)) + ' ' + r(clamp(Y(y), -H, 2 * H)));
      }
      if (!pts.length) continue;
      const pos = o.s === '+';
      un +=
        `<path class="${pos ? 'pos' : 'neg'}" d="M${r(X(a))} ${r(Y(0))}L${pts.join('L')}L${r(X(b))} ${r(Y(0))}Z"/>` +
        `<path class="sgl" style="stroke:var(${pos ? '--hl' : '--neg'})" d="M${r(X(a))} ${r(Y(0))}H${r(X(b))}"/>`;
      ov += lab(
        X((a + b) / 2),
        Y(0) + (pos ? -12 : 24),
        pos ? '+' : '−',
        pos ? 'lbp' : 'lbn',
        'middle',
      );
    } else if (o.t === 'sym' || o.t === 'symX') {
      const c = o.c || 0,
        a = c + o.x,
        b = c - o.x,
        ya = f(a),
        yb = f(b);
      ov +=
        `<path class="ds" d="M${r(X(b))} ${r(Y(yb))}H${r(X(a))}"/>` +
        (o.t === 'sym' ? `<path class="hl" style="stroke-width:4" d="M${r(X(0))} 0V${H}"/>` : '') +
        dot(a, ya) +
        dot(b, yb) +
        lab(X(a) + 10, Y(ya) - 8, 'M') +
        lab(X(b) - 10, Y(yb) - 8, 'M′', '', 'end');
    } else if (o.t === 'symO') {
      const a = o.x,
        ya = f(a);
      ov +=
        seg(-a, -ya, a, ya, 'ds') +
        dot(a, ya) +
        dot(-a, -ya) +
        dot(0, 0, 4) +
        lab(X(a) + 10, Y(ya) - 8, 'M') +
        lab(X(-a) - 10, Y(-ya) + 18, 'M′', '', 'end');
    } else if (o.t === 'pt')
      for (const [x, y, t] of o.p) {
        ov += dot(x, y);
        if (t) ov += lab(X(x) + 10, Y(y) - 10, t);
      }
    else if (o.t === 'tan' || o.t === 'tans')
      for (const x of o.xs || [o.x]) {
        const y = f(x),
          m = d(x);
        if (!isFinite(y) || !isFinite(m)) continue;
        ov +=
          seg(x0, y + m * (x0 - x), x1, y + m * (x1 - x), o.t === 'tan' ? 'tg' : 'tg2') +
          dot(x, y, o.t === 'tan' ? 6 : 4.5);
      }
    else if (o.t === 'as')
      ov +=
        o.y != null
          ? `<path class="ds" d="M0 ${r(Y(o.y))}H${W}"/>`
          : `<path class="ds" d="M${r(X(o.x))} 0V${H}"/>`;
    else if (o.t === 'cv')
      for (const c of o.c) {
        un += `<path class="cv" d="${path(c.f, -Infinity, Infinity)}"/>`;
        ov += cvLab(c.f, c.l);
      }
    else if (o.t === 'h')
      for (const [x, t] of o.x) {
        const y = f(x);
        ov +=
          seg(x, 0, x, y, 'ds') +
          dot(x, y, 5.5) +
          lab(X(x), Y(y) + (y >= 0 ? -12 : 22), t, 'lbp', 'middle');
      }
    else if (o.t === 'step') {
      const a = o.x,
        ya = f(a),
        yb = f(a + 1);
      ov +=
        seg(a, ya, a + 1, ya, 'tg') +
        seg(a + 1, ya, a + 1, yb, 'pj2') +
        dot(a, ya) +
        lab(X(a + 0.5), Y(ya) + (yb >= ya ? 18 : -8), '1', 'lbp', 'middle') +
        lab(X(a + 1) + 8, Y((ya + yb) / 2) + 5, 'a', 'lbp');
    } else if (o.t === 'tr') {
      const g = F.base(P);
      un += `<path class="cv" d="${path(g, -Infinity, Infinity)}"/>`;
      ov += cvLab(g, 'y = ' + F.params[0].choice[P.g]);
      for (const bx of [
        [-1, 0, 1],
        [0.5, 1, 2],
        [0, 1, 4],
        [-1, 0, 1],
        [-1, 0, 1],
      ][P.g]) {
        const by = g(bx),
          tx = bx + P.h,
          ty = P.a * by + P.k;
        if (!isFinite(by) || (tx === bx && ty === by)) continue;
        ov +=
          seg(bx, by, tx, ty, 'vec', 'marker-end="url(#av)"') +
          dot(bx, by, 4, 'dot2') +
          dot(tx, ty, 5);
      }
    } else if (o.t === 'band' || o.t === 'above') {
      const top = o.t === 'band' ? o.y + o.e : Infinity,
        bot = o.t === 'band' ? o.y - o.e : o.y,
        yt = top === Infinity ? 0 : Y(top);
      un +=
        `<rect class="pos" x="0" y="${r(clamp(yt, -5, H + 5))}" width="${W}" height="${r(Math.max(0, clamp(Y(bot), -5, H + 5) - clamp(yt, -5, H + 5)))}"/>` +
        (o.t === 'band'
          ? `<path class="ds" d="M0 ${r(Y(top))}H${W}M0 ${r(Y(bot))}H${W}"/>`
          : `<path class="ds" d="M0 ${r(Y(bot))}H${W}"/>`) +
        lab(8, Y(o.t === 'band' ? o.y : bot) - 6, o.t === 'band' ? 'ℓ' : 'A', 'lbp');
      let last = -1;
      for (let n = 0; n < 400; n++) {
        const v = f(n);
        if (!isFinite(v)) continue;
        const inside = o.t === 'band' ? Math.abs(v - o.y) < o.e : v > o.y;
        if (!inside) last = n;
      }
      const n0 = last + 1;
      if (n0 < 400) {
        ov +=
          `<path class="ds" style="stroke:var(--or)" d="M${r(X(n0))} 0V${H}"/>` +
          lab(X(n0) + 6, clamp(Y(bot) + 20, 40, H - 60), 'n₀ = ' + n0, '', 'start');
        ro.push(
          `À partir du rang n₀ = ${n0}, tous les termes sont ${o.t === 'band' ? 'dans l’intervalle' : 'au-dessus de A'}.`,
        );
      }
    } else if (o.t === 'dseq') {
      const pts = ints();
      ov += pts
        .map(n =>
          isFinite(o.f(n))
            ? `<circle class="dsq" cx="${r(X(n))}" cy="${r(Y(o.f(n)))}" r="3.2"/>`
            : '',
        )
        .join('');
      const n = pts[pts.length - 1];
      if (n != null) ov += lab(X(n) - 6, Y(o.f(n)) + (o.f(n) > f(n) ? -8 : 18), o.l, 'lbp', 'end');
    } else if (o.t === 'area') {
      const a = o.a,
        b = o.b,
        A = Math.max(a, x0),
        B = Math.min(b, x1);
      if (B > A) {
        const n = Math.ceil((B - A) / s / 2) + 1,
          up = [],
          dn = [];
        for (let i = 0; i <= n; i++) {
          const x = A + ((B - A) * i) / n,
            y = f(x);
          if (!isFinite(y)) continue;
          up.push(r(X(x)) + ' ' + r(Y(Math.max(y, 0))));
          dn.push(r(X(x)) + ' ' + r(Y(Math.min(y, 0))));
        }
        un += `<path class="${o.alt ? 'pos2' : 'pos'}" d="M${r(X(A))} ${r(Y(0))}L${up.join('L')}L${r(X(B))} ${r(Y(0))}Z"/><path class="neg" d="M${r(X(A))} ${r(Y(0))}L${dn.join('L')}L${r(X(B))} ${r(Y(0))}Z"/>`;
      }
      ov += seg(a, 0, a, f(a), 'ds') + seg(b, 0, b, f(b), 'ds');
      ro.push(`∫ de ${fmt(a)} à ${fmt(b)} ≈ ${fmtN(PG.simpson(f, a, b))}`);
    } else if (o.t === 'riemann') {
      const h = (o.b - o.a) / o.n;
      let sum = 0,
        rs = '';
      for (let k = 0; k < o.n; k++) {
        const x = o.a + k * h,
          y = f(x);
        if (!isFinite(y)) continue;
        sum += y * h;
        const ya = Y(Math.max(y, 0)),
          yb = Y(Math.min(y, 0));
        rs += `<rect class="pos2" style="stroke:var(--or);stroke-width:1" x="${r(X(x))}" y="${r(ya)}" width="${r(h / s)}" height="${r(yb - ya)}"/>`;
      }
      un += rs;
      ro.push(`n = ${o.n} rectangles : somme ≈ ${fmtN(sum)}`);
      ro.push(`intégrale ≈ ${fmtN(PG.simpson(f, o.a, o.b))}`);
    } else if (o.t === 'tvi') {
      let a = o.a,
        b = o.b;
      for (let i = 0; i < o.n; i++) {
        const m = (a + b) / 2;
        if ((f(a) - o.k) * (f(m) - o.k) <= 0) b = m;
        else a = m;
      }
      un += `<rect class="tv0" x="${r(X(o.a))}" y="0" width="${r((o.b - o.a) / s)}" height="${H}"/><rect class="pos" x="${r(X(a))}" y="0" width="${r(Math.max(1.5, (b - a) / s))}" height="${H}"/>`;
      ov +=
        `<path class="ds" d="M0 ${r(Y(o.k))}H${W}"/>` +
        dot(a, f(a), 5) +
        dot(b, f(b), 5) +
        (o.n
          ? ''
          : lab(X(a) - 6, Y(f(a)) + 18, 'f(a)', 'lbp', 'end') +
            lab(X(b) + 8, Y(f(b)), 'f(b)', 'lbp'));
      ro.push(
        o.n
          ? `Étape ${o.n} : ${fmtN(a)} ⩽ x ⩽ ${fmtN(b)} (amplitude ${fmtN(b - a)})`
          : `f(${fmt(o.a)}) ≈ ${fmtN(f(o.a))} < ${fmt(o.k)} < f(${fmt(o.b)}) ≈ ${fmtN(f(o.b))}`,
      );
    } else if (o.t === 'mean') {
      const I = PG.simpson(f, o.a, o.b),
        mu = I / (o.b - o.a);
      un += `<rect class="meanr" x="${r(X(o.a))}" y="${r(Y(mu))}" width="${r((o.b - o.a) / s)}" height="${r(Y(0) - Y(mu))}"/>`;
      ov +=
        `<path class="ds" style="stroke:var(--or)" d="M0 ${r(Y(mu))}H${W}"/>` +
        lab(X(o.b) + 8, Y(mu) + 5, 'μ ≈ ' + fmtN(mu), '');
      ro.push(`μ = ∫/(b − a) ≈ ${fmtN(mu)}`);
    } else if (o.t === 'dstep')
      for (const n of o.ns) {
        const a = f(n),
          b = f(n + 1);
        if (!isFinite(a) || !isFinite(b)) continue;
        ov += seg(n, a, n + 1, a, 'ds') + seg(n + 1, a, n + 1, b, 'vec', 'marker-end="url(#av)"');
        if (n === o.ns[0]) ov += lab(X(n + 1) + 8, Y((a + b) / 2) + 5, o.l, 'lbp');
      }
    else if (o.t === 'web') {
      webOn = true;
      const g = F.g(P);
      un += `<path class="cv" d="${path(x => x, -Infinity, Infinity)}"/><path class="tg" d="${path(g, -Infinity, Infinity)}"/>`;
      ov += cvLab(x => x, 'y = x') + cvLab(g, 'y = f(x)');
      let u = P.u0,
        dp = `M${r(X(u))} ${r(Y(0))}`;
      for (let i = 0; i < 14; i++) {
        const v = g(u);
        if (!isFinite(v) || Math.abs(v) > 1e4) break;
        dp += `L${r(X(u))} ${r(Y(v))}L${r(X(v))} ${r(Y(v))}`;
        if (i < 4) ov += lab(X(u), Y(0) + (i % 2 ? 34 : 18), 'u' + '₀₁₂₃'[i], 'lbn', 'middle');
        u = v;
      }
      ov += `<path class="sec" d="${dp}"/>`;
    } else if (o.t === 'circ') {
      clip = 0;
      const t = P.t,
        C = -1.4,
        R = 1 / s,
        mx = C + Math.cos(t),
        my = Math.sin(t),
        fy = o.fn === 'sin' ? my : Math.cos(t);
      un +=
        `<circle class="ring" cx="${r(X(C))}" cy="${r(Y(0))}" r="${r(R)}"/>` +
        seg(C, -1.15, C, 1.15, 'axis');
      if (t > 1e-6 && t < 2 * PI - 1e-6)
        ov += `<path class="hl" style="stroke-width:5" d="M${r(X(C + 1))} ${r(Y(0))}A${r(R)} ${r(R)} 0 ${t > PI ? 1 : 0} 0 ${r(X(mx))} ${r(Y(my))}"/>`;
      ov +=
        seg(0, 0, t, 0, 'hl', 'style="stroke-width:5"') +
        seg(C, 0, mx, my, 'tg2') +
        seg(C, 0, mx, 0, 'pj1') +
        seg(mx, 0, mx, my, 'pj2');
      if (o.fn === 'sin') ov += `<path class="ds" d="M${r(X(mx))} ${r(Y(my))}H${r(X(t))}"/>`;
      ov +=
        seg(t, 0, t, fy, o.fn === 'sin' ? 'pj2' : 'pj1') +
        dot(mx, my) +
        dot(t, fy) +
        lab(
          X(mx) + (Math.cos(t) >= 0 ? 8 : -8),
          Y(my) - 8,
          'M',
          '',
          Math.cos(t) >= 0 ? 'start' : 'end',
        ) +
        lab(X(t), Y(0) + (fy >= 0 ? 20 : -10), 't', 'lbp', 'middle');
      ro.push(`t = ${fmtPi(t)} · cos t ≈ ${fmtN(Math.cos(t))} · sin t ≈ ${fmtN(my)}`);
    }
  }
  /* animations */
  if (S.anim) {
    const A = S.anim,
      u = RM ? 1 : Math.min(1, (performance.now() - A.t0) / 3500);
    for (const a of A.list) {
      if (a.t === 'sec') {
        const x = a.x,
          y = f(x),
          h = Math.max(2 * (1 - u) ** 1.6, 0.001),
          yb = f(x + h),
          m = (yb - y) / h;
        if (!isFinite(m)) continue;
        ov +=
          seg(x0, y + m * (x0 - x), x1, y + m * (x1 - x), 'sec') +
          dot(x + h, yb, 6, 'dsec') +
          dot(x, y);
        ro.push(`h = ${fmtN(h)} · pente de la sécante ≈ ${fmtN(m)}`);
        if (u >= 1) ro.push(`→ f′(${fmt(x)}) ≈ ${fmtN(d(x))}`);
      } else if (a.t === 'lim') {
        const fin = typeof a.to === 'object',
          sg = fin ? 0 : a.to > 0 ? 1 : -1;
        const x = fin
            ? a.to.a + (a.from - a.to.a) * 10 ** (-5 * u)
            : a.from + sg * (10 ** (4 * u) - 1),
          y = f(x);
        if (isFinite(y))
          ov += `<circle class="dsec" cx="${r(clamp(X(x), 6, W - 6))}" cy="${r(clamp(Y(y), 6, H - 6))}" r="7"/>`;
        ro.push(`x = ${fmtN(x)} → f(x) = ${fmtN(y)}`);
      }
    }
  }
  /* point mobile */
  if (S.pm && S.mx != null && S.top === 'fn' && F.disc && !webOn) {
    const n = Math.max(0, Math.round(S.mx)),
      y = f(n);
    if (isFinite(y)) {
      ov += `<path class="ds" d="M${r(X(n))} ${r(Y(0))}V${r(Y(y))}H${r(X(0))}"/><circle class="mob" cx="${r(X(n))}" cy="${r(Y(y))}" r="10"/>`;
      ro.push(`n = ${n} · uₙ ≈ ${fmtN(y)}`);
      const z = f(n + 1);
      if (isFinite(z)) ro.push(`uₙ₊₁ − uₙ ≈ ${fmtN(z - y)}`);
    }
  } else if (S.pm && S.mx != null && S.top === 'fn' && !F.disc) {
    const x = S.mx,
      y = f(x),
      m = d(x);
    if (isFinite(y)) {
      ov +=
        `<path class="ds" d="M${r(X(x))} ${r(Y(0))}V${r(Y(y))}H${r(X(0))}"/>` +
        (isFinite(m) ? seg(x0, y + m * (x0 - x), x1, y + m * (x1 - x), 'tg2') : '') +
        `<circle class="mob" cx="${r(X(x))}" cy="${r(Y(y))}" r="10"/>`;
      ro.push(`x = ${fmtN(x)} · f(x) = ${fmtN(y)}${isFinite(m) ? ` · f′(x) ≈ ${fmtN(m)}` : ''}`);
      ro.push(y > 1e-9 ? 'f(x) > 0' : y < -1e-9 ? 'f(x) < 0' : 'f(x) = 0');
    }
  }
  /* révision : placer un point */
  const SS = S.top === 'today' && S.ses,
    s0 = SS && SS.q[0];
  if (s0 && s0.ty === 'pt' && SS.tap) {
    ov += `<circle class="tap" cx="${r(SS.tap[0])}" cy="${r(SS.tap[1])}" r="12"/>`;
    if (SS.phase !== 'ask') ov += dot(s0.p[0], s0.p[1], 9, 'tgt');
  }
  if (S.top === 'chap' && S.chap && S.cc >= 0) {
    const cc = chCards(S.chap)[S.cc];
    if (cc && cc.ty === 'pt') ov += dot(cc.p[0], cc.p[1], 9, 'tgt');
  }
  svg.innerHTML = `<defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path class="arw" d="M0 0L10 5L0 10z"/></marker><marker id="av" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path class="arw" d="M0 0L10 5L0 10z"/></marker></defs><path class="grid" d="${gd}"/>${axes}${un}${
    webOn
      ? ''
      : F.disc
        ? ints()
            .map(n =>
              isFinite(f(n))
                ? `<circle class="cpt" cx="${r(X(n))}" cy="${r(Y(f(n)))}" r="4.5"/>`
                : '',
            )
            .join('')
        : `<path class="cur" d="${path(f, clip, Infinity)}"/>`
  }${ov}${tk}`;
  const R = $('ro');
  R.innerHTML = ro.map(esc).join('<br>');
  R.hidden = !ro.length;
}

/* ---------- animations ---------- */
export function startAnim() {
  const pr = props()[S.sel];
  if (!pr || !pr.anim) return;
  const P = S.p[cur().id],
    list = pr.anim(P);
  if (S.anim && !S.anim.done && list[0].t === 'sweep') {
    S.anim = null;
    renderList();
    draw();
    return;
  }
  S.anim = { list, t0: performance.now(), last: performance.now(), done: false };
  renderList();
  requestAnimationFrame(tick);
}
function tick(now) {
  const A = S.anim;
  if (!A || A.done) return;
  if (A.list[0].t === 'sweep') {
    const F = cur(),
      P = S.p[F.id];
    P.t = (P.t + ((now - A.last) * 2 * PI) / 6000) % (2 * PI);
    A.last = now;
    const r = $('pr');
    if (r) {
      r.value = P.t;
      $('pv').textContent = fmtPi((Math.round(P.t / (PI / 12)) * PI) / 12);
    }
    draw();
    requestAnimationFrame(tick);
    return;
  }
  draw();
  if (RM || now - A.t0 >= 3500) {
    A.done = true;
    renderList();
  } else requestAnimationFrame(tick);
}

/* ---------- gestes : glisser, pincer, toucher ---------- */
const PT = new Map();
let moved = false,
  drag = false;
const loc = e => {
  const b = svg.getBoundingClientRect();
  return [e.clientX - b.left, e.clientY - b.top];
};
function zoomAt(px, py, k) {
  const W = svg.clientWidth,
    H = svg.clientHeight,
    v = S.view,
    wx = v.cx + (px - W / 2) * v.s,
    wy = v.cy - (py - H / 2) * v.s;
  v.s = clamp(v.s * k, 0.0005, 5);
  v.cx = wx - (px - W / 2) * v.s;
  v.cy = wy + (py - H / 2) * v.s;
}
const toX = px => S.view.cx + (px - svg.clientWidth / 2) * S.view.s;
svg.addEventListener('pointerdown', e => {
  svg.setPointerCapture(e.pointerId);
  const p = loc(e);
  PT.set(e.pointerId, p);
  if (PT.size === 1) {
    moved = false;
    drag = false;
    if (S.pm && S.mx != null && S.top === 'fn') {
      const F = cur(),
        y = F.f(S.p[F.id])(S.mx),
        W = svg.clientWidth,
        H = svg.clientHeight,
        X = W / 2 + (S.mx - S.view.cx) / S.view.s,
        Y = H / 2 - (y - S.view.cy) / S.view.s;
      drag = Math.hypot(p[0] - X, p[1] - Y) < 34;
    }
  } else moved = true;
});
svg.addEventListener('pointermove', e => {
  if (!PT.has(e.pointerId) || !S.view) return;
  const old = PT.get(e.pointerId),
    nw = loc(e);
  if (Math.hypot(nw[0] - old[0], nw[1] - old[1]) > 0.5)
    moved = moved || Math.hypot(nw[0] - old[0], nw[1] - old[1]) > 4;
  if (PT.size === 1) {
    if (drag) {
      const F = cur(),
        x = F.disc ? Math.max(0, Math.round(toX(nw[0]))) : toX(nw[0]);
      if (isFinite(F.f(S.p[F.id])(x))) S.mx = x;
    } else {
      S.view.cx -= (nw[0] - old[0]) * S.view.s;
      S.view.cy += (nw[1] - old[1]) * S.view.s;
    }
  } else if (PT.size === 2) {
    const other = [...PT.entries()].find(([k]) => k !== e.pointerId)[1];
    const d0 = Math.hypot(old[0] - other[0], old[1] - other[1]),
      d1 = Math.hypot(nw[0] - other[0], nw[1] - other[1]);
    const m0 = [(old[0] + other[0]) / 2, (old[1] + other[1]) / 2],
      m1 = [(nw[0] + other[0]) / 2, (nw[1] + other[1]) / 2];
    if (d1 > 0) zoomAt(m0[0], m0[1], d0 / d1);
    S.view.cx -= (m1[0] - m0[0]) * S.view.s;
    S.view.cy += (m1[1] - m0[1]) * S.view.s;
  }
  PT.set(e.pointerId, nw);
  if (!S.anim || S.anim.done) draw();
});
function tap(p) {
  if (S.top === 'today' && S.ses && S.ses.q[0] && S.ses.q[0].ty === 'pt' && S.ses.phase === 'ask') {
    const c = S.ses.q[0],
      W = svg.clientWidth,
      H = svg.clientHeight,
      Xp = W / 2 + (c.p[0] - S.view.cx) / S.view.s,
      Yp = H / 2 - (c.p[1] - S.view.cy) / S.view.s;
    S.ses.tap = p;
    S.ses.pick = Math.hypot(p[0] - Xp, p[1] - Yp) <= 28;
    answered(S.ses.pick);
    return;
  }
  if (S.top !== 'fn') return;
  if (S.pm) {
    const F = cur(),
      x = F.disc ? Math.max(0, Math.round(toX(p[0]))) : toX(p[0]);
    if (isFinite(F.f(S.p[F.id])(x))) {
      S.mx = x;
      draw();
    }
  }
}
const up = e => {
  if (PT.size === 1 && PT.has(e.pointerId) && !moved && e.type === 'pointerup') tap(loc(e));
  PT.delete(e.pointerId);
  drag = false;
};
svg.addEventListener('pointerup', up);
svg.addEventListener('pointercancel', up);
svg.addEventListener(
  'wheel',
  e => {
    e.preventDefault();
    if (!S.view) return;
    const [x, y] = loc(e);
    zoomAt(x, y, Math.exp(e.deltaY * 0.0015));
    draw();
  },
  { passive: false },
);
new ResizeObserver(() => draw()).observe(svg);
