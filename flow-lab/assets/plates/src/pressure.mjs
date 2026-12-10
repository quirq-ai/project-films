// pressure: THE PRESSURE SOLVE (lib/fluid.ts:80 to :95). Left: a patch of cells and the order
// one sweep visits them, row by row from the bottom, each row left to right, updating in
// place; 45 sweeps a step (defaults, :4), 100 at a restart (:43). Right: one cell, enlarged.
// Its net outflow d = (u right − u left) + (v top − v bottom); the code pushes each open face
// out by c = −1.75 d / s (s = open sides), which brings the cell toward equal inflow and
// outflow, and adds (h / dt) c to the cell's pressure. Drawn for a cell with more in than
// out (d < 0, so c > 0 and every face is pushed outward: the accent). Under them, the app's
// own live readout of the RMS divergence before and after the solve (1.4e-1 and 1.6e-2,
// FACTS.md). The bottom band is left clear for the real "Pressure iterations 45" control.
//
//   node assets/plates/src/pressure.mjs

import { line, rect, path_, arrow, mono, note, writePlate, P, centreLine } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const sweep = { tone: "main", items: [], texts: [] }, ret = { tone: "con", items: [], texts: [] };
const pick = { tone: "det", items: [], texts: [] }, cell = { tone: "main", items: [], texts: [] };
const bars = { tone: "main", items: [], texts: [] };

// ---- the patch: 5 by 4 cells
const X0 = 300, Y0 = 180, C = 76, NC = 5, NR = 4;
for (let i = 0; i <= NC; i++) main.push(line(X0 + i * C, Y0, X0 + i * C, Y0 + NR * C));
for (let j = 0; j <= NR; j++) main.push(line(X0, Y0 + j * C, X0 + NC * C, Y0 + j * C));
// the sweep: rows from the bottom, left to right
const cy = (r) => Y0 + NR * C - C / 2 - r * C;
for (let r = 0; r < NR; r++) {
  sweep.items.push(arrow(X0 + 16, cy(r), X0 + NC * C - 12, cy(r), 11));
  if (r + 1 < NR) ret.items.push(centreLine(X0 + NC * C - 12, cy(r) - 6, X0 + 16, cy(r + 1) + 6, [7, 6]));
}
sweep.texts.push(mono(X0, Y0 + NR * C + 46, "ONE SWEEP: ROW BY ROW, IN PLACE", { size: 18, ls: 3 }));
sweep.texts.push(mono(X0, Y0 + NR * C + 80, "45 A STEP · 100 AT A RESTART", { size: 18, ls: 3 }));
// the cell being visited: row 1, column 3
const PI_ = 2, PJ = 1;
const px = X0 + PI_ * C, py = Y0 + NR * C - (PJ + 1) * C;
pick.items.push(rect(px + 5, py + 5, C - 10, C - 10));

// ---- the cell, enlarged
const BX = 1030, BY = 196, BS = 220, bcx = BX + BS / 2, bcy = BY + BS / 2;
pick.items.push(line(px + C - 5, py + 5, BX - 8, BY + 4), line(px + C - 5, py + C - 5, BX - 8, BY + BS - 4));
cell.items.push(rect(BX, BY, BS, BS));
// the flow through it: more in (left, bottom) than out (right, top)
cell.items.push(arrow(BX - 70, bcy + 18, BX + 50, bcy + 18, 13));
cell.items.push(arrow(bcx - 18, BY + BS + 70, bcx - 18, BY + BS - 50, 13));
cell.items.push(arrow(BX + BS - 22, bcy + 18, BX + BS + 26, bcy + 18, 11));
cell.items.push(arrow(bcx - 18, BY + 22, bcx - 18, BY - 26, 11));
cell.texts.push(note(BX - 76, bcy + 6, "in", { anchor: "end", size: 26 }));
cell.texts.push(note(BX + BS + 34, bcy + 50, "out", { size: 26 }));
// the push: every open face moved out by c (the accent)
acc.push(arrow(BX + 22, bcy - 30, BX - 34, bcy - 30, 11));
acc.push(arrow(BX + BS - 22, bcy - 30, BX + BS + 34, bcy - 30, 11));
acc.push(arrow(bcx + 30, BY + 22, bcx + 30, BY - 34, 11));
acc.push(arrow(bcx + 30, BY + BS - 22, bcx + 30, BY + BS + 34, 11));
cell.texts.push(note(bcx + 46, BY - 12, "c", { size: 30 }));
cell.texts.push(note(bcx, bcy + 10, "p", { anchor: "middle", size: 34 }));
// the rule, in the code's own terms
const FX = 900, FY = 520, FL = 36;
cell.texts.push(note(FX, FY, "d = (u right − u left) + (v top − v bottom)", { size: 26 }));
cell.texts.push(note(FX, FY + FL, "c = −1.75 × d / s,  s = open sides", { size: 26 }));
cell.texts.push(note(FX, FY + 2 * FL, "each open face moves out by c", { size: 26 }));
cell.texts.push(note(FX, FY + 3 * FL, "p += (h / dt) × c", { size: 26 }));
pick.items.push(line(FX - 24, FY - 26, FX - 24, FY + 3 * FL + 8));

// ---- the app's own readout, before and after (live, t* 29.92)
const GX = 430, GY = 690, S = 3200;
bars.texts.push(mono(X0, GY - 52, "RMS DIVERGENCE · THE APP, LIVE", { size: 18, ls: 3 }));
bars.items.push(path_(`M${P(GX, GY - 14)}L${P(GX + 0.14 * S, GY - 14)}L${P(GX + 0.14 * S, GY + 14)}L${P(GX, GY + 14)}`));
bars.items.push(path_(`M${P(GX, GY + 40)}L${P(GX + 0.016 * S, GY + 40)}L${P(GX + 0.016 * S, GY + 68)}L${P(GX, GY + 68)}`));
bars.items.push(line(GX, GY - 30, GX, GY + 84));
bars.texts.push(mono(X0, GY + 7, "BEFORE", { size: 18, ls: 3 }));
bars.texts.push(mono(X0, GY + 61, "AFTER", { size: 18, ls: 3 }));
bars.texts.push(mono(GX + 0.14 * S + 16, GY + 7, "1.4e-1", { size: 20, ls: 1 }));
bars.texts.push(mono(GX + 0.016 * S + 16, GY + 61, "1.6e-2", { size: 20, ls: 1 }));

writePlate("pressure", "The pressure solve: 45 sweeps, each cell's faces pushed toward in = out", { con, main, det, acc, lbl });
appendKeyed("pressure", { sweep, ret, pick, cell, bars });
