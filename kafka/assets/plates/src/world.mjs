// world: the things this film is made of, each drawn once and used at any size.
//   the desk under a lamp   a computer's memory: what lies on it lasts as long as the light
//   the iron chest          its disk: a reel behind a round window, wound by one crank
//   the paper roll          the list, one cell a message, written at its blank end
//   the numbering stamp     Kafka: it gives each message the next number
// Every part is measured from the desk's front left foot, so a scene can find any cell of any desk.

import { view, hatch, arc, circ, ell, spiral, bez } from "./engrave.mjs";

// ---------------------------------------------------------------- measures (world units)
export const M = {
  H: 312, D: 330, slab: 26, apron: 62, // the desk
  T0: 78, T1: 228, cell: 112, x0: 14, // the paper: its two edges, a cell, where the first one starts
  rollR: 50, roller: 16, rx: -44, // the blank roll; the small roller at the desk's left edge
  cH: 232, cY0: 10, cY1: 300, cx1: -14, // the chest
};
export const DESK = { ox: 486, oy: 828, s: 1, W: 1004, chest: 388, roll: 890 };
/** The same desk from close by: the paper's first five cells. */
export const NEAR = { ox: 96, oy: 1421, s: 2, W: 700, roll: 628 };
export const THREE = [0, 1, 2].map((i) => ({ ox: 40 + 158 + i * 510, oy: 800, s: 0.58, W: 474, chest: 262, roll: 412 }));
/** The chest by itself, at the right of its plate. */
export const VAULT = { ox: 1462, oy: 826, s: 1.36, W: 0, chest: 388 };
/** The machine the reader asks, at the left of its plate. */
export const ASKED = { ox: 262, oy: 828, s: 0.82, W: 620, chest: 262, roll: 552 };
export const viewOf = (m) => view(m.ox, m.oy, m.s);

/** The four corners of cell i of the paper, then its middle. */
export function cellAt(m, i, from = M.x0) {
  const p = viewOf(m), X0 = from + i * M.cell, X1 = X0 + M.cell;
  return { quad: [p(X0, M.T0, M.H), p(X1, M.T0, M.H), p(X1, M.T1, M.H), p(X0, M.T1, M.H)], mid: p((X0 + X1) / 2, (M.T0 + M.T1) / 2, M.H) };
}
/** Where the reel's middle is, on the front of the chest. */
export const reelAt = (m) => { const p = viewOf(m); return p(M.cx1 - m.chest / 2, M.cY0, 100); };
export const REEL = 84;

// ---------------------------------------------------------------- solids
/** A box: front, top and right side. The side is hatched. */
export function box(sh, p, [x0, x1], [y0, y1], [z0, z1], { layer = "main", side = 8, ang = -64 } = {}) {
  const r = [p(x1, y0, z0), p(x1, y1, z0), p(x1, y1, z1), p(x1, y0, z1)];
  sh.face([p(x0, y0, z0), p(x1, y0, z0), p(x1, y1, z0), p(x1, y1, z1), p(x0, y1, z1), p(x0, y0, z1)]);
  if (side) sh.add("det", hatch(r, side, ang));
  sh.stroke(layer, [p(x0, y0, z0), p(x1, y0, z0), p(x1, y0, z1), p(x0, y0, z1)], true);
  sh.stroke(layer, [p(x0, y0, z1), p(x0, y1, z1), p(x1, y1, z1), p(x1, y0, z1)]);
  sh.stroke(layer, [p(x1, y1, z1), p(x1, y1, z0), p(x1, y0, z0)]);
}

/** A cylinder lying along Y: the paper roll and the small roller. */
export function barrel(sh, p, X, Z, r, y0, y1, { layer = "main", tone = 0 } = {}) {
  const [ax, ay] = p(X, y0, Z), [bx, by] = p(X, y1, Z), R = r * p.s, d = Math.atan2(by - ay, bx - ax), h = Math.PI / 2;
  const front = arc(ax, ay, R, d + h, d + h + Math.PI), back = arc(bx, by, R, d - h, d + h);
  sh.face([...front, ...back]);
  // tone: strokes along the barrel, on the side away from the light
  for (let i = 0; i < tone; i++) {
    const a = d + h * (0.94 - 0.12 * i);
    sh.add("det", [[[ax + R * Math.cos(a), ay + R * Math.sin(a)], [bx + R * Math.cos(a), by + R * Math.sin(a)]]]);
  }
  sh.stroke(layer, back);
  sh.stroke(layer, [back[back.length - 1], front[0]]);
  sh.stroke(layer, [front[front.length - 1], back[0]]);
  sh.stroke(layer, circ(ax, ay, R));
  return { front: [ax, ay], back: [bx, by], R };
}

