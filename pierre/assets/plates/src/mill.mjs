// mill: THE TREADMILL. DiffsHub's real page, 12,000,000 px long (3.2 km), as a walking machine:
// the belt is the page, the tab that stands on it is what you see, and the panel keeps the
// distance that the belt has taken back. The belt is keyed so it can run.
//
//   node assets/plates/src/mill.mjs

import { line, circle, rect, path_, hatch, hatchCircle, dimLine, mono, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { MILL } from "./geo.mjs";
import { M, mx, WIN } from "./mill-geo.mjs";
import { tab } from "./parts.mjs";

const { x0, y, r } = M, x1 = mx(MILL.long), cy = y + r;
const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- the scale under the machine
const sy = 800;
con.push(line(x0, sy, x1, sy));
let small = "";
for (let i = 0; i <= 48; i++) small += `M${P(x0 + (i * M.mu) / 4, sy)}L${P(x0 + (i * M.mu) / 4, sy + (i % 4 ? 5 : 10))}`;
con.push(path_(small));
for (const [v, s] of [[0, "0"], [MILL.land, "2,000,000"], [MILL.slide, "11,000,000"]]) { con.push(line(mx(v), sy, mx(v), sy + 18)); lbl.push(mono(mx(v), sy + 42, s, { anchor: v ? "middle" : "start", size: 20, ls: 0 })); }

// ---------------------------------------------------------------- the machine
// belt: one loop around two drums
main.push(path_(`M${P(x0, y)}L${P(x1, y)}A${r},${r} 0 0 1 ${P(x1, y + 2 * r)}L${P(x0, y + 2 * r)}A${r},${r} 0 0 1 ${P(x0, y)}Z`));
det.push(path_(`M${P(x0, y + 7)}L${P(x1, y + 7)}A${r - 7},${r - 7} 0 0 1 ${P(x1, y + 2 * r - 7)}L${P(x0, y + 2 * r - 7)}A${r - 7},${r - 7} 0 0 1 ${P(x0, y + 7)}Z`));
// the bed between the drums, and its rollers
main.push(rect(x0 + 62, y + 17, x1 - x0 - 124, 2 * r - 34, 4));
det.push(hatch(x0 + 66, y + 21, x1 - x0 - 132, 18, 9, -55));
for (let i = 0; i < 17; i++) det.push(circle(x0 + 96 + i * ((x1 - x0 - 192) / 16), y + 56, 6));
// feet
for (const x of [x0 + 70, x1 - 130]) main.push(path_(`M${P(x, y + 2 * r + 2)}L${P(x - 14, y + 2 * r + 34)}L${P(x + 74, y + 2 * r + 34)}L${P(x + 60, y + 2 * r + 2)}`));
det.push(hatch(x0 + 64, y + 2 * r + 6, 62, 24, 8, -45), hatch(x1 - 136, y + 2 * r + 6, 62, 24, 8, -45));
main.push(line(x0 - 70, y + 2 * r + 34, 1560, y + 2 * r + 34));
let ground = "";
for (let i = 0; i < 70; i++) ground += `M${P(x0 - 62 + i * 21.6, y + 2 * r + 41)}L${P(x0 - 72 + i * 21.6, y + 2 * r + 49)}`;
det.push(path_(ground));
// the post, the rail and the panel
const px = x1 + 66;
main.push(path_(`M${P(px, y + 2 * r + 34)}L${P(px + 46, 420)}L${P(px + 70, 420)}L${P(px + 28, y + 2 * r + 34)}`));
main.push(path_(`M${P(px + 44, 436)}C${P(px - 20, 430)} ${P(px - 70, 452)} ${P(px - 84, 500)}L${P(px - 70, 504)}C${P(px - 58, 466)} ${P(px - 16, 448)} ${P(px + 41, 454)}`));
det.push(path_(Array.from({ length: 22 }, (_, i) => { const t = i / 22, yy = 440 + t * 300, xx = px + 48 - t * 42; return `M${P(xx + 4, yy)}L${P(xx + 20, yy - 10)}`; }).join("")));
main.push(path_(`M${P(px - 96, 290)}L${P(px + 176, 290)}Q${P(px + 190, 290)} ${P(px + 190, 304)}L${P(px + 190, 408)}Q${P(px + 190, 422)} ${P(px + 176, 422)}L${P(px - 96, 422)}Q${P(px - 110, 422)} ${P(px - 110, 408)}L${P(px - 110, 304)}Q${P(px - 110, 290)} ${P(px - 96, 290)}Z`));
main.push(rect(px - 92, 334, 264, 70, 5));
for (const [a, b] of [[px - 98, 302], [px + 178, 302], [px - 98, 411], [px + 178, 411]]) det.push(circle(a, b, 3.4));
// the drums' hubs stand still; their spokes turn (keyed)
for (const x of [x0, x1]) main.push(circle(x, cy, 25), circle(x, cy, 8));
det.push(hatchCircle(x0, cy, 7.5, 4), hatchCircle(x1, cy, 7.5, 4));

writePlate("mill", "DiffsHub's page as a treadmill, 3.2 km long", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- what moves
// cleats on the belt, a fifth of a million pixels apart, two lengths of them so the belt can run
const step = M.mu / 5; let cleat = "";
for (let i = 0; i * step <= (x1 - x0) * 2 + 1; i++) cleat += `M${P(x0 + i * step, y)}L${P(x0 + i * step, y - 5)}`;
const spokes = (x) => path_(Array.from({ length: 6 }, (_, i) => { const a = (i * Math.PI) / 3; return `M${P(x + 9 * Math.cos(a), cy + 9 * Math.sin(a))}L${P(x + 25 * Math.cos(a), cy + 25 * Math.sin(a))}`; }).join(""));
const t = tab(-WIN.w / 2, y - 8 - WIN.h, WIN.w, WIN.h, WIN.bar, 78);
// what the tab shows: a few lines of code, the same before and after
let inside = "";
[[0, 120], [14, 96], [14, 150], [28, 70], [28, 128], [14, 60], [0, 30], [0, 0], [0, 104], [14, 142], [14, 88]].forEach(([i, l], k) => { if (l) inside += `M${P(-WIN.w / 2 + 22 + i, y - 8 - WIN.h + WIN.bar + 20 + k * 15.4)}l${l + 24},0`; });
appendKeyed("mill", {
  cleats: { w: 2.4, items: [`<clipPath id="mill-belt"><rect x="${x0}" y="${y - 12}" width="${x1 - x0}" height="14"/></clipPath><g clip-path="url(#mill-belt)"><g class="run">${path_(cleat)}</g></g>`] },
  drumA: { w: 2.2, items: [spokes(x0)] },
  drumB: { w: 2.2, items: [spokes(x1)] },
  win: { w: 3, items: [...t.frame, ...t.cross, `<path class="ln" d="${inside}" stroke-width="2.2"/>`] },
});
void dimLine;
