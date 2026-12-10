// globe: A GLOBE OF DOTS. How quirq orbit draws a globe (js/scene.js:71-110, sampleDots): the
// section's icon is drawn on a 256 px canvas (drawIcon, js/icons.js); the sphere is walked on
// 61 latitude rings 0.043 rad apart (lat -1.3 to 1.3, each ring cut into floor(2 pi cos(lat) /
// 0.043) points, every other ring shifted half a step); the icon is laid on the sphere head on
// with a half-width of 0.66, twice (centred at longitude 0 and at pi), and a point keeps a dot
// where the icon's alpha is over 110. The Work globe (icon 'code') keeps 418 dots in front and
// 417 behind: 835, the count the live page draws (tools/dots.mjs, tools/draws.mjs). The icon
// mask, the rings and the front dots are the real ones (assets/plates/src/data/dots.json).
// The accent is the icon laid on the sphere.
//
//   node assets/plates/src/globe.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { line, circle, rect, path_, centreLine, dimLine, arrow, mono, note, display, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const D = JSON.parse(fs.readFileSync(path.join(here, "data/dots.json"), "utf8"));

const con = [], main = [], det = [], acc = [], lbl = [];
// keyed parts, each on a word of its own
const icon = { tone: "main", items: [], texts: [] }; // "icon": the mask's outline on the canvas
const cnv = { tone: "det", items: [], texts: [] }; // "canvas": its size
const lay = { tone: "acc", items: [], texts: [] }; // "covers": the icon laid on the sphere
const dots = { tone: "acc", items: [], texts: [] }; // "dot": the 418 front dots
const back = { tone: "acc", items: [], texts: [] }; // "835": both faces and the count
const all = { tone: "det", items: [], texts: [] }; // the other globes

// ---------------------------------------------------------------- 1 · the icon on its canvas
const C0 = { x: 116, y: 300, s: 5 }; // 64 x 64 cells of 4 canvas px, 5 plate px each: 320 px
const N = 64, side = N * C0.s;
main.push(rect(C0.x, C0.y, side, side));
// canvas ticks every 32 canvas px (8 cells)
let tk = "";
for (let i = 0; i <= 8; i++) {
  const x = C0.x + i * 8 * C0.s, L = i % 4 === 0 ? 14 : 8;
  tk += `M${P(x, C0.y)}L${P(x, C0.y - L)}`;
  tk += `M${P(C0.x, C0.y + i * 8 * C0.s)}L${P(C0.x - L, C0.y + i * 8 * C0.s)}`;
}
det.push(path_(tk));
cnv.texts.push(mono(C0.x, C0.y - 26, "0", { size: 16, ls: 1 }));
cnv.texts.push(mono(C0.x + side, C0.y - 26, "256", { anchor: "middle", size: 16, ls: 1 }));
cnv.texts.push(mono(C0.x - 22, C0.y + side + 6, "256", { anchor: "end", size: 16, ls: 1 }));
cnv.texts.push(note(C0.x, C0.y + side + 50, "a 256 px canvas", { size: 27 }));
// the mask's outline: every edge between a covered and an empty cell, joined into runs
const cov = (r, c) => r >= 0 && c >= 0 && r < N && c < N && D.grid[r][c] === "#";
let edges = "";
for (let r = 0; r <= N; r++) {
  // horizontal edges along y = r
  let run = null;
  for (let c = 0; c <= N; c++) {
    const e = c < N && cov(r - 1, c) !== cov(r, c);
    if (e && run === null) run = c;
    if (!e && run !== null) {
      edges += `M${P(C0.x + run * C0.s, C0.y + r * C0.s)}L${P(C0.x + c * C0.s, C0.y + r * C0.s)}`;
      run = null;
    }
  }
}
for (let c = 0; c <= N; c++) {
  let run = null;
  for (let r = 0; r <= N; r++) {
    const e = r < N && cov(r, c - 1) !== cov(r, c);
    if (e && run === null) run = r;
    if (!e && run !== null) {
      edges += `M${P(C0.x + c * C0.s, C0.y + run * C0.s)}L${P(C0.x + c * C0.s, C0.y + r * C0.s)}`;
      run = null;
    }
  }
}
icon.items.push(path_(edges));
icon.texts.push(mono(C0.x + side / 2, C0.y + side + 92, "drawIcon(ctx, 'code', 256)", { anchor: "middle", size: 18, ls: 0 }));
icon.texts.push(note(C0.x + side / 2, C0.y + side + 132, "kept where alpha > 110", { anchor: "middle", size: 25 }));
lbl.push(mono(C0.x, 214, "1 · THE ICON", { size: 20, ls: 4 }));

