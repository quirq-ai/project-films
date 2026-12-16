// Two shrine gates, drawn as lines, in metres first and in pixels last. What stands behind something
// is cut away (cut.mjs), so the drawing needs no fills.
//
// great(): the famous gate, after its own description (miyajima.or.jp: about 16.8 m high, a crossbeam
// of about 23 m, two main pillars, four smaller ones that hold them, a thatched roof).
// plain(): a simple shrine gate. Nothing is known here about how tall the one on the road is.
import { cut, d, hatchIn, inside } from "./cut.mjs";
import { rand } from "./lib.mjs";

const range = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const path = (ls, cls) => (ls.length ? `<path${cls ? ` class="${cls}"` : ""} d="${ls.map((l) => d(l)).join("")}"/>` : "");
const ring = (p) => [...p, p[0]];

export function great(cx, base, s) {
  const P = (l) => l.map(([x, y]) => [cx + x * s, base - y * s]);
  const both = (l) => [l, l.map(([x, y]) => [-x, y])];
  const up = (x) => 1.2 * Math.pow(Math.abs(x) / 12, 2.5); // the beams curve up towards their ends
  const band = (w, lo, hi, n = 28) => [...range(-w, w, n).map((x) => [x, hi + up(x)]), ...range(w, -w, n).map((x) => [x, lo + up(x)])];
  // the main pillars are whole trunks: wide at the foot, not quite straight
  const c = (y) => 5.75 - 0.045 * y, hw = (y) => 0.93 + 0.62 * Math.exp(-y / 2.1) + 0.05 * Math.sin(y * 0.9 + 0.6);
  const top = (x) => 11.72 + up(x);
  const ys = range(0, 1, 18);
  const pillar = [...ys.map((t) => { const y = t * top(5.2); return [c(y) + hw(y), y]; }), ...[...ys].reverse().map((t) => { const y = t * top(5.2); return [c(y) - hw(y), y]; })];
  const post = (x, y0, y1, w) => [[x - w * 1.12, y0], [x + w * 1.12, y0], [x + w * 0.9, y1], [x - w * 0.9, y1]];
  const cap = (x, y, k) => [[x - 1.25 * k, y], [x + 1.25 * k, y], [x + 0.85 * k, y + 0.62 * k], [x + 0.42 * k, y + 0.86 * k], [x - 0.42 * k, y + 0.86 * k], [x - 0.85 * k, y + 0.62 * k]];
  const front = post(8.2, -0.95, 7.7, 0.5), rear = post(3.3, 0.55, 7.15, 0.42), fcap = cap(8.15, 7.7, 1), rcap = cap(3.3, 7.15, 0.86);
  const tie = (y) => [[9.05, y - 0.42], [2.65, y + 0.28], [2.65, y + 0.72], [9.05, y + 0.1]];
  const nuki = [[-8.75, 8.5], [8.75, 8.5], [8.75, 9.45], [-8.75, 9.45]];
  const wedge = [[[6.42, 9.45], [7.05, 9.45], [7.0, 9.78], [6.4, 9.78]], [[3.65, 9.45], [4.25, 9.45], [4.28, 9.78], [3.7, 9.78]]];
  const plaque = [[-1.2, 9.05], [1.2, 9.05], [1.35, 12.05], [-1.35, 12.05]], inner = [[-0.85, 9.4], [0.85, 9.4], [0.97, 11.7], [-0.97, 11.7]];
  const shimaki = band(10.9, 11.72, 12.72), kasagi = band(11.55, 12.72, 13.72);
  const roof = [...range(-11.7, 11.7, 30).map((x) => [x, 15.62 + up(x) * 1.12]), ...range(12.45, -12.45, 30).map((x) => [x, 13.72 + up(x)])];
  const ridge = band(12.1, 15.62, 16.28);
  const L = (l) => P(ring(l));
  const px = { pillar: both(pillar).map(P), front: both(front).map(P), rear: both(rear).map(P), fcap: both(fcap).map(P), rcap: both(rcap).map(P), plaque: P(plaque), roof: P(roof), ridge: P(ridge), kasagi: P(kasagi), shimaki: P(shimaki), nuki: P(nuki) };
  const heads = [px.shimaki, px.kasagi, px.roof, px.ridge];

  const main = [], det = [], fine = [];
  const add = (shape, behind, to = main) => to.push(...cut(L(shape), behind));
  both(pillar).forEach((p) => add(p, [...heads, ...px.front, ...px.fcap]));
  both(front).forEach((p) => add(p, px.fcap)); both(fcap).forEach((p) => add(p, []));
  both(rear).forEach((p) => add(p, [...px.pillar, ...px.rcap])); both(rcap).forEach((p) => add(p, px.pillar));
  for (const y of [5.75, 2.75]) both(tie(y)).forEach((p) => add(p, [...px.pillar, ...px.front, ...px.rear]));
  add(nuki, [...px.pillar, px.plaque, ...px.fcap]);
  wedge.forEach((w) => both(w).forEach((p) => add(p, px.pillar)));
  add(shimaki, [px.plaque]); add(kasagi, [px.plaque]); add(roof, []); add(ridge, []);
  add(plaque, []); add(inner, [], det);
  // the trunk's grain: long strokes that follow its outline, closer together on the side away from the light
  const grain = (cf, wf, y0, y1, ks, seed, behind) => ks.forEach((k, i) => {
    const g0 = y0 + (y1 - y0) * 0.1 * rand(i, seed), g1 = y1 - (y1 - y0) * 0.16 * rand(i, seed + 3);
    const gap = g0 + (g1 - g0) * (0.25 + 0.5 * rand(i, seed + 5)), w = (y1 - y0) * 0.035;
    for (const [a, b] of [[g0, gap - w], [gap + w, g1]]) fine.push(...cut(P(range(a, b, 12).map((y) => [cf(y) + k * wf(y), y])), behind));
  });
  const ks = [-0.72, -0.5, -0.24, 0.04, 0.26, 0.42, 0.56, 0.68, 0.79, 0.89];
  const behind = [px.nuki, ...heads, ...px.front, ...px.fcap, px.plaque];
  grain(c, hw, 0.25, 11.6, ks, 1, []); grain((y) => -c(y), hw, 0.25, 11.6, ks, 2, []);
  for (const sx of [1, -1]) { grain(() => sx * 8.2, () => 0.48, -0.75, 7.5, [-0.3, 0.2, 0.5, 0.75], 4 + sx, []); }
  for (const sx of [1, -1]) { const g = fine.length; grain(() => sx * 3.3, () => 0.4, 0.7, 7, [-0.1, 0.35, 0.65], 9 + sx, px.pillar); }
  // the beams: a few lines along them; the roof: thatch, stroke by stroke
  for (const [w, y] of [[10.75, 11.95], [10.8, 12.48], [11.4, 13.0], [11.45, 13.45], [11.95, 15.95]]) det.push(...cut(P(range(-w, w, 30).map((x) => [x, y + up(x)])), y < 13 ? [px.plaque] : []));
  for (const y of [8.72, 9.22]) det.push(...cut(P([[-8.7, y], [8.7, y]]), [...px.pillar, px.plaque, ...px.fcap]));
  for (let i = 0; i <= 112; i++) {
    const x = -12.15 + (24.3 * i) / 112, a = 0.1 * rand(i, 21), b = 0.12 + 0.75 * rand(i, 22) * rand(i, 23);
    const at = (t) => [x * (0.962 + 0.038 * t), 15.62 + up(x) * 1.12 + (13.72 + up(x) - 15.62 - up(x) * 1.12) * t];
    if (rand(i, 24) > 0.12) fine.push(P([at(a), at(1 - b)])); if (b > 0.45) fine.push(P([at(1 - b + 0.2), at(0.97)]));
  }
  for (const x of [-0.42, 0, 0.42]) det.push(P([[x, 9.8], [x * 1.08, 11.3]]));
  // the shade under the beams
  for (const p of px.pillar) fine.push(...hatchIn(p, Math.max(3, s * 0.14), 0).filter((l) => { const y = (base - l[0][1]) / s; return (y > 10.3 && y < 11.6) || (y > 7.6 && y < 8.4); }));
  const shade = [...px.pillar, ...px.front, ...px.fcap, px.roof, px.ridge, px.kasagi, px.shimaki, px.nuki];
  return { main: path(main), det: path(det), fine: path(fine, "fine"), mainLines: main, detLines: det, fineLines: fine, solid: [...shade, ...px.rear, px.plaque], foot: [...px.pillar, ...px.front, ...px.rear], at: (x, y) => [cx + x * s, base - y * s] };
}

