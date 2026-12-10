// grid: THE GRID. The double slit bench as the code lays it out (src/stations/double-slit.js:9,
// :11): 720 by 600 cells of 0.0625 nm, a 40 cell absorbing border, the source line at column
// 56, the wall at column 230 (6 thick) with two 22 cell slits 80 apart, the screen at column
// 678. Right: what one step does (src/engines/wave2d.js:5 to :7, :36, :41 to :47): the
// five-point Laplacian, and Visscher's staggered leapfrog, the real part at whole steps and
// the imaginary part at half steps, dt = 0.4 below dx²/2 = 0.5; 30 steps a frame
// (double-slit.js:438). The accent is the leapfrog itself.
//
//   node assets/plates/src/grid.mjs

import { line, circle, rect, path_, centreLine, dimLine, hatch, ticks, arrow, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const dims = { tone: "det", items: [], texts: [] };
const cell = { tone: "main", items: [], texts: [] };
const steps = { tone: "main", items: [], texts: [] };

// ---- the bench, 0.95 px per cell
const S = 0.95, X0 = 96, Y0 = 150, NX = 720, NY = 600, PAD = 40;
const X = (c) => X0 + c * S, Y = (r) => Y0 + r * S;
main.push(rect(X(0), Y(0), NX * S, NY * S));
con.push(rect(X(PAD), Y(PAD), (NX - 2 * PAD) * S, (NY - 2 * PAD) * S));
// the absorbing border: four hatched bands
det.push(hatch(X(0), Y(0), NX * S, PAD * S, 10, -45));
det.push(hatch(X(0), Y(NY - PAD), NX * S, PAD * S, 10, -45));
det.push(hatch(X(0), Y(PAD), PAD * S, (NY - 2 * PAD) * S, 10, -45));
det.push(hatch(X(NX - PAD), Y(PAD), PAD * S, (NY - 2 * PAD) * S, 10, -45));
// source line at column 56, its Gaussian profile drawn beside it
const CY = 300, GUN = 56;
main.push(line(X(GUN), Y(CY - 110), X(GUN), Y(CY + 110)));
const prof = [];
for (let r = -150; r <= 150; r += 5) prof.push([X(GUN) - 14 * Math.exp(-0.25 * (r / 60) ** 2), Y(CY + r)]);
det.push(`<polyline points="${prof.map(([x, y]) => P(x, y)).join(" ")}"/>`);
// the wall at column 230, 6 cells thick, slits of 22 cells centred 80 apart
const WALL = 230, WT = 6, a = 22, d = 80;
const slits = [[CY - d / 2 - a / 2, CY - d / 2 + a / 2], [CY + d / 2 - a / 2, CY + d / 2 + a / 2]];
const solid = [[PAD, slits[0][0]], [slits[0][1], slits[1][0]], [slits[1][1], NY - PAD]];
for (const [r1, r2] of solid) {
  main.push(rect(X(WALL), Y(r1), WT * S, (r2 - r1) * S));
}
// the screen at column 678
const SCR = NX - PAD - 2;
main.push(line(X(SCR), Y(PAD), X(SCR), Y(NY - PAD)));
// the wave leaving each slit (illustrative: crest spacing 18 cells, the 1.12 nm wavelength)
for (const [r1, r2] of slits) {
  const cy = Y((r1 + r2) / 2), cx = X(WALL + WT);
  for (let k = 1; k <= 23; k++) {
    const R = k * 18 * S, lim = Math.min(1.05, Math.acos(Math.min(1, 0)) * 0.72);
    const ang = Math.min(lim, Math.asin(Math.min(1, ((NY / 2 - PAD) * S) / R)));
    const xa = cx + R * Math.cos(ang), ya1 = cy - R * Math.sin(ang), ya2 = cy + R * Math.sin(ang);
    if (cx + R > X(SCR) - 4) break;
    con.push(path_(`M${P(xa, ya1)}A${R.toFixed(1)} ${R.toFixed(1)} 0 0 1 ${P(xa, ya2)}`));
  }
}
for (const [c, name, n] of [[GUN, "SOURCE", "COL 56"], [WALL + 3, "WALL", "COL 230"], [SCR, "SCREEN", "COL 678"]]) {
  lbl.push(mono(X(c), Y(0) - 46, name, { anchor: "middle", size: 19, ls: 3 }));
  lbl.push(mono(X(c), Y(0) - 20, n, { anchor: "middle", size: 15, ls: 2 }));
}
lbl.push(note(X(46), Y(510), "absorbing border", { size: 24 }));
lbl.push(mono(X(46), Y(510) + 30, "40 CELLS", { size: 16, ls: 2 }));

// ---- dimensions (keyed on "720")
dims.items.push(dimLine(X(0), Y(NY) + 36, X(NX), Y(NY) + 36));
dims.items.push(ticks(X(0), Y(NY) + 60, X(NX), Y(NY) + 60, 36, 6, 6));
dims.texts.push(mono(X(NX / 2), Y(NY) + 100, "720 CELLS · 45 NM", { anchor: "middle", size: 22, ls: 4 }));
dims.items.push(dimLine(X(NX) + 36, Y(0), X(NX) + 36, Y(NY - PAD) - 40));
dims.texts.push(mono(X(NX) + 54, Y(NY / 2) - 6, "600 CELLS", { size: 22, ls: 4 }));
dims.texts.push(mono(X(NX) + 54, Y(NY / 2) + 24, "37.5 NM", { size: 22, ls: 4 }));

// ---- one cell and its four neighbours (keyed on "grid")
const MX = X(470), MY = Y(160);
cell.items.push(rect(MX - 5, MY - 5, 10, 10));
cell.items.push(circle(MX, MY, 16));
const SX = 1250, SY = 300, Q = 64;
cell.items.push(path_(`M${P(MX + 14, MY - 10)}C${P(MX + 220, MY - 120)} ${P(SX - 260, SY - 160)} ${P(SX - Q * 1.6 - 14, SY - 20)}`));
for (const [dx, dy, w] of [[0, 0, "-4"], [-1, 0, "1"], [1, 0, "1"], [0, -1, "1"], [0, 1, "1"]]) {
  cell.items.push(rect(SX + dx * (Q + 8) - Q / 2, SY + dy * (Q + 8) - Q / 2, Q, Q, 6));
  cell.texts.push(mono(SX + dx * (Q + 8), SY + dy * (Q + 8) + 10, w, { anchor: "middle", size: 28, ls: 0 }));
}
cell.texts.push(mono(SX, SY + 1.5 * Q + 54, "FIVE-POINT LAPLACIAN", { anchor: "middle", size: 20, ls: 3 }));
cell.texts.push(note(SX, SY + 1.5 * Q + 92, "one cell is 0.0625 nm", { anchor: "middle", size: 26 }));

// ---- the staggered leapfrog (the timeline is keyed on "thirty", the hops are the accent)
const TX = 940, TW = 150, RY = 716, IY = 812;
steps.items.push(line(TX - 20, RY, TX + 3.6 * TW, RY));
steps.items.push(line(TX - 20, IY, TX + 3.6 * TW, IY));
const rs = [0, 1, 2, 3].map((i) => [TX + i * TW, RY]);
const is = [0, 1, 2].map((i) => [TX + (i + 0.5) * TW, IY]);
rs.forEach(([x, y]) => steps.items.push(circle(x, y, 9)));
is.forEach(([x, y]) => steps.items.push(circle(x, y, 9)));
steps.texts.push(mono(TX - 34, RY + 7, "R", { anchor: "end", size: 24, ls: 0 }));
steps.texts.push(mono(TX - 34, IY + 7, "I", { anchor: "end", size: 24, ls: 0 }));
steps.texts.push(mono(TX, RY - 26, "t", { anchor: "middle", size: 18, ls: 1 }));
steps.texts.push(mono(TX + TW, RY - 26, "t + dt", { anchor: "middle", size: 18, ls: 1 }));
steps.texts.push(mono(TX + 0.5 * TW, IY + 40, "t + dt/2", { anchor: "middle", size: 18, ls: 1 }));
steps.texts.push(mono(TX - 60, 664, "REAL PART AT WHOLE STEPS", { size: 19, ls: 3 }));
steps.texts.push(mono(TX - 60, 900, "IMAGINARY PART AT HALF STEPS", { size: 19, ls: 3 }));
for (let i = 0; i < 3; i++) {
  const [x1, y1] = rs[i], [x2, y2] = is[i], [x3, y3] = rs[i + 1];
  acc.push(arrow(x1 + 7, y1 + 7, x2 - 7, y2 - 9, 11));
  acc.push(arrow(x2 + 7, y2 - 9, x3 - 7, y3 + 9, 11));
}
steps.texts.push(mono(TX - 60, 562, "R ← R - dt/2 · ∇²I", { size: 25, ls: 1 }));
steps.texts.push(mono(TX - 60, 600, "I ← I + dt/2 · ∇²R", { size: 25, ls: 1 }));
steps.texts.push(note(1530, 562, "dt = 0.4", { anchor: "end", size: 28 }));
steps.texts.push(note(1530, 598, "stable below dx²/2 = 0.5", { anchor: "end", size: 26 }));

writePlate("grid", "The grid: 720 by 600 cells, a five-point Laplacian and a staggered leapfrog", { con, main, det, acc, lbl });
appendKeyed("grid", { dims, cell, steps });
