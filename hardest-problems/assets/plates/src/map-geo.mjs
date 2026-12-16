// The film's one map: where the ten marks stand and where every dot lands. The plate (map.mjs)
// and every scene that shows the map read this file, so a dot that has landed is in the same
// place in every frame after it. Plate units (1600 x 1000).
//
// A dot is one result from lab/ifs.tsv. Dots grow outward from their mark in a sunflower
// spiral, so the size of a cluster is the size of the count. For the two problems whose guess
// has been proved, the dots whose if is gone come first (inside), the ones that wait last (the
// rim): the order is own guess, wider form, still waiting.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const rows = fs.readFileSync(path.resolve(here, "../../../lab/ifs.tsv"), "utf8").trim().split("\n").slice(1).map((l) => l.split("\t"));
const KEY = { "navier-stokes": "ns", "yang-mills": "ym", collatz: "collatz", goldbach: "twin", "twin-primes": "twin", hodge: "hodge", "birch-swinnerton-dyer": "bsd", langlands: "langlands", abc: "abc", riemann: "riemann", "p-versus-np": "pnp" };

export const STEP = 6.2; // how fast a cluster grows: radius = STEP * sqrt(number + SKIP)
export const SKIP = 22; // the first dots stand clear of the mark
export const MARK_R = 15;
export const DOT_R = 3.7;

export const MARKS = {
  collatz: { x: 52, y: 322, name: "Collatz" },
  twin: { x: 66, y: 612, name: "Twin primes and Goldbach" },
  hodge: { x: 470, y: 190, name: "Hodge" },
  bsd: { x: 452, y: 470, name: "Birch and Swinnerton-Dyer" },
  langlands: { x: 1060, y: 250, name: "Langlands" },
  abc: { x: 548, y: 754, name: "abc" },
  ns: { x: 952, y: 772, name: "Navier-Stokes" },
  ym: { x: 1190, y: 766, name: "Yang-Mills" },
  riemann: { x: 800, y: 458, name: "Riemann hypothesis" },
  pnp: { x: 1490, y: 508, name: "P versus NP" },
};
export const ORDER = ["collatz", "twin", "ns", "ym", "hodge", "bsd", "langlands", "abc", "riemann", "pnp"];

export const COUNT = {}, SETS = {};
for (const k of ORDER) {
  const mine = rows.filter((r) => KEY[r[0]] === k);
  const own = mine.filter((r) => r[5] === "gone" && r[4] === "own").length;
  const gone = mine.filter((r) => r[5] === "gone").length;
  COUNT[k] = mine.length;
  SETS[k] = { own, wide: gone - own, waits: mine.length - gone }; // in this order, from the middle out
}
export const radius = (k, n = COUNT[k]) => STEP * Math.sqrt(n + SKIP);

const GA = Math.PI * (3 - Math.sqrt(5));
/** Offset of dot i (0-based) from its mark. `turn` makes each cluster its own. */
export const offset = (i, turn = 0, step = STEP, skip = SKIP) => {
  const r = step * Math.sqrt(i + 0.5 + skip), a = i * GA + turn;
  return [r * Math.cos(a), r * Math.sin(a)];
};
export const TURN = Object.fromEntries(ORDER.map((k, i) => [k, i * 0.9 + 0.35]));
export const dots = (k) => Array.from({ length: COUNT[k] }, (_, i) => {
  const [dx, dy] = offset(i, TURN[k]);
  return [MARKS[k].x + dx, MARKS[k].y + dy];
});
/** Hooley's own dot, the film's one thing to follow: just off the rim of the Riemann cluster. */
export const SEVEN = { x: MARKS.riemann.x + 178, y: MARKS.riemann.y + 118 };

// ------------------------------------------------------------------ land
// Islands: centre, half axes, a seed for the coast. `name` is set in capitals on the land.
export const LAND = [
  { id: "numbers", x: 800, y: 456, rx: 264, ry: 228, seed: 3, rough: 0.045 },
  { id: "counting", x: 584, y: 470, rx: 62, ry: 62, seed: 12, rough: 0.07 },
  { id: "symmetry", x: 1290, y: 246, rx: 106, ry: 70, seed: 5, rough: 0.1 },
  { id: "shapes", x: 292, y: 204, rx: 100, ry: 70, seed: 7, rough: 0.1 },
  { id: "equations", x: 650, y: 172, rx: 92, ry: 44, seed: 8, rough: 0.1 },
  { id: "curves", x: 268, y: 474, rx: 104, ry: 80, seed: 9, rough: 0.09 },
  { id: "adding", x: 354, y: 750, rx: 100, ry: 56, seed: 10, rough: 0.08 },
  { id: "multiplying", x: 742, y: 766, rx: 98, ry: 44, seed: 14, rough: 0.08 },
  { id: "puzzle1", x: 52, y: 322, rx: 72, ry: 62, seed: 15, rough: 0.12 },
  { id: "puzzle2", x: 66, y: 612, rx: 84, ry: 72, seed: 16, rough: 0.12 },
  { id: "checking", x: 1356, y: 516, rx: 92, ry: 176, seed: 20, rough: 0.06 },
  { id: "finding", x: 1620, y: 504, rx: 96, ry: 178, seed: 21, rough: 0.06 },
];
/** Words on the land. They belong to the map, not to a problem. */
export const NAMES = [
  ["NUMBERS", 800, 260], ["SYMMETRY", 1300, 252], ["SHAPES", 282, 210], ["EQUATIONS", 654, 179], ["CURVES", 254, 480], ["ADDING", 336, 757],
  ["MULTIPLYING", 752, 773], ["CHECKING", 1362, 728], ["FINDING", 1630, 724], ["COUNTING", 556, 572], ["FLOWS", 952, 688], ["FORCES", 1190, 688], ["PUZZLES", 58, 472],
];
/** Bridges between two lands: from coast to coast, under a mark. */
export const BRIDGES = {
  hodge: [388, 562, 190], bsd: [366, 528, 470], langlands: [938, 1190, 250], abc: [450, 648, 754],
};

