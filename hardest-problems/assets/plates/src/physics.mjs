// Two problems from physics, large: a smooth flow that winds up into a whirl (streamlines of a
// steady stream past a vortex that also draws in, followed step by step), and a nucleus with its
// front ball cut open: three small balls held by springs.
import { P, circle, hatchCircle, line, path_, r1, writePlate } from "./lib.mjs";
import { nucleus } from "./figures.mjs";
import { appendKeyed } from "./keyed.mjs";

export const C1 = { x: 404, y: 432 }, C2 = { x: 1190, y: 452, R: 218 };
const g = {}, U = 1, G = 190, Q = 40, X0 = -118, X1 = 742, TOP = 190, BOT = 700;
const vel = (x, y) => { const dx = x - C1.x, dy = y - C1.y, r2 = Math.max(dx * dx + dy * dy, 20); return [U + (-G * dy - Q * dx) / r2, (G * dx - Q * dy) / r2]; };
/** Follow the stream from (x, y); dir -1 goes back against it. Stops at the frame or in the eye. */
function follow(x, y, dir = 1) {
  const out = [[x, y]];
  for (let i = 0; i < 9000; i++) {
    const r = Math.hypot(x - C1.x, y - C1.y), h = Math.min(2.4, 0.3 + r * 0.015);
    const step = ([a, b]) => { const v = vel(a, b), s = (Math.hypot(...v) || 1) * dir; return [v[0] / s, v[1] / s]; };
    const k1 = step([x, y]), k2 = step([x + (k1[0] * h) / 2, y + (k1[1] * h) / 2]);
    x += k2[0] * h; y += k2[1] * h;
    if (x > X1 || x < X0 || y < TOP - 14 || y > BOT + 4) { out.push([Math.max(X0, Math.min(x, X1)), Math.max(TOP - 14, Math.min(y, BOT + 4))]); break; }
    if (Math.hypot(x - C1.x, y - C1.y) < 8) break;
    const q = out[out.length - 1];
    if (Math.hypot(x - q[0], y - q[1]) > Math.min(7, 1.5 + r * 0.05)) out.push([x, y]);
  }
  return out;
}
// lines that get past, traced back from the right edge; lines that are caught, from the left
const N = 16, lines = [], flat = [];
for (let i = 0; i < N; i++) {
  const y = TOP + ((BOT - TOP) * (i + 0.5)) / N;
  lines.push({ pts: follow(X1, y, -1).reverse(), caught: false });
  flat.push(line(X0, y, X1, y));
}
let band = [];
for (let y = TOP; y < BOT + 1; y += 2) { const e = follow(X0, y).at(-1); if (Math.hypot(e[0] - C1.x, e[1] - C1.y) < 14) band.push(y); }
for (let i = 0; i < 6; i++) lines.push({ pts: follow(X0, band[0] + ((band.at(-1) - band[0]) * (i + 0.5)) / 6), caught: true });
const poly = (pts) => path_(pts.map(([x, y], i) => `${i ? "L" : "M"}${P(x, y)}`).join(""));
g.flat = { w: 1.7, items: flat };
g.past = { w: 1.7, items: lines.filter((l) => !l.caught).map((l) => poly(l.pts)) };
g.wind = { w: 2.3, items: lines.filter((l) => l.caught).map((l) => poly(l.pts)) };
g.eye = { w: 3.4, items: [circle(C1.x, C1.y, 30)] };
// little arrow heads show which way it runs
const head = (x, y, a) => path_(`M${P(x - 11 * Math.cos(a - 0.45), y - 11 * Math.sin(a - 0.45))}L${P(x, y)}L${P(x - 11 * Math.cos(a + 0.45), y - 11 * Math.sin(a + 0.45))}`);
g.heads = { w: 1.8, items: flat.map((_, i) => (i % 2 ? null : head(-40 + (i % 4) * 30, TOP + ((BOT - TOP) * (i + 0.5)) / N, 0))).filter(Boolean) };

// the nucleus, back to front; the last ball is the one that opens
const balls = nucleus(C2.x, C2.y, C2.R, { r: 80, hatch: 7 });
g.balls = { w: 2.4, items: balls.slice(0, -1).map((b) => `<g class="ball">${b.ball}<g stroke-width="1.1">${b.shade}</g></g>`) };
const R0 = 96;
g.open = { w: 3, items: [`<circle cx="${C2.x}" cy="${C2.y}" r="${R0}" fill="var(--bg)"/>`] };
const q3 = [0, 1, 2].map((k) => { const a = -Math.PI / 2 + (k * 2 * Math.PI) / 3; return [C2.x + 54 * Math.cos(a), C2.y + 8 + 54 * Math.sin(a)]; });
const spring = ([ax, ay], [bx, by]) => {
  const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, n = 7, a0 = 17, span = L - 2 * a0;
  let d = "";
  for (let i = 0; i <= n * 16; i++) { const t = i / (n * 16), ph = t * n * 2 * Math.PI, s = a0 + span * t - 5 * Math.sin(ph), o = 8 * (1 - Math.cos(ph)) - 8; d += `${i ? "L" : "M"}${P(ax + ux * s - uy * o, ay + uy * s + ux * o)}`; }
  return path_(d);
};
g.springs = { w: 2, items: [spring(q3[0], q3[1]), spring(q3[1], q3[2]), spring(q3[2], q3[0])] };
g.quarks = { w: 2.4, items: q3.map(([x, y]) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="15" fill="var(--bg)"/>`) };
g.quarksd = { w: 1.1, items: q3.map(([x, y]) => hatchCircle(x, y, 13, 4, -45)) };
// what it would have to rest on
let d1 = ""; for (let x = C2.x - 250; x < C2.x + 250; x += 24) d1 += `M${P(x, C2.y + 262)}h14`;
g.rest = { w: 3.2, items: [path_(d1)] };
writePlate("physics", "A smooth stream that winds up into a whirl, and a nucleus with one ball cut open", {});
appendKeyed("physics", g);
console.log("caught", lines.filter((l) => l.caught).length, "of", lines.length, "band", band[0], band.at(-1));