export function plain(cx, base, s) {
  const P = (l) => l.map(([x, y]) => [cx + x * s, base - y * s]);
  const both = (l) => [l, l.map(([x, y]) => [-x, y])];
  const up = (x) => 0.62 * Math.pow(Math.abs(x) / 6.6, 2.6);
  const band = (w, lo, hi, lean = 0) => [...range(-w - lean, w + lean, 22).map((x) => [x, hi + up(x)]), ...range(w, -w, 22).map((x) => [x, lo + up(x)])];
  const post = [[4.28 + 0.46, 0.5], [4.28 - 0.46, 0.5], [3.98 - 0.36, 8.36], [3.98 + 0.36, 8.36]];
  const wrap = [[4.28 + 0.55, 0.5], [4.28 - 0.55, 0.5], [4.24 - 0.52, 1.55], [4.24 + 0.52, 1.55]], stone = [[4.28 - 0.95, 0], [4.28 + 0.95, 0], [4.28 + 0.78, 0.5], [4.28 - 0.78, 0.5]];
  const nuki = [[-5.35, 6.55], [5.35, 6.55], [5.35, 7.2], [-5.35, 7.2]], strut = [[-0.42, 7.2], [0.42, 7.2], [0.42, 8.34], [-0.42, 8.34]];
  const shimaki = band(5.95, 8.34, 8.98), kasagi = band(6.35, 8.98, 9.82, 0.22);
  const px = { post: both(post).map(P), nuki: P(nuki), strut: P(strut), shimaki: P(shimaki), kasagi: P(kasagi), stone: both(stone).map(P), wrap: both(wrap).map(P) };
  const heads = [px.shimaki, px.kasagi], main = [], det = [], fine = [], L = (l) => P(ring(l));
  const add = (shape, behind, to = main) => to.push(...cut(L(shape), behind));
  both(post).forEach((p) => add(p, heads)); both(stone).forEach((p) => add(p, [])); both(wrap).forEach((p) => add(p, [], det));
  add(nuki, px.post); add(strut, []); add(shimaki, []); add(kasagi, []);
  for (const sx of [1, -1]) [-0.5, -0.15, 0.2, 0.45, 0.65, 0.82].forEach((k, i) => {
    const a = 1.7 + 0.6 * rand(i, 31 + sx), b = 8.2 - 0.7 * rand(i, 33 + sx);
    fine.push(...cut(P([[sx * (4.28 - 0.038 * a) + k * 0.42, a], [sx * (4.28 - 0.038 * b) + k * 0.38, b]]), []));
  });
  px.wrap.forEach((p) => fine.push(...hatchIn(p, Math.max(2.6, s * 0.14), -45)));
  for (const [w, y] of [[5.9, 8.66], [6.3, 9.28], [6.4, 9.56]]) det.push(P(range(-w, w, 22).map((x) => [x, y + up(x)])));
  det.push(...cut(P([[-5.3, 6.88], [5.3, 6.88]]), px.post));
  for (const p of px.post) fine.push(...hatchIn(p, Math.max(2.6, s * 0.16), 0).filter((l) => { const y = (base - l[0][1]) / s; return y > 7.5 && y < 8.3; }));
  return { main: path(main), det: path(det), fine: path(fine, "fine"), mainLines: main, detLines: det, fineLines: fine, solid: [...px.post, px.nuki, px.strut, px.shimaki, px.kasagi, ...px.stone], foot: px.stone, at: (x, y) => [cx + x * s, base - y * s] };
}