// ---------------------------------------------------------------- 2 · the sphere, head on
const S = { x: 800, y: 470, r: 240 };
main.push(circle(S.x, S.y, S.r));
con.push(centreLine(S.x - S.r - 30, S.y, S.x + S.r + 30, S.y));
con.push(centreLine(S.x, S.y - S.r - 30, S.x, S.y + S.r + 30));
// the 61 latitude rings, seen head on: one chord each
let rings = "";
for (const { lat } of D.rings) {
  const y = S.y - Math.sin(lat) * S.r, half = Math.cos(lat) * S.r;
  rings += `M${P(S.x - half, y)}L${P(S.x + half, y)}`;
}
con.push(path_(rings));
lbl.push(mono(S.x - S.r, 214, "2 · HEAD ON", { size: 20, ls: 4 }));
lbl.push(mono(S.x, S.y + S.r + 62, "61 RINGS, 0.043 RAD APART", { anchor: "middle", size: 18, ls: 3 }));
// the icon laid on the sphere: half-width 0.66 (span), centred where the sphere faces you
const sp = 0.66 * S.r;
lay.items.push(rect(S.x - sp, S.y - sp, 2 * sp, 2 * sp));
lay.items.push(dimLine(S.x, S.y - sp - 18, S.x + sp, S.y - sp - 18));
lay.texts.push(mono(S.x + sp / 2, S.y - sp - 30, "SPAN 0.66", { anchor: "middle", size: 16, ls: 2 }));
// from the canvas to the sphere (the accent layer: the one idea)
acc.push(arrow(C0.x + side + 24, C0.y + side / 2, S.x - sp - 20, C0.y + side / 2, 13));
lbl.push(note(C0.x + side + 82, C0.y + side / 2 - 18, "laid on", { anchor: "middle", size: 25 }));
// the dots it keeps in front (real positions)
for (const [x, y] of D.dots) dots.items.push(`<circle class="fillc dt" cx="${(S.x + x * S.r).toFixed(1)}" cy="${(S.y - y * S.r).toFixed(1)}" r="2.7"/>`);
dots.texts.push(note(S.x, S.y + S.r + 104, `${D.dots.length} dots face the front`, { anchor: "middle", size: 27 }));

// ---------------------------------------------------------------- 3 · front and back
const B = { x: 1320, y: 380, r: 130 };
main.push(circle(B.x, B.y, B.r));
lbl.push(mono(B.x - 170, 214, "3 · FRONT AND BACK", { size: 20, ls: 4 }));
det.push(note(B.x, B.y + 7, "seen from the side", { anchor: "middle", size: 21 }));
// the icon covers latitudes up to asin(0.66) on each face: an arc at longitude 0 (in front,
// drawn on the right) and one at pi (behind, on the left)
const a0 = Math.asin(0.66);
const arc = (sgn) => {
  const r = B.r + 10;
  const p1 = [B.x + sgn * r * Math.cos(a0), B.y - r * Math.sin(a0)];
  const p2 = [B.x + sgn * r * Math.cos(a0), B.y + r * Math.sin(a0)];
  return path_(`M${P(...p1)}A${r} ${r} 0 0 ${sgn > 0 ? 1 : 0} ${P(...p2)}`);
};
lay.items.push(arc(1));
back.items.push(arc(-1));
dots.texts.push(mono(B.x + B.r + 22, B.y + 7, "418 FRONT", { size: 18, ls: 2 }));
back.texts.push(mono(B.x - B.r - 22, B.y + 7, "417 BACK", { anchor: "end", size: 18, ls: 2 }));
back.texts.push(note(B.x, B.y + B.r + 40, "longitude 0 in front, π behind", { anchor: "middle", size: 23 }));
// the count
back.texts.push(display(B.x, B.y + B.r + 162, "835", { anchor: "middle", size: 96 }));
back.texts.push(mono(B.x, B.y + B.r + 214, "DOTS ON THE WORK GLOBE", { anchor: "middle", size: 17, ls: 3 }));
all.items.push(line(B.x - 180, B.y + B.r + 236, B.x + 180, B.y + B.r + 236));
all.texts.push(mono(B.x, B.y + B.r + 266, "XO 562 · PROCESS 997", { anchor: "middle", size: 16, ls: 2 }));
all.texts.push(mono(B.x, B.y + B.r + 292, "RESEARCH 560 · NOTES 793", { anchor: "middle", size: 16, ls: 2 }));
all.texts.push(note(B.x, B.y + B.r + 328, "3,747 dots on five globes", { anchor: "middle", size: 24 }));

writePlate("globe", "A globe of dots: an icon on a canvas, laid on a sphere of rings, kept where it covers it, front and back", { con, main, det, acc, lbl });
appendKeyed("globe", { icon, cnv, lay, dots, back, all });
