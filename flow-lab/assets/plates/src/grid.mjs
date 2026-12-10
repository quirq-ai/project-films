// grid: THE GRID. The whole computational box at true count: 152 by 80 square cells of side
// h = 1/80 over a box 1.9 by 1 (lib/fluid.ts:14 to :15), with the cylinder exactly as the
// code marks it: every cell whose centre lies within 0.105 of (0.56, 0.5), 220 cells, a
// staircase (lib/fluid.ts:29, :155 to :159). A magnifier lifts one cell into an inset with
// the staggered (MAC) layout of lib/fluid.ts:7: p at the centre, u on the left and right
// faces, v on the bottom and top faces. Keyed: the column count (152), the row count (80),
// the centre (pressure) and the faces (velocity, the accent tone).
//
// The cell pitch is 50/7 plate px so that at the film's 0.84 scale every grid line falls on
// a whole screen pixel (6 px apart) and the fine mesh does not shimmer.
//
//   node assets/plates/src/grid.mjs

import { line, circle, rect, path_, arrow, dimLine, hatchCircle, mono, note, writePlate, P, centreLine } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const cols = { tone: "main", items: [], texts: [] }, rows = { tone: "main", items: [], texts: [] };
const pc = { tone: "main", items: [], texts: [] }, faces = { tone: "acc", items: [], texts: [] };

const NX = 152, NY = 80, H = 1 / 80;
const C = 50 / 7; // plate px per cell
// screen = 520 + 0.84 x, 100 + 0.84 y; put the box corner on a half pixel of the screen
const X0 = (760.5 - 520) / 0.84, Y0 = (215.5 - 100) / 0.84;
const BW = NX * C, BH = NY * C;
const PX = (x) => X0 + (x / H) * C; // domain x (0 to 1.9) to plate x
const PY = (y) => Y0 + BH - (y / H) * C; // domain y (0 to 1, up) to plate y

// ---- the mesh: every cell line (construction), the box (main)
for (let i = 0; i <= NX; i++) con.push(line(X0 + i * C, Y0, X0 + i * C, Y0 + BH));
for (let j = 0; j <= NY; j++) con.push(line(X0, Y0 + j * C, X0 + BW, Y0 + j * C));
main.push(rect(X0, Y0, BW, BH));

// ---- the cylinder: the code's own cells (obstacle(.56, .5, .105): i 3 to nx-2, j 2 to ny-1)
const solid = new Set();
for (let j = 2; j < NY; j++) for (let i = 3; i < NX - 1; i++) {
  if (Math.hypot((i - 0.5) * H - 0.56, (j - 0.5) * H - 0.5) < 0.105) solid.add(`${i},${j}`);
}
if (solid.size !== 220) throw new Error(`cylinder cells: ${solid.size}, expected 220`);
// boundary edges between integer lattice points (cell i spans x (i-1)h to ih)
const edges = [];
for (const key of solid) {
  const [i, j] = key.split(",").map(Number);
  if (!solid.has(`${i - 1},${j}`)) edges.push([[i - 1, j - 1], [i - 1, j]]);
  if (!solid.has(`${i + 1},${j}`)) edges.push([[i, j - 1], [i, j]]);
  if (!solid.has(`${i},${j - 1}`)) edges.push([[i - 1, j - 1], [i, j - 1]]);
  if (!solid.has(`${i},${j + 1}`)) edges.push([[i - 1, j], [i, j]]);
}
// chain the edges into one closed outline
const k = (p) => `${p[0]},${p[1]}`;
const adj = new Map();
for (const [a, b] of edges) {
  adj.set(k(a), [...(adj.get(k(a)) || []), b]);
  adj.set(k(b), [...(adj.get(k(b)) || []), a]);
}
const start = edges[0][0];
const loop = [start];
let prev = null, cur = start;
for (let n = 0; n < edges.length; n++) {
  const next = adj.get(k(cur)).find((q) => !prev || k(q) !== k(prev));
  if (!next || k(next) === k(start)) break;
  loop.push(next);
  prev = cur;
  cur = next;
}
const LX = (i) => X0 + i * C, LY = (j) => Y0 + BH - j * C;
main.push(path_(`M${loop.map(([i, j]) => P(LX(i), LY(j))).join("L")}Z`));
const CX = PX(0.56), CY = PY(0.5), R = (0.105 / H) * C;
det.push(hatchCircle(CX, CY, R - 7.5, 7, -40));

// ---- axes, as the app labels them (x/H 0 to 1.90, y/H 0 to 1)
lbl.push(mono(X0, Y0 + BH + 30, "0", { anchor: "middle", size: 17, ls: 1 }));
lbl.push(mono(X0 + BW, Y0 + BH + 30, "1.9", { anchor: "middle", size: 17, ls: 1 }));
lbl.push(mono(X0 - 14, Y0 + 6, "1", { anchor: "end", size: 17, ls: 1 }));