const noise = (a, seed) => {
  let s = 0;
  for (let k = 2; k <= 7; k++) {
    const p = Math.sin(seed * 12.9898 * k + k * 78.233) * 43758.5453, q = p - Math.floor(p);
    s += Math.cos(a * k + q * Math.PI * 2) / Math.pow(k, 0.75);
  }
  return s;
};
/** Signed distance to one island, roughly: negative on land. */
const toIsland = (L, x, y) => {
  const dx = x - L.x, dy = y - L.y, a = Math.atan2(dy / L.ry, dx / L.rx);
  const wob = 1 + L.rough * noise(a, L.seed);
  const ex = L.rx * wob * Math.cos(a), ey = L.ry * wob * Math.sin(a);
  const R = Math.hypot(ex, ey), d = Math.hypot(dx, dy);
  // along the ray, scaled back toward the true distance for flat ellipses
  const flat = Math.min(L.rx, L.ry) / Math.max(L.rx, L.ry);
  return (d - R) * (0.55 + 0.45 * flat);
};
/** Distance to the nearest land, with the straits rounded a little. The two lands in the east
 *  stand around a round bay, as wide as the dots that will land there. */
export const BAY = { x: MARKS.pnp.x, y: MARKS.pnp.y, r: 141 };
export const sea = (x, y, lands = LAND) => {
  const K = 7;
  let s = 0;
  for (const L of lands) s += Math.exp(-toIsland(L, x, y) / K);
  return Math.max(-K * Math.log(s), BAY.r - Math.hypot(x - BAY.x, y - BAY.y));
};

/** Contour lines of f at a level, by marching squares. Returns lists of points. */
export function contours(f, level, { x0, y0, x1, y1, d }) {
  const nx = Math.round((x1 - x0) / d), ny = Math.round((y1 - y0) / d);
  const v = Array.from({ length: ny + 1 }, (_, j) => Float64Array.from({ length: nx + 1 }, (_, i) => f(x0 + i * d, y0 + j * d) - level));
  const segs = [];
  const mix = (a, b) => a / (a - b);
  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      const a = v[j][i], b = v[j][i + 1], c = v[j + 1][i + 1], e = v[j + 1][i];
      const X = x0 + i * d, Y = y0 + j * d, p = [];
      if (a < 0 !== b < 0) p.push([X + d * mix(a, b), Y, `h${i},${j}`]);
      if (b < 0 !== c < 0) p.push([X + d, Y + d * mix(b, c), `v${i + 1},${j}`]);
      if (e < 0 !== c < 0) p.push([X + d * mix(e, c), Y + d, `h${i},${j + 1}`]);
      if (a < 0 !== e < 0) p.push([X, Y + d * mix(a, e), `v${i},${j}`]);
      if (p.length === 2) segs.push([p[0], p[1]]);
      else if (p.length === 4) segs.push([p[0], p[1]], [p[2], p[3]]);
    }
  const at = new Map();
  segs.forEach((s, n) => s.forEach((q) => at.set(q[2], [...(at.get(q[2]) ?? []), n])));
  const used = new Uint8Array(segs.length), out = [];
  const walk = (n, from) => {
    const pts = [];
    let key = from;
    for (;;) {
      used[n] = 1;
      const [p, q] = segs[n], to = p[2] === key ? q : p;
      pts.push([to[0], to[1]]);
      key = to[2];
      const next = (at.get(key) ?? []).find((m) => !used[m]);
      if (next === undefined) return [pts, key];
      n = next;
    }
  };
  const ends = [...at].filter(([, l]) => l.length === 1).map(([key, l]) => [key, l[0]]);
  for (const [key, n] of ends) if (!used[n]) { const [p, q] = segs[n]; const s = p[2] === key ? p : q; out.push({ pts: [[s[0], s[1]], ...walk(n, key)[0]], closed: false }); }
  for (let n = 0; n < segs.length; n++) if (!used[n]) { const s = segs[n][0]; out.push({ pts: [[s[0], s[1]], ...walk(n, s[2])[0]], closed: true }); }
  return out.filter((c) => c.pts.length > 6);
}
/** A smooth path through points (quadratic through midpoints), thinned. */
export function smooth(pts, closed, every = 2) {
  const p = pts.filter((_, i) => i % every === 0 || (!closed && i === pts.length - 1));
  const f = (n) => Math.round(n * 10) / 10, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (closed) {
    const m0 = mid(p[p.length - 1], p[0]);
    let d = `M${f(m0[0])} ${f(m0[1])}`;
    p.forEach((q, i) => { const m = mid(q, p[(i + 1) % p.length]); d += `Q${f(q[0])} ${f(q[1])} ${f(m[0])} ${f(m[1])}`; });
    return d + "Z";
  }
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 1; i < p.length - 1; i++) { const m = mid(p[i], p[i + 1]); d += `Q${f(p[i][0])} ${f(p[i][1])} ${f(m[0])} ${f(m[1])}`; }
  const l = p[p.length - 1];
  return d + `L${f(l[0])} ${f(l[1])}`;
}
export const BOX = { x0: -136, y0: 84, x1: 1736, y1: 856, d: 6 };
