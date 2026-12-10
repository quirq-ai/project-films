// pull: ONLY THE CORES. Stars are test particles (src/engine/sim.ts stepOnce): each star sums
// the softened pull of every core with mass, a = sum G m d / (d² + 300)^1.5, and never feels
// another star. The cores pull on each other (softening 600). For the trio, 4,700 stars times
// 3 cores is 14,100 star and core pairs a step; every pair of 4,700 stars would be
// 4,700 × 4,699 / 2 = 11,042,650, about 783 times as many: one square of a 28 by 28 grid.
//
//   node assets/plates/src/pull.mjs

import { circle, rect, path_, centreLine, arrow, mono, note, writePlate, hatchCircle, rand, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
// keyed parts, each on its own word: the star to star link (never), the one square (fourteen
// thousand), the grid of every pair (eleven million)
const never = { tone: "det", items: [], texts: [] }, one = { tone: "acc", items: [], texts: [] };
const grid = { tone: "det", items: [], texts: [] }, gridbox = { tone: "main", items: [], texts: [] };

// the trio's three cores (masses 1600, 950, 480), drawn with the app's glow radius 9 + sqrt(m) 0.34
const cores = [
  { x: 380, y: 310, m: 1600, name: "1,600" },
  { x: 880, y: 210, m: 950, name: "950" },
  { x: 700, y: 760, m: 480, name: "480" },
];
for (const c of cores) {
  const r = (9 + Math.sqrt(c.m) * 0.34) * 1.5;
  main.push(circle(c.x, c.y, r));
  det.push(hatchCircle(c.x, c.y, r - 1, 6, -40));
}
// cores pull on each other
for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) con.push(centreLine(cores[i].x, cores[i].y, cores[j].x, cores[j].y, [10, 8]));

// a field of stars, and one star S
const S = { x: 600, y: 470 };
const N = [645, 335];
const stars = [];
for (let i = 0; i < 46; i++) {
  const x = 300 + rand(i, 2) * 640, y = 140 + rand(i, 4) * 640;
  if (cores.some((c) => Math.hypot(c.x - x, c.y - y) < 60 || (Math.abs(c.x - x) < 90 && y < c.y - 20 && y > c.y - 90)) || Math.hypot(S.x - x, S.y - y) < 60 || Math.hypot(N[0] - x, N[1] - y) < 40 || (y < 160 && x > 540) || (x > 780 && y > 520 && y < 620)) continue;
  stars.push([x, y]);
  det.push(circle(x, y, 3));
}
main.push(circle(S.x, S.y, 7));
// star to star: no pull (a crossed dashed link)
never.items.push(circle(N[0], N[1], 5));
never.items.push(centreLine(S.x, S.y, N[0], N[1], [6, 7]));
{
  const mx = (S.x + N[0]) / 2, my = (S.y + N[1]) / 2;
  never.items.push(path_(`M${P(mx - 10, my - 10)}L${P(mx + 10, my + 10)}M${P(mx + 10, my - 10)}L${P(mx - 10, my + 10)}`));
}
// the accent: S's pull toward each core, length by the code's formula
const pull = cores.map((c) => {
  const dx = (c.x - S.x) * 0.42, dy = (c.y - S.y) * 0.42; // plate px to sim px, roughly
  const d2 = dx * dx + dy * dy + 300;
  return (0.25 * c.m) / (d2 * Math.sqrt(d2)) * Math.sqrt(dx * dx + dy * dy);
});
const pmax = Math.max(...pull);
cores.forEach((c, i) => {
  const L = 40 + (pull[i] / pmax) * 150, d = Math.hypot(c.x - S.x, c.y - S.y);
  acc.push(arrow(S.x + ((c.x - S.x) / d) * 12, S.y + ((c.y - S.y) / d) * 12, S.x + ((c.x - S.x) / d) * L, S.y + ((c.y - S.y) / d) * L, 13));
});

// labels on the left
for (const c of cores) lbl.push(mono(c.x, c.y - (9 + Math.sqrt(c.m) * 0.34) * 1.5 - 16, `m ${c.name}`, { anchor: "middle", size: 22, ls: 2 }));
lbl.push(mono(S.x - 40, S.y + 30, "S", { size: 26, ls: 0 }));
never.texts.push(note(560, 130, "stars never pull on stars", { size: 28 }));
never.items.push(path_(`M${P(N[0], N[1] - 8)}L${P(640, 146)}`));
lbl.push(note(800, 560, "cores pull each other", { size: 28 }));
lbl.push(mono(800, 594, "SOFTENING 600", { size: 20, ls: 3 }));
lbl.push(note(300, 860, "a = Σ G m d / (d² + 300)^1.5  over the cores", { size: 30 }));

// right: every pair versus star and core pairs, as a 28 by 28 grid (784 squares)
const GX = 1070, GY = 250, C = 15, N28 = 28;
let d = "";
for (let i = 0; i <= N28; i++) d += `M${P(GX + i * C, GY)}L${P(GX + i * C, GY + N28 * C)}M${P(GX, GY + i * C)}L${P(GX + N28 * C, GY + i * C)}`;
grid.items.push(path_(d));
gridbox.items.push(rect(GX, GY, N28 * C, N28 * C));
one.items.push(rect(GX, GY, C, C));
one.items.push(path_(`M${P(GX + 2, GY + 2)}L${P(GX + C - 2, GY + C - 2)}M${P(GX + C - 2, GY + 2)}L${P(GX + 2, GY + C - 2)}`));
one.items.push(path_(`M${P(GX + C / 2, GY)}L${P(GX + C / 2, GY - 60)}L${P(GX + 60, GY - 60)}`));
one.texts.push(mono(GX + 72, GY - 70, "14,100 PAIRS A STEP", { size: 24, ls: 3 }));
one.texts.push(mono(GX + 72, GY - 40, "4,700 STARS × 3 CORES", { size: 18, ls: 2 }));
grid.texts.push(mono(GX, GY + N28 * C + 46, "EVERY PAIR OF 4,700 STARS", { size: 22, ls: 3 }));
grid.texts.push(note(GX, GY + N28 * C + 92, "11,042,650: about 783 squares", { size: 28 }));

writePlate("pull", "Only the cores: each star sums one softened pull per core, never star on star", { con, main, det, acc, lbl });
appendKeyed("pull", { never, grid, gridbox, one });
