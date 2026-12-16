// map: THE FILE AS A MAP. A surveyor's sheet: contours read off a height field (marching squares),
// a graticule, a compass, and three stations. The database's arrow points to the password, because
// it needs it; nothing points away from the other two. Each thing is there twice, planned and
// built, and the frames choose.
//
//   node assets/plates/src/map.mjs

import { P, arrowHead } from "./lib.mjs";
import { plate } from "./plate.mjs";
import { box, bucket, bucketPlan, circ, drum, drumPlan, flag, lines, pegs, pth } from "./shapes.mjs";
import { ARROW, DRUM, PAIL, PW, SHEET } from "./map-geo.mjs";

const [X, Y, W, H] = SHEET, B = 13; // the sheet and its graduated border
const X0 = X + B, Y0 = Y + B, X1 = X + W - B, Y1 = Y + H - B;

// ---------------------------------------------------------------- the ground
const hills = [[905, 700, 210, 120, 1], [1010, 330, 190, 95, 0.78], [1600, 560, 130, 150, 0.92], [200, 600, 130, 110, 0.74], [1250, 860, 300, 90, 0.5], [620, 250, 150, 60, 0.42], [560, 620, 120, 110, -0.28]];
const height = (x, y) => hills.reduce((s, [a, b, rx, ry, h]) => s + h * Math.exp(-(((x - a) / rx) ** 2 + ((y - b) / ry) ** 2)), 0) + 0.05 * Math.sin(x / 97 + y / 61) + 0.03 * Math.sin(x / 43 - y / 37);
// what the lines must keep clear of: stations, labels, the arrow's label, the title, the compass
// soft shapes, hugging what they keep clear: [cx, cy, half width, half height]
const clear = [[440, 342, 150, 40], [468, 424, 232, 44], [390, 478, 108, 30], [350, 726, 106, 92], [640, 740, 196, 64], [1290, 360, 124, 36], [1290, 506, 146, 122], [1560, 536, 92, 56], [862, 418, 62, 32], [1410, 760, 330, 84], [1650, 342, 92, 108], [306, 356, 62, 70], [512, 736, 62, 70], [1484, 534, 62, 70]];
const away = (x, y) => clear.every(([cx, cy, rx, ry]) => (Math.abs(x - cx) / rx) ** 4 + (Math.abs(y - cy) / ry) ** 4 > 1);
const along = ([x, y]) => { // clear of the arrow
  const { a, b, c1, c2 } = ARROW;
  for (let i = 0; i <= 40; i++) { const t = i / 40, u = 1 - t, q = [0, 1].map((j) => u * u * u * a[j] + 3 * u * u * t * c1[j] + 3 * u * t * t * c2[j] + t * t * t * b[j]); if (Math.hypot(q[0] - x, q[1] - y) < 17) return false; }
  return true;
};
const open = (x, y) => x > X0 + 4 && x < X1 - 4 && y > Y0 + 4 && y < Y1 - 4 && away(x, y) && along([x, y]);

const STEP = 12, nx = Math.ceil((X1 - X0) / STEP) + 1, ny = Math.ceil((Y1 - Y0) / STEP) + 1;
const V = Array.from({ length: ny }, (_, j) => Array.from({ length: nx }, (_, i) => height(X0 + i * STEP, Y0 + j * STEP)));
function contour(level) {
  const pt = {}, next = {};
  const edge = (i, j, side) => { // a point on one side of a cell, shared with the cell beside it
    const [a, b, c, d, key] = side === "t" ? [i, j, i + 1, j, `h${i},${j}`] : side === "b" ? [i, j + 1, i + 1, j + 1, `h${i},${j + 1}`] : side === "l" ? [i, j, i, j + 1, `v${i},${j}`] : [i + 1, j, i + 1, j + 1, `v${i + 1},${j}`];
    const t = (level - V[b][a]) / (V[d][c] - V[b][a]);
    pt[key] = [X0 + (a + (c - a) * t) * STEP, Y0 + (b + (d - b) * t) * STEP];
    return key;
  };
  const CASES = { 1: ["lb"], 2: ["br"], 3: ["lr"], 4: ["tr"], 5: ["lt", "br"], 6: ["tb"], 7: ["lt"], 8: ["lt"], 9: ["tb"], 10: ["lb", "tr"], 11: ["tr"], 12: ["lr"], 13: ["br"], 14: ["lb"] };
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const c = (V[j][i] > level ? 8 : 0) + (V[j][i + 1] > level ? 4 : 0) + (V[j + 1][i + 1] > level ? 2 : 0) + (V[j + 1][i] > level ? 1 : 0);
    for (const s of CASES[c] ?? []) { const a = edge(i, j, s[0]), b = edge(i, j, s[1]); (next[a] ??= []).push(b); (next[b] ??= []).push(a); }
  }
  const seen = new Set(), runs = [];
  const walk = (from) => {
    const run = [pt[from]]; let at = from; seen.add(at);
    for (;;) { const n = next[at].find((k) => !seen.has(k)); if (!n) { if (next[at].includes(from) && run.length > 3) run.push(pt[from]); return run; } seen.add(n); run.push(pt[n]); at = n; }
  };
  for (const k of Object.keys(next)) if (!seen.has(k) && next[k].length === 1) runs.push(walk(k));
  for (const k of Object.keys(next)) if (!seen.has(k)) runs.push(walk(k));
  return runs;
}
/** Round the corners, then keep what is in the open. */
const smooth = (p) => p.flatMap((a, i) => { const b = p[i + 1]; return b ? [[a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]] : []; });
function drawn(run) {
  const out = []; let cur = [];
  for (const q of smooth(run)) { if (open(...q)) cur.push(q); else { if (cur.length > 9) out.push(cur); cur = []; } }
  if (cur.length > 9) out.push(cur);
  return out.map((p) => `M${p.map(([x, y]) => P(x, y)).join("L")}`);
}
const ground = [];
for (let n = 0, l = 0.09; l < 1.1; l += 0.085, n++) for (const run of contour(l)) for (const d of drawn(run)) ground.push(pth(d, "c", n % 4 === 2 ? 2 : 1.15));