// ---------------------------------------------------------------- the iron chest
export function chest(sh, m, { wound = 3.2, fine = true, name = true } = {}) {
  const p = viewOf(m), s = m.s, x1 = M.cx1, x0 = x1 - m.chest, y0 = M.cY0, y1 = M.cY1;
  box(sh, p, [x0, x1], [y0, y1], [0, M.cH], { side: 7 * Math.max(0.8, s), ang: -64 });
  const f = (u, v) => p(x0 + u, y0, v); // a point on the front, u from its left, v from the floor
  // the lid and its seam
  sh.add("main", [[f(0, M.cH - 40), f(m.chest, M.cH - 40)]]);
  sh.add("det", [[f(0, M.cH - 46), f(m.chest, M.cH - 46)]]);
  // two iron straps, over the front and across the lid
  for (const u of [26, m.chest - 48]) {
    for (const k of [0, 22]) {
      sh.add("main", [[f(u + k, 0), f(u + k, M.cH)]], 1.9);
      if (u < 40) sh.add("main", [[p(x0 + u + k, y0, M.cH), p(x0 + u + k, y1, M.cH)]], 1.9);
    }
    const riv = fine ? 7 : 4;
    sh.add("det", Array.from({ length: riv }, (_, i) => circ(...f(u + 11, 14 + (i * (M.cH - 28)) / (riv - 1)), 3.4 * Math.max(s, 0.75), 2)));
    if (fine && u < 40) sh.add("det", Array.from({ length: 5 }, (_, i) => circ(...p(x0 + u + 11, y0 + 30 + i * 58, M.cH), 2.8, 2)));
  }
  // the round window and its bolts
  const [cx, cy] = reelAt(m), R = REEL * s;
  sh.face(circ(cx, cy, R + 12 * s));
  sh.stroke("main", circ(cx, cy, R + 12 * s));
  sh.stroke("main", circ(cx, cy, R), false, 1.9);
  if (fine) sh.add("det", Array.from({ length: 16 }, (_, i) => circ(cx + (R + 6) * Math.cos((i * Math.PI) / 8), cy + (R + 6) * Math.sin((i * Math.PI) / 8), 2, 2)));
  // the dark behind the reel, the reel's flange, and the paper wound on it
  const dark = [...circ(cx, cy, R - 1)];
  const F = 68 * s;
  sh.add("det", hatch(dark, 5.2 * Math.max(0.75, s), -45));
  sh.face(circ(cx, cy, F));
  sh.stroke("main", circ(cx, cy, F), false, 1.9);
  if (wound) sh.stroke("det", spiral(cx, cy, 20 * s, (20 + wound * 7) * s, wound * (fine ? 1.6 : 1), 0.6, 4));
  sh.stroke("main", circ(cx, cy, 13 * s, 3), false, 1.9);
  // a name plate on the lid
  if (name) {
    const w = 118, u = m.chest / 2 - w / 2;
    sh.face([f(u, M.cH - 35), f(u + w, M.cH - 35), f(u + w, M.cH - 5), f(u, M.cH - 5)]);
    sh.stroke("det", [f(u, M.cH - 35), f(u + w, M.cH - 35), f(u + w, M.cH - 5), f(u, M.cH - 5)], true);
  }
  // the slot the paper goes through
  sh.stroke("main", [p(M.rx - 26, M.T0 - 14, M.cH), p(M.rx - 6, M.T0 - 14, M.cH), p(M.rx - 6, M.T1 + 14, M.cH), p(M.rx - 26, M.T1 + 14, M.cH)], true, 1.9);
}
/** The crank on the reel: an arm and a knob. Drawn pointing up; a scene turns it. */
export const crankD = (m) => {
  const [cx, cy] = reelAt(m), s = m.s;
  const L = 58 * s, w = 5.5 * s;
  return { cx, cy, arm: `M${cx - w} ${cy + 10 * s}V${cy - L}M${cx + w} ${cy + 10 * s}V${cy - L}`, body: [cx - w, cy - L, 2 * w, L + 10 * s], knob: [cx, cy - L - 8 * s, 12 * s], hub: [cx, cy, 8 * s] };
};

