// eye: WHAT YOUR EYE FORGIVES. The dots of a photo on their way to an eye. The big steps arrive;
// the small ones fall out before they get there, and the eye never asks for them. The eye comes
// back as the sign of this guess in frame 10 (src/scenes/_guesses.mjs).
// Mounted one to one at (160, 40): frame 04 draws it beside the first cat.
//
//   node assets/plates/src/eye.mjs

import { circle, path_, centreLine, hatchCircle, note, writePlate, P, rand } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const bez = (a, b, c, d) => (t) => { const u = 1 - t; return [0, 1].map((i) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]); };
const IN = [1000, 580], OUT = [1552, 552];
const up = bez(IN, [1092, 398], [1412, 372], OUT), low = bez(IN, [1130, 708], [1420, 704], OUT);
const C = [1276, 540], R = 122, PU = 52;
const yAt = (f, x) => { let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; f(m)[0] < x ? (a = m) : (b = m); } return f(a)[1]; };
const inside = (x, y) => y > yAt(up, x) + 3 && y < yAt(low, x) - 3;
const curve = (f, n = 40, a = 0, b = 1) => Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n)).map(([x, y], i) => `${i ? "L" : "M"}${P(x, y)}`).join("");

// ---------------------------------------------------------------- construction: the line of sight
con.push(centreLine(770, 540, 1590, 540), centreLine(C[0], 330, C[0], 760));
con.push(path_(`M${P(782, 404)}L${P(C[0], C[1] - 8)}M${P(782, 676)}L${P(C[0], C[1] + 8)}`));

// ---------------------------------------------------------------- the lids, the iris, the pupil
main.push(path_(curve(up)), path_(curve(low)));
const ring = (r) => { let d = "", on = false; for (let i = 0; i <= 120; i++) { const a = (i / 120) * 2 * Math.PI - Math.PI / 2, x = C[0] + r * Math.cos(a), y = C[1] + r * Math.sin(a); if (inside(x, y)) { d += `${on ? "L" : "M"}${P(x, y)}`; on = true; } else on = false; } return path_(d); };
main.push(ring(R), ring(PU + 2));
det.push(ring(R - 7));
for (let i = 0; i < 84; i++) {
  const a = (i / 84) * 2 * Math.PI, j = rand(i, 3), r0 = PU + 9 + 6 * j, r1 = R - 15 - 22 * rand(i, 5) * (i % 2);
  const q = [[r0, a], [r1, a + 0.02]].map(([r, b]) => [C[0] + r * Math.cos(b), C[1] + r * Math.sin(b)]);
  if (q.every(([x, y]) => inside(x, y))) det.push(path_(`M${P(...q[0])}L${P(...q[1])}`));
}
main.push(hatchCircle(C[0], C[1], PU, 5.2, -45));
det.push(hatchCircle(C[0], C[1], PU, 6.4, 40));

// ---------------------------------------------------------------- the crease, the shade, the lashes
const crease = bez([996, 520], [1092, 334], [1424, 306], [1572, 506]);
main.push(path_(curve(crease)));
for (let i = 1; i < 34; i++) { // the lid, shaded between the crease and the lashes
  const t = i / 34, [x1, y1] = crease(t), [x2, y2] = up(t), k = 0.18 + 0.24 * rand(i, 9);
  det.push(path_(`M${P(x1, y1 + 5)}L${P(x1 + (x2 - x1) * k, y1 + (y2 - y1) * k)}`));
}
for (const [f, s] of [[up, 1], [low, -1]]) for (let i = 1; i < 15; i++) { // the white, shaded to its corners
  for (const t of [0.015 + i * 0.012, 0.985 - i * 0.012]) { const [x, y] = f(t), L = (16 - i) * 2.1; if (Math.abs(x - C[0]) > R + 12) det.push(path_(`M${P(x, y + 2 * s)}L${P(x, y + s * L)}`)); }
}
for (let i = 0; i < 25; i++) {
  const t = 0.05 + (0.92 * i) / 24, [x, y] = up(t), lean = (t - 0.46) * 1.7, L = 34 + 26 * Math.sin(Math.PI * Math.min(1, t * 1.15)) + 7 * rand(i, 2);
  det.push(`<path stroke-width="2.1" d="M${P(x, y)}Q${P(x + lean * L * 0.35, y - L * 0.62)} ${P(x + lean * L, y - L)}"/>`);
}
for (let i = 0; i < 15; i++) { const t = 0.16 + (0.74 * i) / 14, [x, y] = low(t), lean = (t - 0.5) * 1.3, L = 15 + 6 * rand(i, 8); det.push(path_(`M${P(x, y + 2)}Q${P(x + lean * L * 0.4, y + L * 0.7)} ${P(x + lean * L, y + L)}`)); }

writePlate("eye", "What your eye forgives: the small steps fall out on the way", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the dots, big steps and small ones
const keep = [], drop = [];
const dot = (x, y, r) => `<circle class="f" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/>`;
const COLS = [[802, 54], [852, 48], [901, 42], [948, 36.5], [1056, 22], [1098, 18.5], [1136, 16]]; // between the photo, the lids and the iris
COLS.forEach(([x, gap], i) => { for (let j = -2; j <= 2; j++) keep.push(dot(x, 542 + j * gap, Math.max(5.6, 11.5 - i * 0.95))); });
for (let i = 0; i < 4; i++) for (let j = -3; j < 3; j++) drop.push(dot(COLS[i][0] + (i < 3 ? 24 : 18), 542 + (j + 0.5) * COLS[i][1] * 0.82, 4.4));
appendKeyed("eye", { keep: { w: 1, items: keep }, drop: { w: 1, items: drop } });
