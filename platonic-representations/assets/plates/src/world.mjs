// The film's recurring drawings, as geometry. Scenes and plates both take them from here, so a
// thing that comes back is the same thing:
//
//   the map        one coastline, two ways to lay the streets inside it (frames 01, 12, 14, 17, 20)
//   the wall       a thousand and twenty-four things, 32 by 32 (04, 14)
//   the hundred    ten lists of ten places, matched ones filled (09, 15, 17, 18)
//   the two icons  an eye for the one that sees, a book for the one that reads
//
// Everything is worked out from fixed seeds: the same drawing every time.

import { NAME_LENGTHS } from "./names.mjs";

export const r1 = (n) => Math.round(n * 10) / 10;
const p1 = (x, y) => `${r1(x)} ${r1(y)}`;
export const rng = (a) => () => {
  a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ------------------------------------------------------------------ the map
// A sheet is 640 by 430. Its middle is at 0,-18, where the island's is; the violin is near 0,0.
export const MAP = { w: 640, h: 430, cy: -18, rx: 212, ry: 146 };
const bump = (t, at, w, h) => {
  let d = Math.abs(t - at) % (2 * Math.PI);
  if (d > Math.PI) d = 2 * Math.PI - d;
  return h * Math.exp(-((d / w) ** 2));
};
const low = (t) =>
  1 + 0.1 * Math.cos(2 * t + 0.5) + 0.1 * Math.cos(3 * t - 1.1) + 0.055 * Math.cos(5 * t + 2.0)
  - bump(t, -0.95, 0.2, 0.34) + bump(t, -0.42, 0.22, 0.17) - bump(t, 1.95, 0.24, 0.2) + bump(t, 2.75, 0.17, 0.2);
// the small capes and coves: many waves of random size, none of them regular
const COVES = (() => { const R = rng(41); return Array.from({ length: 46 }, (_, i) => ({ k: 6 + i, a: (0.2 * Math.pow(R(), 1.6)) / Math.pow(6 + i, 0.78), p: R() * 6.283 })); })();
const high = (t) => COVES.reduce((s, { k, a, p }) => s + a * Math.cos(k * t + p), 0);
const rim = (t, off = 0, rough = 1) => {
  const r = low(t) + rough * high(t);
  return [r * MAP.rx * Math.cos(t) + off * Math.cos(t), r * MAP.ry * Math.sin(t) + off * Math.sin(t)];
};
const ringPts = (n, off, rough) => Array.from({ length: n }, (_, i) => rim((i / n) * 2 * Math.PI, off, rough));
const closed = (pts) => `M${pts.map(([x, y]) => p1(x, y)).join("L")}Z`;
export const COAST = closed(ringPts(420, 0, 1));
/** Waterlining: the sea's contour lines, fainter and smoother the further out. */
export const WATER = [8, 17, 28].map((o, i) => closed(ringPts(300, o, 0.75 - i * 0.25)));
const coastPts = ringPts(420, 0, 1);
export const onLand = (x, y, margin = 0) => {
  const t = Math.atan2(y / MAP.ry, x / MAP.rx);
  const r = low(t) + high(t);
  return Math.hypot(x / MAP.rx, y / MAP.ry) < r - margin;
};

/** Two things both maps hold, close to each other on both, not in the same place. */
export const PINS = { A: { violin: [-26, 22], guitar: [52, -14] }, B: { violin: [-12, 4], guitar: [-78, 44] } };

function points(seed, n, fixed) {
  const R = rng(seed), out = fixed.map((p) => [...p]);
  while (out.length < n) {
    let best = null, bd = -1;
    for (let c = 0; c < 14; c++) {
      let x, y;
      do { x = (R() * 2 - 1) * MAP.rx * 1.4; y = (R() * 2 - 1) * MAP.ry * 1.4; } while (!onLand(x, y, 0.07));
      const d = Math.min(...out.map(([a, b]) => Math.hypot(a - x, b - y)));
      if (d > bd) { bd = d; best = [x, y]; }
    }
    out.push(best);
  }
  return out;
}
/** Each thing joined to the things next to it (a relative neighbourhood graph): the streets. */
function streets(pts) {
  const e = [];
  const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  for (let i = 0; i < pts.length; i++)
    for (let j = i + 1; j < pts.length; j++) {
      const d = D(pts[i], pts[j]);
      if (d > 120) continue;
      let ok = true;
      for (let m = 0; m < pts.length && ok; m++) if (m !== i && m !== j && Math.max(D(pts[i], pts[m]), D(pts[j], pts[m])) < d) ok = false;
      if (!ok) continue;
      // a street does not cross the water
      const mx = (pts[i][0] + pts[j][0]) / 2, my = (pts[i][1] + pts[j][1]) / 2;
      if (onLand(mx, my, 0.02)) e.push([i, j, d]);
    }
  return e;
}
/** The main roads: the shortest ways between far corners of the island. */
function roads(pts, e, ends) {
  const adj = pts.map(() => []);
  e.forEach(([i, j, d], k) => { adj[i].push([j, d, k]); adj[j].push([i, d, k]); });
  const near = ([x, y]) => pts.reduce((b, p, i) => (Math.hypot(p[0] - x, p[1] - y) < Math.hypot(pts[b][0] - x, pts[b][1] - y) ? i : b), 0);
  const used = new Set();
  for (const [a, b] of ends) {
    const s = near(a), t = near(b), dist = pts.map(() => Infinity), prev = [], done = new Set();
    dist[s] = 0;
    for (;;) {
      let u = -1;
      for (let i = 0; i < pts.length; i++) if (!done.has(i) && dist[i] < Infinity && (u < 0 || dist[i] < dist[u])) u = i;
      if (u < 0 || u === t) break;
      done.add(u);
      for (const [v, d, k] of adj[u]) if (dist[u] + d < dist[v]) { dist[v] = dist[u] + d; prev[v] = [u, k]; }
    }
    for (let v = t; prev[v]; v = prev[v][0]) used.add(prev[v][1]);
  }
  return used;
}
function town(seed, pins, ends) {
  const pts = points(seed, 118, [pins.violin, pins.guitar]);
  const e = streets(pts), main = roads(pts, e, ends);
  const d = (i) => `M${p1(...pts[e[i][0]])}L${p1(...pts[e[i][1]])}`;
  // sort the streets by how far they are from the violin, so that they spread out from it
  const far = (i) => Math.hypot((pts[e[i][0]][0] + pts[e[i][1]][0]) / 2 - pins.violin[0], (pts[e[i][0]][1] + pts[e[i][1]][1]) / 2 - pins.violin[1]);
  const order = e.map((_, i) => i).sort((a, b) => far(a) - far(b));
  return { pts, edges: e, main, lanes: order.filter((i) => !main.has(i)).map(d), mains: order.filter((i) => main.has(i)).map(d) };
}
export const TOWN = {
  A: town(7, PINS.A, [[[-250, -40], [230, 40]], [[-30, -140], [20, 130]]]),
  B: town(23, PINS.B, [[[-190, 110], [210, -70]], [[-150, -110], [110, 120]], [[40, -120], [-80, 44]]]),
};

/** The sheet's border: two rules and a ladder of dark and light between them, and a graticule. */
export const FRAME = (() => {
  const { w, h, cy } = MAP, x = -w / 2, y = cy - h / 2, g = 9, n = 16, m = 11;
  let lad = "";
  for (let i = 0; i < n; i += 2) lad += `M${p1(x + (i * w) / n, y + g / 2)}H${r1(x + ((i + 1) * w) / n)}M${p1(x + ((i + 1) * w) / n, y + h - g / 2)}H${r1(x + ((i + 2) * w) / n)}`;
  for (let i = 0; i < m; i += 2) lad += `M${p1(x + g / 2, y + (i * h) / m)}V${r1(y + ((i + 1) * h) / m)}M${p1(x + w - g / 2, y + (i * h) / m)}V${r1(y + ((i + 1) * h) / m)}`;
  const grat = [];
  for (let i = 1; i < 6; i++) { const u = x + (i * w) / 6, b = (i - 3) * 7; grat.push(`M${p1(u, y + g)}Q${p1(u + b, cy)} ${p1(u, y + h - g)}`); }
  for (let i = 1; i < 4; i++) { const v = y + (i * h) / 4; grat.push(`M${p1(x + g, v)}Q${p1(0, v + 12)} ${p1(x + w - g, v)}`); }
  return {
    outer: `M${p1(x, y)}H${r1(x + w)}V${r1(y + h)}H${r1(x)}Z`,
    inner: `M${p1(x + g, y + g)}H${r1(x + w - g)}V${r1(y + h - g)}H${r1(x + g)}Z`,
    ladder: lad, lw: g - 2, grat,
  };
})();
const P = `pathLength="100"`;
const path = (d, cls = "", sw) => `<path ${P}${cls ? ` class="${cls}"` : ""}${sw ? ` stroke-width="${sw}"` : ""} d="${d}"/>`;
/** The empty sheet (border, graticule), as SVG groups. */
export const sheet = () => `<g class="m-frame">${path(FRAME.outer, "paper", 1.8)}${path(FRAME.inner, "", 1.2)}<path ${P} class="ladder" stroke-width="${FRAME.lw}" d="${FRAME.ladder}"/></g><g class="m-grat" stroke-width="0.9">${FRAME.grat.map((d) => path(d)).join("")}</g>`;
export const coast = () => `<g class="m-water" stroke-width="0.9">${WATER.map((d) => path(d)).join("")}</g><g class="m-coast" stroke-width="2.6">${path(COAST)}</g>`;
export const lanes = (T) => `<g class="m-lanes" stroke-width="1.25">${TOWN[T].lanes.map((d) => path(d)).join("")}</g><g class="m-mains" stroke-width="3">${TOWN[T].mains.map((d) => path(d)).join("")}</g>`;
export const mapCss = (sc) => `
${sc} .map path { fill: none; stroke-dasharray: 100 110; stroke: var(--ink); stroke-linejoin: round; stroke-linecap: round; }
${sc} .map .m-frame .paper { fill: var(--surface); }
${sc} .map .ladder { stroke-linecap: butt; stroke: var(--ink2); }
${sc} .map .m-grat path { stroke: var(--con); }
${sc} .map .m-water path { stroke: var(--muted); opacity: 0.55; }
${sc} .map .m-coast path { stroke: var(--ink); }
${sc} .map .m-lanes path { stroke: var(--ink2); }
${sc} .map .m-mains path { stroke: var(--ink); }
`;

// ------------------------------------------------------------------ the wall
// 32 by 32 tiles of 20: a small mark for each thing, or a rule as long as its name.
export const WALL = { n: 32, t: 20, side: 640 };
const order = (() => {
  const R = rng(11), a = Array.from({ length: 1024 }, (_, i) => i);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
})();
const glyph = (k, x, y, s) => {
  const a = s, b = s * 0.72;
  switch (k) {
    case 0: return `M${p1(x - a, y)}a${r1(a)} ${r1(a)} 0 1 0 ${r1(2 * a)} 0a${r1(a)} ${r1(a)} 0 1 0 ${r1(-2 * a)} 0`;
    case 1: return `M${p1(x - b, y - b)}h${r1(2 * b)}v${r1(2 * b)}h${r1(-2 * b)}z`;
    case 2: return `M${p1(x, y - a)}l${r1(a)} ${r1(a)}l${r1(-a)} ${r1(a)}l${r1(-a)} ${r1(-a)}z`;
    case 3: return `M${p1(x, y - a)}l${r1(a)} ${r1(1.7 * a)}h${r1(-2 * a)}z`;
    case 4: return `M${p1(x - b, y - b)}l${r1(2 * b)} ${r1(2 * b)}M${p1(x + b, y - b)}l${r1(-2 * b)} ${r1(2 * b)}`;
    case 5: return `M${p1(x - a, y)}h${r1(2 * a)}M${p1(x, y - a)}v${r1(2 * a)}`;
    case 6: return `M${p1(x - a, y + b)}q${r1(a)} ${r1(-3 * b)} ${r1(2 * a)} 0z`;
    case 7: return `M${p1(x - a, y)}q${r1(a / 2)} ${r1(-a)} ${r1(a)} 0t${r1(a)} 0`;
    case 8: return `M${p1(x - b, y + a)}v${r1(-1.4 * a)}a${r1(b)} ${r1(b)} 0 0 1 ${r1(2 * b)} 0v${r1(1.4 * a)}z`;
    case 9: return `M${p1(x - a, y - b)}h${r1(2 * a)}l${r1(-a * 0.5)} ${r1(2 * b)}h${r1(-a)}z`;
    default: return `M${p1(x - a * 0.4, y + a)}l${r1(a * 0.8)} ${r1(-2 * a)}M${p1(x - a * 0.4 - 2.4, y + a * 0.5)}l5 2.6`;
  }
};
/** Rows of marks (one path a row). skip: tiles left for drawings, as "col,row". */
export function marks({ skip = [], s = 5.4, seed = 3 } = {}) {
  const R = rng(seed), no = new Set(skip), out = [];
  for (let r = 0; r < WALL.n; r++) {
    let d = "";
    for (let c = 0; c < WALL.n; c++) {
      const k = Math.floor(R() * 11), z = s * (0.82 + R() * 0.32);
      if (!no.has(`${c},${r}`)) d += glyph(k, c * WALL.t + WALL.t / 2, r * WALL.t + WALL.t / 2, z);
    }
    out.push(d);
  }
  return out;
}
/** Rows of names: each a rule as long as the name is, in the same shuffled order. */
export function rules({ skip = [] } = {}) {
  const no = new Set(skip), out = [];
  for (let r = 0; r < WALL.n; r++) {
    let d = "";
    for (let c = 0; c < WALL.n; c++) {
      if (no.has(`${c},${r}`)) continue;
      const len = NAME_LENGTHS[order[r * WALL.n + c]], x = c * WALL.t + 3.5, y = r * WALL.t;
      const u = (n) => Math.min(13, Math.max(3, n * 1.15));
      d += len <= 11 ? `M${p1(x, y + 10)}h${r1(u(len))}` : `M${p1(x, y + 7.4)}h13M${p1(x, y + 12.8)}h${r1(u(len - 11))}`;
    }
    out.push(d);
  }
  return out;
}
export const GRID = (() => {
  let d = "";
  for (let i = 0; i <= WALL.n; i++) d += `M${i * WALL.t} 0V${WALL.side}M0 ${i * WALL.t}H${WALL.side}`;
  return d;
})();

// ------------------------------------------------------------------ a hundred places
/** Ten lists of ten places. value: how many of the hundred matched (a part of a place is filled
 *  in part). Returns an SVG string `size` px wide; each filled place is a rect.f. */
export function hundred(value, size, { id = "", cls = "", from = 0 } = {}) {
  const t = size / 10, g = t * 0.16, w = t - g, rx = r1(t * 0.12);
  let base = "", f = "";
  for (let i = 0; i < 100; i++) base += `<rect x="${r1((i % 10) * t + g / 2)}" y="${r1(Math.floor(i / 10) * t + g / 2)}" width="${r1(w)}" height="${r1(w)}" rx="${rx}"/>`;
  for (let i = from; i < Math.ceil(value - 1e-9); i++) {
    const part = Math.min(1, value - i);
    f += `<rect class="f" x="${r1((i % 10) * t + g / 2)}" y="${r1(Math.floor(i / 10) * t + g / 2)}" width="${r1(w * part)}" height="${r1(w)}" rx="${part < 0.4 ? 1.5 : rx}"/>`;
  }
  return `<svg class="hundred ${cls}"${id ? ` id="${id}"` : ""} viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><g class="b">${base}</g><g class="fs">${f}</g></svg>`;
}
export const hundredCss = (sc) => `
${sc} .hundred { position: absolute; overflow: visible; display: block; }
${sc} .hundred .b rect { fill: color-mix(in oklab, var(--ink) 4%, transparent); stroke: var(--con); stroke-width: 1.5; }
${sc} .hundred .f { fill: var(--link); }
`;

// ------------------------------------------------------------------ the two icons
// Both fit a 64 by 64 square: an eye for the one that sees, an open book for the one that reads.
// They are the emblems on the two machines of frame 01, and head their lists from then on.
export const ICON = {
  sees: `<path ${P} d="M3 32C13 15 23 9 32 9S51 15 61 32C51 49 41 55 32 55S13 49 3 32Z"/><circle ${P} cx="32" cy="32" r="14"/><circle ${P} cx="32" cy="32" r="5.5"/><path ${P} d="M24 28.5A9 9 0 0 1 29 23.6"/>`,
  reads: `<path ${P} d="M32 14C24 8 13 7 3 10V51C13 48 24 49 32 55C40 49 51 48 61 51V10C51 7 40 8 32 14Z"/><path ${P} d="M32 14V55"/><path ${P} d="M11 20.5C16 19.6 21 20.2 25 22M11 29C16 28.1 21 28.7 25 30.5M11 37.5C16 36.6 21 37.2 25 39"/><path ${P} d="M53 20.5C48 19.6 43 20.2 39 22M53 29C48 28.1 43 28.7 39 30.5M53 37.5C48 36.6 43 37.2 39 39"/>`,
};
export const icon = (kind, size = 64, cls = "") => `<svg class="ico ico-${kind} ${cls}" viewBox="0 0 64 64" width="${size}" height="${size}">${ICON[kind]}</svg>`;
export const iconCss = (sc) => `
${sc} .ico { overflow: visible; display: block; fill: none; stroke: var(--ink); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
${sc} .ico path, ${sc} .ico circle { stroke-dasharray: 100 110; }
`;