const cross = [];
for (let x = X + 100; x < X + W; x += 200) for (let y = Y + 132; y < Y + H; y += 200) if (open(x, y)) cross.push([x - 7, y, x + 7, y], [x, y - 7, x, y + 7]);

// ---------------------------------------------------------------- the border and the compass
const bars = [];
const run = (n, f) => { for (let i = 0; i < n; i += 2) bars.push(f(i / n, (i + 1) / n)); };
run(33, (a, b) => [X0 + (X1 - X0) * a, Y + B / 2, X0 + (X1 - X0) * b, Y + B / 2]);
run(33, (a, b) => [X0 + (X1 - X0) * a, Y + H - B / 2, X0 + (X1 - X0) * b, Y + H - B / 2]);
run(13, (a, b) => [X + B / 2, Y0 + (Y1 - Y0) * a, X + B / 2, Y0 + (Y1 - Y0) * b]);
run(13, (a, b) => [X + W - B / 2, Y0 + (Y1 - Y0) * a, X + W - B / 2, Y0 + (Y1 - Y0) * b]);

const C = [1650, 350], rose = [circ(...C, 58, "d", 1.3), circ(...C, 53, "d", 1.1)];
for (let i = 7; i >= 0; i--) {
  const a = (Math.PI * 2 * (i % 2 ? i : i)) / 8 - Math.PI / 2, long = i % 2 === 0, r = long ? 48 : 30, q = (ang, rr) => [C[0] + rr * Math.cos(ang), C[1] + rr * Math.sin(ang)];
  const tip = q(a, r), l = q(a - Math.PI / 8, 11), rr = q(a + Math.PI / 8, 11);
  rose.push(pth(`M${P(...C)}L${P(...l)}L${P(...tip)}Z`, "m pf", long ? 1.8 : 1.2), pth(`M${P(...C)}L${P(...rr)}L${P(...tip)}Z`, "m if", long ? 1.8 : 1.2));
}
rose.push(lines(Array.from({ length: 48 }, (_, i) => { const a = (Math.PI * i) / 24; return [C[0] + 58 * Math.cos(a), C[1] + 58 * Math.sin(a), C[0] + (i % 4 ? 61 : 65) * Math.cos(a), C[1] + (i % 4 ? 61 : 65) * Math.sin(a)]; }), "d", 1.1));
rose.push(pth(`M${P(C[0] - 7, C[1] - 72)}v-17l14,17v-17`, "m", 2.4));

// ---------------------------------------------------------------- stations
const { a, b, c1, c2 } = ARROW, ang = Math.atan2(b[1] - c2[1], b[0] - c2[0]);

plate("map", "The file as a map of what needs what", {}, {
  sheet: [box(X, Y, W, H, 2, "m pf", 2.6)],
  border: [box(X0, Y0, X1 - X0, Y1 - Y0, 0, "m", 1.6), lines(bars, "m", 5)],
  ground, cross: [lines(cross, "c", 1.4)], rose,
  pegPw: pegs(470, 438, 428, 46), pegPail: pegs(PAIL[0], PAIL[1] - 10, 190, 44), pegDrum: pegs(DRUM[0], DRUM[1] - 16, 252, 52),
  pailP: bucketPlan(...PAIL), pailB: bucket(...PAIL), drumP: drumPlan(...DRUM), drumB: drum(...DRUM),
  arrow: [pth(`M${P(...a)}C${P(...c1)} ${P(...c2)} ${P(...b)}${arrowHead(...b, ang + 0.06, 28)}`, "a", 8)],
  f1: flag(266, 410), f2: flag(478, 790), f3: flag(1446, 590),
});
void PW;
