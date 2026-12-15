// Two papers on one wide desk: the results behind, the saved places in front.
import { view } from "./engrave.mjs";
export const J = { ox: 60, oy: 800, s: 1.5, W: 880, D: 500, cell: 150, x0: 176, T: 26 };
/** Where the clip goes, in cells from the first: over the right edge of the second. */
export const CLIP = 2.02;
export const ROWS = { results: [292, 420], places: [84, 212] };
const p = view(J.ox, J.oy, J.s);
export const pj = (X, Y) => p(X, Y, 0);
export const cellJ = (row, i) => {
  const [a, b] = ROWS[row], X0 = J.x0 + i * J.cell, X1 = X0 + J.cell;
  return { quad: [pj(X0, a), pj(X1, a), pj(X1, b), pj(X0, b)], mid: pj((X0 + X1) / 2, (a + b) / 2) };
};
/** The clip: one wire, three bends, lying across both papers along the depth of the desk. */
export function clipPts() {
  const X = J.x0 + J.cell * CLIP, yb = ROWS.places[0] + 22, yt = ROWS.results[1] - 18, k = 1.5, P = Math.PI;
  const at = (u, v) => pj(X + u * k, v);
  const bend = (u, v, r, from, to) => Array.from({ length: 19 }, (_, i) => { const t = from + ((to - from) * i) / 18; return at(u + r * Math.cos(t), v + r * k * Math.sin(t)); });
  return [at(7, yb + 96), ...bend(0, yt - 52, 7, 0, P), ...bend(6.5, yb + 20, 13.5, P, 2 * P), ...bend(0, yt - 30, 20, 0, P), at(-20, yb + 64)];
}