// ---------------------------------------------------------------- the desk
export function desk(sh, m, { fine = true, name = true } = {}) {
  const p = viewOf(m), { W } = m, { D, H, slab, apron } = M, leg = 34;
  const z = H - slab;
  for (const x of [20, W - 20 - leg]) box(sh, p, [x, x + leg], [D - 16 - leg, D - 16], [0, z], { side: 8 * Math.max(0.8, m.s) });
  box(sh, p, [16, W - 16], [16, D - 16], [z - apron, z], { side: 7 * Math.max(0.8, m.s) });
  // the shade under the top, then drawers and a name plate
  const a = (u, v) => p(16 + u, 16, z - apron + v), w = W - 32;
  sh.add("det", hatch([a(0, apron - 12), a(w, apron - 12), a(w, apron), a(0, apron)], 6 * Math.max(0.8, m.s), -60));
  const plate = 190, mid = w / 2;
  const drawers = fine ? [[34, mid - plate / 2 - 30], [mid + plate / 2 + 30, w - 34]] : [];
  for (const [u0, u1] of drawers) {
    sh.stroke("det", [a(u0, 10), a(u1, 10), a(u1, 44), a(u0, 44)], true);
    const c = a((u0 + u1) / 2, 27);
    sh.stroke("main", circ(c[0], c[1], 5.5, 2), false, 1.9);
  }
  if (name) {
    sh.face([a(mid - plate / 2, 8), a(mid + plate / 2, 8), a(mid + plate / 2, 46), a(mid - plate / 2, 46)]);
    sh.stroke("det", [a(mid - plate / 2, 8), a(mid + plate / 2, 8), a(mid + plate / 2, 46), a(mid - plate / 2, 46)], true);
  }
  for (const x of [20, W - 20 - leg]) box(sh, p, [x, x + leg], [10, 10 + leg], [0, z], { side: 8 * Math.max(0.8, m.s) });
  box(sh, p, [0, W], [0, D], [z, H], { side: 6 * Math.max(0.8, m.s), ang: -64 });
  if (fine) sh.add("det", [[p(10, 0, z + 8), p(W - 10, 0, z + 8)]]);
}
/** The middles of the two name plates. */
export const nameAt = (m) => {
  const p = viewOf(m), z = M.H - M.slab - M.apron;
  return { memory: p(16 + (m.W - 32) / 2, 16, z + 27), disk: p(M.cx1 - m.chest / 2, M.cY0, M.cH - 20) };
};

/** The paper: from the chest's slot, over the roller, along the desk to the blank roll. */
export function paper(sh, m, { fed = true, start = M.x0, turns = 5 } = {}) {
  const p = viewOf(m), { T0, T1, H, rx, roller: r } = M, X = m.roll;
  // the strip that hangs from the roller into the chest
  const hang = [p(rx - r, T0, M.cH), p(rx - r, T1, M.cH), p(rx - r, T1, H - r), p(rx - r, T0, H - r)];
  if (fed) {
    sh.face(hang);
    sh.add("main", [[hang[0], hang[3]]]);
    sh.add("main", [[hang[1], hang[2]]]);
  }
  if (fed) barrel(sh, p, rx, H - r, r - 1, T0 - 12, T1 + 12, { tone: 2 });
  // over the roller and across the desk
  const over = Array.from({ length: 7 }, (_, i) => { const a = Math.PI + (i * Math.PI) / 12; return [rx + r * Math.cos(a), H - r - r * Math.sin(a)]; });
  const edge = (Y) => [...(fed ? over : [[start, H]]).map(([x, z]) => p(x, Y, z)), p(X, Y, H)];
  const e0 = edge(T0), e1 = edge(T1);
  sh.face([...e0, ...[...e1].reverse()]);
  sh.stroke("main", e0);
  sh.stroke("main", e1);
  if (!fed) sh.stroke("main", [e0[0], e1[0]]);
  // the blank roll
  const b = barrel(sh, p, X, H + M.rollR, M.rollR, T0, T1, { tone: 4 });
  sh.stroke("det", spiral(b.front[0], b.front[1], 15 * m.s, 45 * m.s, turns, 1, 4));
  sh.stroke("main", circ(b.front[0], b.front[1], 13 * m.s, 3), false, 1.9);
  return b;
}

