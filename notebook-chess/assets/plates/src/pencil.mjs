// The app's own pen, for the plates. Notebook Chess draws every line the way doodle.js
// does (doodle.js:9-88): a seeded xorshift generator, an FNV-1a seed from a name, each straight
// run cut into points and every point nudged sideways, the points joined with curves through
// their midpoints, then a second, lighter pass (0.72 of the width, 0.55 of the ink, 1.5 times
// the wobble, seed + 7919). This file is that method written out as SVG paths, so the plates
// are drawn with the same biro as the board they explain. Plain Node, deterministic.

import { P, r1 } from "./lib.mjs";

export function makeRng(seed) {
  let a = seed >>> 0 || 1;
  return () => {
    a ^= a << 13; a >>>= 0;
    a ^= a >>> 17;
    a ^= a << 5; a >>>= 0;
    return a / 4294967296;
  };
}

export const hashSeed = (...parts) => {
  let h = 2166136261;
  for (const p of parts) {
    const s = String(p);
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
  }
  return h >>> 0;
};

/** doodle.js wobble: points every `step` along each run, each nudged up to `amp` sideways. */
export function wobble(pts, amp, rng, step = 14) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const len = Math.hypot(x2 - x1, y2 - y1);
    const n = Math.max(1, Math.round(len / step));
    for (let s = 0; s < n; s++) {
      const t = s / n;
      const px = x1 + (x2 - x1) * t, py = y1 + (y2 - y1) * t;
      const nx = -(y2 - y1) / (len || 1), ny = (x2 - x1) / (len || 1);
      const k = s === 0 && i === 0 ? amp * 0.35 : amp;
      const d = (rng() * 2 - 1) * k;
      out.push([px + nx * d, py + ny * d]);
    }
  }
  const last = pts[pts.length - 1];
  out.push([last[0] + (rng() * 2 - 1) * amp * 0.35, last[1] + (rng() * 2 - 1) * amp * 0.35]);
  return out;
}