// ---- keyed: the column count under the box, the row count at its right
const DY = Y0 + BH + 58;
cols.items.push(dimLine(X0, DY, X0 + BW, DY));
cols.items.push(line(X0, Y0 + BH + 42, X0, DY + 12), line(X0 + BW, Y0 + BH + 42, X0 + BW, DY + 12));
cols.texts.push(mono(X0 + BW / 2, DY + 40, "152 CELLS ACROSS", { anchor: "middle", size: 21, ls: 4 }));
const DX = X0 + BW + 44;
rows.items.push(dimLine(DX, Y0, DX, Y0 + BH));
rows.items.push(line(X0 + BW + 28, Y0, DX + 12, Y0), line(X0 + BW + 28, Y0 + BH, DX + 12, Y0 + BH));
rows.texts.push(`<text x="${(DX + 36).toFixed(1)}" y="${(Y0 + BH / 2).toFixed(1)}" text-anchor="middle" font-size="21" letter-spacing="4" class="mono" font-family="JetBrains Mono, ui-monospace, monospace" fill="currentColor" transform="rotate(90 ${(DX + 36).toFixed(1)} ${(Y0 + BH / 2).toFixed(1)})">80 CELLS UP</text>`);

// ---- the cylinder's label
lbl.push(note(CX + R + 26, CY + R + 52, "the cylinder: 220 whole cells", { size: 25 }));
det.push(path_(`M${P(CX + R * 0.72, CY + R * 0.72)}L${P(CX + R + 16, CY + R + 30)}L${P(CX + R + 20, CY + R + 44)}`));

// ---- the magnifier: one cell up and left of the cylinder, lifted into the inset
const MI = 30, MJ = 64; // cell (i, j)
const mx = LX(MI - 0.5), my = LY(MJ - 0.5);
det.push(circle(mx, my, 15));
det.push(rect(LX(MI - 1), LY(MJ), C, C));
// the inset: one cell, 190 plate px
const IX = 36, IY = 196, IS = 190;
const icx = IX + IS / 2, icy = IY + IS / 2;
det.push(line(mx - 11, my - 10, IX + IS + 2, IY + 2), line(mx - 11, my + 10, IX + IS + 2, IY + IS - 2));
main.push(rect(IX, IY, IS, IS));
// neighbour cells, dashed stubs
for (const [x1, y1, x2, y2] of [
  [IX - 46, IY, IX, IY], [IX + IS, IY, IX + IS + 46, IY], [IX - 46, IY + IS, IX, IY + IS], [IX + IS, IY + IS, IX + IS + 46, IY + IS],
  [IX, IY - 46, IX, IY], [IX + IS, IY - 46, IX + IS, IY], [IX, IY + IS, IX, IY + IS + 46], [IX + IS, IY + IS, IX + IS, IY + IS + 46],
]) con.push(centreLine(x1, y1, x2, y2, [8, 6]));
lbl.push(mono(IX, IY - 64, "ONE CELL", { size: 19, ls: 4 }));
// h, under the inset
const hy = IY + IS + 78;
det.push(dimLine(IX, hy, IX + IS, hy));
det.push(line(IX, IY + IS + 52, IX, hy + 10), line(IX + IS, IY + IS + 52, IX + IS, hy + 10));
lbl.push(note(icx, hy + 40, "h = 1/80", { anchor: "middle", size: 27 }));
// keyed: the centre (pressure)
pc.items.push(circle(icx, icy, 10));
pc.items.push(circle(icx, icy, 3.5));
pc.texts.push(note(icx + 18, icy - 16, "p", { size: 34 }));
// keyed: the faces (velocity), arrows centred on each face
const AL = 66;
faces.items.push(arrow(IX - AL / 2, icy, IX + AL / 2, icy, 12));
faces.items.push(arrow(IX + IS - AL / 2, icy, IX + IS + AL / 2, icy, 12));
faces.items.push(arrow(icx, IY + IS + AL / 2, icx, IY + IS - AL / 2, 12));
faces.items.push(arrow(icx, IY + AL / 2, icx, IY - AL / 2, 12));
faces.texts.push(note(IX - 22, icy - 14, "u", { anchor: "end", size: 34 }));
faces.texts.push(note(IX + IS + 22, icy - 14, "u", { size: 34 }));
faces.texts.push(note(icx + 16, IY + IS + 30, "v", { size: 34 }));
faces.texts.push(note(icx + 16, IY - 16, "v", { size: 34 }));

writePlate("grid", "The grid: 152 by 80 cells, p at the centres, u and v on the faces", { con, main, det, acc, lbl });
appendKeyed("grid", { cols, rows, pc, faces });
