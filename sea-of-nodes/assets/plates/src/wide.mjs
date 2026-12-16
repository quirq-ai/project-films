// wide: a real sea of nodes. One function of Prettier (skipSpace) as V8 kept it just before an
// order was chosen, traced on this Mac: 142 steps, 92 of them tied down by thick lines and 50
// afloat on thin ones (lab/one-sea.json, written by lab/sea.py). The places are chosen here, by
// letting the lines pull and the steps push until they settle; V8 keeps no places at all.
// Thick lines that only repeat what others already say are left out. Drawn in screen pixels.
//
//   node assets/plates/src/wide.mjs

import fs from "node:fs";
import { writePlate, rand, r1 as n } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { HY, screen } from "./parts.mjs";

const g = JSON.parse(fs.readFileSync(new URL("../../../lab/one-sea.json", import.meta.url), "utf8"));
const N = g.steps;

// ---------------------------------------------------------------- the thick lines that say something new
const after = Array.from({ length: N }, () => new Set()); // step -> what it waits for
const order = (() => { // depth first, so that a loop's way back is found and dropped
  const seen = new Uint8Array(N), out = [];
  const all = Array.from({ length: N }, () => []);
  for (const [a, b] of g.waits) all[a].push(b);
  const go = (a) => { seen[a] = 1; for (const b of all[a]) { if (seen[b] === 1) continue; after[a].add(b); if (!seen[b]) go(b); } seen[a] = 2; out.push(a); };
  for (let i = N - 1; i >= 0; i--) if (!seen[i]) go(i);
  return out;
})();
const reach = Array.from({ length: N }, () => new Set());
for (const a of order) for (const b of after[a]) { reach[a].add(b); for (const c of reach[b]) reach[a].add(c); }
const waits = [];
for (let a = 0; a < N; a++) for (const b of after[a]) if (![...after[a]].some((c) => c !== b && reach[c].has(b))) waits.push([a, b]);
const pairs = new Set(waits.map(([a, b]) => a * N + b));
const needs = g.needs.filter(([a, b]) => !pairs.has(a * N + b) && !pairs.has(b * N + a));

// ---------------------------------------------------------------- places: pull along lines, push apart
const depth = new Float64Array(N);
for (const a of order) for (const b of after[a]) depth[a] = Math.max(depth[a], depth[b] + 1);
for (let k = 0; k < 4; k++) for (const [a, b] of needs) { if (g.free[a]) depth[a] = Math.max(depth[a], depth[b] + 0.5); if (g.free[b] && !depth[b]) depth[b] = Math.max(0, depth[a] - 0.5); }
const D = Math.max(...depth), A = 2.9; // the water is 2.9 times as wide as it is deep
const X = Float64Array.from({ length: N }, (_, i) => ((depth[i] / D) * 0.96 + 0.04 * rand(i, 1)) * A);
const Y = Float64Array.from({ length: N }, (_, i) => 0.5 + 0.42 * Math.sin(depth[i] * 0.62) + 0.16 * (rand(i, 2) - 0.5));
const ideal = Math.sqrt(A / N) * 0.6;
for (let it = 0; it < 900; it++) {
  const heat = 0.045 * (1 - it / 900) ** 1.4 + 0.0006, fx = new Float64Array(N), fy = new Float64Array(N);
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const dx = X[i] - X[j], dy = Y[i] - Y[j], d2 = dx * dx + dy * dy + 1e-5, f = (ideal * ideal) / d2;
    fx[i] += dx * f; fy[i] += dy * f; fx[j] -= dx * f; fy[j] -= dy * f;
  }
  for (const [list, s] of [[waits, 1], [needs, 0.8]]) for (const [a, b] of list) {
    const dx = X[a] - X[b], dy = Y[a] - Y[b], d = Math.hypot(dx, dy) + 1e-5, f = (s * d) / ideal;
    fx[a] -= dx * f; fy[a] -= dy * f; fx[b] += dx * f; fy[b] += dy * f;
  }
  for (let i = 0; i < N; i++) {
    const wall = (v, max) => 5 * ideal * ideal * (1 / (v + 0.02) - 1 / (max - v + 0.02)); // the edges push back
    fx[i] += wall(X[i], A); fy[i] += wall(Y[i], 1);
    const l = Math.hypot(fx[i], fy[i]) + 1e-9, s = Math.min(l, heat) / l;
    X[i] = Math.min(A, Math.max(0, X[i] + fx[i] * s));
    Y[i] = Math.min(1, Math.max(0, Y[i] + fy[i] * s));
  }
}
// spread them evenly over the water, then draw the far ones smaller: the same places from the shore
const even = (V, max, k) => { const rank = [...V.keys()].sort((a, b) => V[a] - V[b]); rank.forEach((i, r) => (V[i] = (1 - k) * (V[i] / max) + (k * (r + 0.5)) / N)); };
even(X, A, 0.62); even(Y, 1, 0.55);
export const spots = Array.from({ length: N }, (_, i) => {
  const near = 0.42 + 0.58 * Y[i];
  return { x: 960 + (X[i] - 0.5) * 1690, y: HY + 44 + 480 * Y[i] ** 1.1, r: 21 * near, free: g.free[i], near };
});
for (let it = 0; it < 240; it++) for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { // no barrel on top of another
  const p = spots[i], q = spots[j], dx = p.x - q.x, dy = (p.y - q.y) * 1.15, d = Math.hypot(dx, dy) + 1e-6, want = (p.r + q.r) * 1.5;
  if (d < want) { const s = ((want - d) / d) * 0.25; p.x += dx * s; q.x -= dx * s; p.y += dy * s; q.y -= dy * s; }
}
for (const s of spots) { s.x = n(Math.min(1782, Math.max(138, s.x))); s.y = n(Math.min(842, Math.max(338, s.y))); s.r = n(s.r); }