/** A lamp on a cord. (x, y) is the middle of its rim, w half the rim's width. */
export function lamp(sh, x, y, w = 116, top = 100, h = 70) {
  sh.add("main", [[[x, top], [x, y - h - 22]]]);
  sh.stroke("main", [[x - 9, y - h - 22], [x + 9, y - h - 22], [x + 14, y - h], [x - 14, y - h]], true, 1.9);
  const L = bez([x - 16, y - h], [x - 40, y - h + 8], [x - w * 0.86, y - 28], [x - w, y]), Rr = L.map(([a, b]) => [2 * x - a, b]);
  const rim = ell(x, y, w, w * 0.13, 0, Math.PI * 2, 5);
  // the bulb, half below the rim
  sh.stroke("main", arc(x, y + 4, w * 0.15, 0.1, Math.PI - 0.1, 3), false, 1.9);
  sh.face([...L, ...Rr.reverse()]);
  sh.stroke("main", L);
  sh.stroke("main", L.map(([a, b]) => [2 * x - a, b]));
  sh.stroke("main", [[x - 16, y - h], [x + 16, y - h]]);
  sh.stroke("main", rim, false, 1.9);
  // tone down one side of the shade
  const tone = [];
  for (let i = 0; i < 6; i++) {
    const k = 0.94 - i * 0.12;
    tone.push(L.slice(4).map(([a, b]) => [x + (x - a) * k, b]).filter(([a, b]) => b < y - w * 0.13 * Math.sqrt(Math.max(0, 1 - ((a - x) / w) ** 2)) - 3));
  }
  sh.add("det", tone.filter((t) => t.length > 1));
}
/** The light of a lamp: a pale cone to a pool on the desk, with a few rays. SVG, for `under`. */
export function light(m, lx, ly, w, { X = m.W * 0.47, rx = m.W * 0.47, ry = 150, rays = 9 } = {}) {
  const p = viewOf(m), Y = 160, c = p(X, Y, M.H);
  const pool = Array.from({ length: 49 }, (_, i) => { const a = (i / 48) * Math.PI * 2; return p(X + rx * Math.cos(a), Y + ry * Math.sin(a), M.H); });
  const xs = pool.map(([x]) => x), l = pool[xs.indexOf(Math.min(...xs))], r = pool[xs.indexOf(Math.max(...xs))];
  const d = (pts) => "M" + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
  const low = pool.filter(([x, y]) => y >= Math.min(l[1], r[1]) - 1 && y >= c[1] - 60);
  low.sort((a, b) => a[0] - b[0]);
  const ray = Array.from({ length: rays }, (_, i) => {
    const t = (i + 0.5) / rays, a = [lx - w * 0.8 + 1.6 * w * t, ly + 22], b = p(X - rx * 0.9 + rx * 1.8 * t, Y + 40, M.H);
    const at = (k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    return `<path class="ray" d="${d([at(0.12), at(0.12 + 0.3 * (i % 2 ? 0.8 : 1))])}"/>`;
  });
  return { cone: `<path class="cone" stroke="none" d="${d([[lx - w, ly], ...low, [lx + w, ly]])}Z"/>`, pool: `<path class="pool" stroke="none" d="${d(pool)}Z"/>`, rays: ray };
}

/** The floor: a line, and the shade the furniture throws on it. */
export function floor(sh, y, x0, x1, shade = []) {
  sh.add("con", [[[x0, y], [x1, y]]]);
  for (const [a, b] of shade) sh.add("det", Array.from({ length: 4 }, (_, i) => [[a + i * 16, y + 7 + i * 6], [b - i * 34, y + 7 + i * 6]]).filter(([p, q]) => q[0] - p[0] > 24));
}