/** The midpoint curve (doodle.js tracePoints) as path data. */
export function curveD(pts) {
  if (pts.length < 2) return "";
  let d = `M${P(pts[0][0], pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y] = pts[i];
    const [nx, ny] = pts[i + 1];
    d += `Q${P(x, y)} ${P((x + nx) / 2, (y + ny) / 2)}`;
  }
  const last = pts[pts.length - 1];
  return d + `L${P(last[0], last[1])}`;
}

/**
 * A biro stroke through pts: the first pass and, unless second is false, the lighter second
 * pass. w is the layer's stroke width (the second pass is drawn at 0.72 of it).
 */
export function pen(pts, { seed = 1, amp = 1.4, step = 16, close = false, second = true, w = 2.6 } = {}) {
  const src = close ? [...pts, pts[0]] : pts;
  const out = [`<path d="${curveD(wobble(src, amp, makeRng(seed), step))}"/>`];
  if (second) out.push(`<path d="${curveD(wobble(src, amp * 1.5, makeRng(seed + 7919), step))}" stroke-width="${r1(w * 0.72)}" opacity="0.55"/>`);
  return out;
}

export const penLine = (x1, y1, x2, y2, o = {}) => pen([[x1, y1], [x2, y2]], o);
export const penRect = (x, y, w, h, o = {}) => pen([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { ...o, close: true });
export function penCircle(cx, cy, r, o = {}) {
  const pts = [];
  for (let i = 0; i <= 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return pen(pts, { step: 12, ...o });
}

/** A biro arrow (doodle.js drawArrow: the shaft, then a two-stroke head at 0.42 rad). */
export function penArrow(x1, y1, x2, y2, { head = 16, seed = 42, ...o } = {}) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const hx = (s) => [x2 - Math.cos(a + s) * head, y2 - Math.sin(a + s) * head];
  return [...pen([[x1, y1], [x2, y2]], { seed, ...o }), ...pen([hx(-0.42), [x2, y2], hx(0.42)], { seed: seed + 3, step: 14, ...o, second: false })];
}

/** Straight hatching clipped to a polygon (even-odd), as one path per segment. */
export function hatchPoly(pts, { spacing = 8, angle = -45, seed = 3, jitter = 0.8 } = {}) {
  const rng = makeRng(seed);
  const a = (angle * Math.PI) / 180;
  const dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const diag = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  const out = [];
  for (let o = -diag; o <= diag; o += spacing) {
    const off = o + (rng() * 2 - 1) * jitter;
    const ox = cx + nx * off, oy = cy + ny * off;
    // intersect the line (ox,oy)+t(dx,dy) with every edge
    const ts = [];
    for (let i = 0; i < pts.length; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
      const ex = bx - ax, ey = by - ay;
      const den = dx * ey - dy * ex;
      if (Math.abs(den) < 1e-9) continue;
      const t = ((ax - ox) * ey - (ay - oy) * ex) / den;
      const u = ((ax - ox) * dy - (ay - oy) * dx) / den;
      if (u >= 0 && u < 1) ts.push(t);
    }
    ts.sort((p, q) => p - q);
    for (let i = 0; i + 1 < ts.length; i += 2) {
      const t0 = ts[i] + 1.2, t1 = ts[i + 1] - 1.2;
      if (t1 - t0 < 2) continue;
      out.push(`<path d="M${P(ox + dx * t0, oy + dy * t0)}L${P(ox + dx * t1, oy + dy * t1)}"/>`);
    }
  }
  return out;
}

// The six piece outlines, copied as data from doodle.js:140-221 (each in a 100 x 100 box,
// base on y = 94), for the plates that show them.
function arcPoints(cx, cy, rx, ry, a0, a1, steps = 18) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const a = a0 + (a1 - a0) * (i / steps);
    pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
  }
  return pts;
}
function baseShape(w = 76) {
  const x0 = 50 - w / 2, x1 = 50 + w / 2;
  return [[x0, 94], [x0 + 6, 84], [x1 - 6, 84], [x1, 94]];
}
export { arcPoints, baseShape };

/** doodle.js:147-221, the outlines, extra strokes and dots of the pieces drawn on the plates. */
export const PIECES = {
  p: {
    outline: [
      ...baseShape(52),
      [62, 84], [57, 72], [55, 60],
      ...arcPoints(50, 42, 15, 15, 0.18 * Math.PI, 1.82 * Math.PI, 20).reverse(),
      [45, 60], [43, 72], [38, 84],
    ],
    extras: [],
    dots: [],
  },
  r: {
    outline: [
      ...baseShape(74),
      [68, 84], [65, 74], [65, 40],
      [72, 40], [72, 22], [64, 22], [64, 30], [56, 30], [56, 22],
      [44, 22], [44, 30], [36, 30], [36, 22], [28, 22], [28, 40],
      [35, 40], [35, 74], [32, 84],
    ],
    extras: [[[32, 40], [68, 40]]],
    dots: [],
  },
  n: {
    outline: [
      [24, 94], [76, 94], [70, 84],
      [72, 70], [76, 54], [74, 38], [66, 26],
      [58, 20], [60, 8], [50, 18], [44, 10], [42, 22],
      [32, 28], [24, 38], [16, 50], [18, 59], [28, 58],
      [34, 66], [32, 78], [30, 84],
    ],
    extras: [[[57, 23], [66, 46]], [[62, 20], [70, 40]], [[20, 56], [28, 54]]],
    dots: [[33, 36, 2.4]],
  },
  b: {
    outline: [
      [28, 94], [72, 94], [66, 84], [62, 76],
      [67, 70], [62, 62], [64, 48], [58, 32], [52, 20], [54, 13],
      [46, 13], [48, 20], [42, 32], [36, 48], [38, 62],
      [33, 70], [38, 76], [34, 84],
    ],
    extras: [[[33, 70], [67, 70]], [[57, 29], [47, 44]], [[36, 84], [64, 84]]],
    dots: [[50, 9, 5]],
  },
  q: {
    outline: [
      ...baseShape(78),
      [70, 84], [66, 72], [68, 54],
      [74, 30], [66, 44], [60, 24], [54, 44], [50, 20],
      [46, 44], [40, 24], [34, 44], [26, 30],
      [32, 54], [34, 72], [30, 84],
    ],
    extras: [[[32, 58], [68, 58]]],
    dots: [[74, 27, 3.4], [60, 21, 3.4], [50, 17, 3.4], [40, 21, 3.4], [26, 27, 3.4]],
  },
};

/**
 * A piece drawn the way drawPiece does (doodle.js:232-266), scaled from its 100 box to `size`
 * with its box's top-left at (x, y): the outline (step 13, amp 1.0) and extras (step 11,
 * amp 0.9) in the box's own units, so the wobble is the app's. Returns { main, det, dots }.
 */
export function piece(type, x, y, size, { seed = 1, hatch = false, w = 2.6 } = {}) {
  const s = PIECES[type], k = size / 100;
  const tf = (pts) => pts.map(([px, py]) => [x + px * k, y + py * k]);
  const wob = (pts, amp, step, sd) => tf(wobble(pts, amp, makeRng(sd), step));
  const src = [...s.outline, s.outline[0]];
  const main = [
    `<path d="${curveD(wob(src, 1.0, 13, seed))}"/>`,
    `<path d="${curveD(wob(src, 1.5, 13, seed + 7919))}" stroke-width="${r1(w * 0.72)}" opacity="0.55"/>`,
  ];
  const det = s.extras.map((seg) => `<path d="${curveD(wob(seg, 0.9, 11, seed + 5))}"/>`);
  if (hatch) det.push(...hatchPoly(tf(s.outline), { spacing: 3.8 * k, angle: -45, seed: seed + 11 }));
  const dots = s.dots.map(([cx, cy, r]) => [x + cx * k, y + cy * k, r * k]);
  return { main, det, dots };
}