/** The same shapes upside down in the water: level strokes, broken by the waves. */
export function mirror(solid, base, to, { squash = 0.7, gap = 5.2, seed = 1 } = {}) {
  const out = [];
  let k = 0;
  for (let y = base + 5; y < to; y += gap + k * 0.11, k++) {
    const src = base - (y - base) / squash, hits = [];
    for (const p of solid) {
      const xs = [];
      for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > src !== p[j][1] > src) xs.push(p[j][0] + ((src - p[j][1]) / (p[i][1] - p[j][1])) * (p[i][0] - p[j][0]));
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) hits.push([xs[i], xs[i + 1]]);
    }
    hits.sort((a, b) => a[0] - b[0]);
    const runs = [];
    for (const h of hits) { const l = runs[runs.length - 1]; if (l && h[0] <= l[1] + 1) l[1] = Math.max(l[1], h[1]); else runs.push([...h]); }
    const far = (y - base) / (to - base), sway = Math.sin(k * 0.9 + seed) * (1.5 + 5 * far);
    runs.forEach(([a, b], n) => {
      let x = a + sway - 3 * rand(k, seed + n);
      const e = b + sway + 3 * rand(k, seed + n + 7);
      while (x < e) {
        const len = 16 + 46 * rand(k * 13 + Math.round(x), seed + 2);
        if (rand(k * 7 + Math.round(x), seed + 4) > 0.1 + 0.5 * far) out.push([[x, y], [Math.min(e, x + len), y]]);
        x += len + 4 + 12 * far + 8 * rand(Math.round(x), k);
      }
    });
  }
  return out;
}
/** Open water: short level strokes, thin far away, longer near by; none inside `skip`. */
export function sea([x0, y0, x1, y1], { skip = [], seed = 3, gap = 8, dense = 0.36 } = {}) {
  const out = [];
  let k = 0;
  for (let y = y0; y < y1; y += gap + k * 1.05, k++) {
    const near = (y - y0) / (y1 - y0);
    for (let x = x0 + 40 * rand(k, seed); x < x1; ) {
      const len = 10 + 26 * near + (18 + 50 * near) * rand(Math.round(x), k + seed);
      if (rand(Math.round(x * 3), k * 5 + seed) < dense) out.push([[x, y], [Math.min(x1, x + len), y]]);
      x += len + 22 + 60 * rand(Math.round(x * 1.7), k + seed + 1);
    }
  }
  return out.flatMap((l) => cut(l, skip));
}
/** Hills: a ridge y = f(x) over a level line, and strokes that fall from it. `over` hides them. */
export function hill(f, a, b, HZ, depth, dens, seed, over) {
  const hide = (lines) => lines.flatMap((l) => cut(l, over)).filter((l) => Math.hypot(l[l.length - 1][0] - l[0][0], l[l.length - 1][1] - l[0][1]) > 1.5);
  const top = Array.from({ length: Math.round((b - a) / 9) + 1 }, (_, i) => { const x = a + i * 9; return [x, f(x)]; });
  const body = [...top, [b, HZ], [a, HZ]], slope = [];
  for (let x = a + 4; x < b - 4; x += dens) {
    const k = Math.round(x), y = f(x), dy = (f(x + 6) - f(x - 6)) / 12, lean = Math.max(-1.1, Math.min(1.1, dy * 1.7));
    for (const [from, to] of [[0.02, 0.2 + 0.35 * rand(k, seed)], [0.42 + 0.2 * rand(k, seed + 1), 0.62 + 0.3 * rand(k, seed + 2)]]) if (rand(k, seed + 3 + Math.round(from * 10)) > 0.3) {
      const u = Math.min(depth, HZ - y); slope.push([[x + lean * u * from, y + u * from + 2], [x + lean * u * to * 0.9, y + u * to]]);
    }
  }
  return { body, top: hide([top]), slope: hide(slope.filter((s) => s[1][1] < HZ - 2)) }
}