/** The lines that are drawn, as pairs of steps. */
export const lines = [...needs, ...waits];

// ---------------------------------------------------------------- the drawing
const thin = [], thick = [], tied = [], free = [];
const seg = (a, b, gap) => { const L = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / L, uy = (b.y - a.y) / L; return `M${n(a.x + ux * (a.r + gap))} ${n(a.y + uy * (a.r + gap))}L${n(b.x - ux * (b.r + gap))} ${n(b.y - uy * (b.r + gap))}`; };
for (const [a, b] of needs) { const p = spots[a], q = spots[b]; if (Math.hypot(p.x - q.x, p.y - q.y) > p.r + q.r + 5) thin.push(`<path d="${seg(p, q, 2)}" stroke-width="${n(0.8 + 0.7 * p.near)}"/>`); }
for (const [a, b] of waits) { // links: short strokes, all of one length, bigger as they come nearer
  const p = spots[a], q = spots[b], L = Math.hypot(p.x - q.x, p.y - q.y), from = p.r + 4, to = L - q.r - 4;
  if (to < from) continue;
  const ux = (q.x - p.x) / L, uy = (q.y - p.y) / L, z = (p.near + q.near) / 2, m = Math.max(1, Math.round((to - from) / (13 * z + 3))), st = (to - from) / m;
  let d = "";
  for (let i = 0; i < m; i++) { const s = from + (i + 0.22) * st, e = from + (i + 0.78) * st; d += `M${n(p.x + ux * s)} ${n(p.y + uy * s)}L${n(p.x + ux * e)} ${n(p.y + uy * e)}`; }
  thick.push(`<path d="${d}" stroke-width="${n(1.6 + 2.9 * z)}"/>`);
}
const head = (s) => {
  const h = s.r * 0.84; let b = "";
  for (const f of s.r > 13 ? [-0.5, 0, 0.5] : [-0.3, 0.3]) { const q = Math.sqrt(h * h - f * f * s.r * s.r); b += `M${n(s.x + f * s.r)} ${n(s.y - q)}V${n(s.y + q)}`; }
  const w = s.y + s.r * 0.62, c = s.r * 1.3;
  return `<g class="nb"><circle class="bd" cx="${s.x}" cy="${s.y}" r="${s.r}" stroke-width="${n(1.3 + s.near)}"/><circle cx="${s.x}" cy="${s.y}" r="${n(h)}" stroke-width="0.8"/><path d="${b}" stroke-width="0.8"/><path class="wv" d="M${n(s.x - c)} ${n(w)}q${n(c / 2)} ${n(-s.r * 0.22)} ${n(c)} 0t${n(c)} 0" stroke-width="${n(1 + 0.6 * s.near)}"/></g>`;
};
for (const s of [...spots].sort((a, b) => a.y - b.y)) (s.free ? free : tied).push(head(s));
writePlate("wide", `A real sea: skipSpace, a function of Prettier, ${N} steps`, {});
appendKeyed("wide", { thick: { w: 3, items: screen(thick) }, thin: { w: 1.2, items: screen(thin) }, tied: { w: 1.6, items: screen(tied) }, free: { w: 1.6, items: screen(free) } });
console.log(`${N} steps: ${g.pinned} tied, ${g.floating} free; ${waits.length} thick lines drawn of ${g.waits.length}, ${needs.length} thin of ${g.needs.length}`);
