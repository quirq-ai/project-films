// The film's one machine. The model is a sealed ball: no window, no hands. The harness is the
// ring that holds it, and everything that goes in or comes out passes through the ring: a slot
// for letters, a gate for what the model asks, a dial for what it all costs.
import { P, circle, line, path_, rect, r1 } from "./lib.mjs";

const rad = (d) => (d * Math.PI) / 180;
export const on = (cx, cy, r, deg) => [cx + r * Math.cos(rad(deg)), cy + r * Math.sin(rad(deg))];
/** Arc of a circle from a0 to a1 (degrees, clockwise on screen). */
export const arc = (cx, cy, r, a0, a1) => {
  const [x0, y0] = on(cx, cy, r, a0), [x1, y1] = on(cx, cy, r, a1);
  return path_(`M${P(x0, y0)}A${r1(r)},${r1(r)} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 1 : 0} ${P(x1, y1)}`);
};

/** An engraved ball, lit from the upper left. Returns { main, det }. */
export function ball(cx, cy, r, n = 15) {
  const main = [circle(cx, cy, r)], det = [];
  // crescents: nested arcs that leave the rim at the lower right and shorten toward the light
  for (let j = 1; j <= n; j++) {
    const u = j / n, off = r * 0.035 * j * (0.55 + 0.45 * u), rr = r - off * 1.02;
    const half = 104 - 74 * Math.pow(u, 0.85);
    det.push(arc(cx - off * 0.34, cy - off * 0.34, rr, 45 - half, 45 + half));
  }
  // the second cut: short strokes across the deepest shadow
  for (let i = 0; i < 17; i++) {
    const a = 6 + i * 4.9, d = 1 - Math.abs(i - 8) / 10;
    const [x0, y0] = on(cx, cy, r * 0.985, a), [x1, y1] = on(cx, cy, r * (0.985 - 0.15 * d), a + 5);
    det.push(line(x0, y0, x1, y1));
  }
  // the light: two short arcs
  det.push(arc(cx, cy, r * 0.86, 205, 236), arc(cx, cy, r * 0.79, 212, 228));
  return { main, det };
}

/** The ring that holds the ball: { main, det }. Ports are cut at `gaps` ([from, to] degrees). */
export function ring(cx, cy, a, b, { bolts = 24, gaps = [], lugs = [45, 135, 225, 315], rBall = a * 0.66 } = {}) {
  const main = [], det = [];
  const cuts = [...gaps].sort((p, q) => p[0] - q[0]);
  const spans = cuts.length ? cuts.map((g, i) => [g[1], i + 1 < cuts.length ? cuts[i + 1][0] : cuts[0][0] + 360]) : null;
  for (const r of [a, b]) {
    if (!spans) main.push(circle(cx, cy, r));
    else for (const [s, e] of spans) main.push(arc(cx, cy, r, s, e));
  }
  if (spans) for (const [s, e] of spans) for (const t of [s, e]) { const [x0, y0] = on(cx, cy, a, t), [x1, y1] = on(cx, cy, b, t); main.push(line(x0, y0, x1, y1)); }
  const inGap = (d) => cuts.some(([s, e]) => { const x = ((d - s) % 360 + 360) % 360; return x < e - s + 5 || x > 355; });
  const m = (a + b) / 2, w = b - a;
  for (let i = 0; i < bolts; i++) {
    const d = (360 / bolts) * (i + 0.5);
    if (inGap(d)) continue;
    const [x, y] = on(cx, cy, m, d);
    det.push(circle(x, y, w * 0.11));
  }
  // shade the ring where the ball is shaded
  for (let j = 1; j <= 5; j++) det.push(arc(cx, cy, b - w * 0.075 * j, 45 - 62 + j * 7, 45 + 62 - j * 7));
  // the lugs that grip the ball
  for (const d of lugs) {
    const [x0, y0] = on(cx, cy, rBall, d), [x1, y1] = on(cx, cy, a, d);
    const nx = -Math.sin(rad(d)) * w * 0.17, ny = Math.cos(rad(d)) * w * 0.17;
    main.push(path_(`M${P(x0 + nx, y0 + ny)}L${P(x1 + nx, y1 + ny)}M${P(x0 - nx, y0 - ny)}L${P(x1 - nx, y1 - ny)}`));
    const [fx, fy] = on(cx, cy, rBall + w * 0.1, d);
    main.push(path_(`M${P(fx + nx * 2.3, fy + ny * 2.3)}L${P(fx - nx * 2.3, fy - ny * 2.3)}`));
  }
  return { main, det };
}
