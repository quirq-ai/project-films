// edges: THE EDGES, for the channel experiments (cylinder, opening), lib/fluid.ts:52 to :72:
//   inlet   the inlet face is set to u = U before and after every part of the step (:56)
//   outlet  the last column is copied outward, u and v (:57 to :58), with zero pressure
//           beyond it in the pressure solve (:90): an approximate open outlet (README :44)
//   walls   no flow through any face next to a wall or solid cell (:60 to :63); the
//           tangential ghost values are copied (:68 to :72), so fluid slides along: free-slip
// The cylinder obeys the same rule. Closed boxes (vortex pair, free box) have walls all
// round and remove the mean pressure (:90 to :93). The bottom right is left clear for the
// app's own notes paragraph (a real screen).
//
//   node assets/plates/src/edges.mjs

import { line, circle, rect, path_, arrow, curveArrow, hatch, hatchCircle, mono, note, writePlate, P, centreLine } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const inlet = { tone: "main", items: [], texts: [] }, outlet = { tone: "main", items: [], texts: [] };
const walls = { tone: "main", items: [], texts: [] }, closed = { tone: "det", items: [], texts: [] };

const U = 480; // plate px per unit
const X0 = 380, Y0 = 180, BW = 1.9 * U, BH = U;
const PX = (x) => X0 + x * U, PY = (y) => Y0 + BH - y * U;

// ---- the channel and its walls
main.push(line(X0, Y0, X0 + BW, Y0), line(X0, Y0 + BH, X0 + BW, Y0 + BH));
con.push(line(X0, Y0, X0, Y0 + BH), line(X0 + BW, Y0, X0 + BW, Y0 + BH));
det.push(hatch(X0, Y0 - 24, BW, 24, 11, -45));
det.push(hatch(X0, Y0 + BH, BW, 24, 11, -45));
con.push(centreLine(X0 - 30, Y0 + BH / 2, X0 + BW + 30, Y0 + BH / 2));

// ---- the cylinder
const CX = PX(0.56), CY = PY(0.5), R = 0.105 * U;
main.push(circle(CX, CY, R));
det.push(hatchCircle(CX, CY, R - 4, 8, -40));

// ---- inlet: equal arrows, held at U
const N = 7;
for (let k = 0; k < N; k++) {
  const y = Y0 + (BH * (k + 0.5)) / N;
  inlet.items.push(arrow(X0 - 52, y, X0 + 30, y, 11));
}
inlet.texts.push(mono(X0 - 72, Y0 + BH / 2 - 52, "INLET", { anchor: "end", size: 21, ls: 4 }));
inlet.texts.push(note(X0 - 72, Y0 + BH / 2 - 10, "u = U,", { anchor: "end", size: 27 }));
inlet.texts.push(note(X0 - 72, Y0 + BH / 2 + 26, "held every step", { anchor: "end", size: 27 }));

// ---- outlet: the last column copied out
outlet.items.push(path_(`M${P(X0 + BW, Y0)}L${P(X0 + BW + 26, Y0)}L${P(X0 + BW + 26, Y0 + BH)}L${P(X0 + BW, Y0 + BH)}`));
for (let k = 0; k < N; k++) {
  const y = Y0 + (BH * (k + 0.5)) / N;
  outlet.items.push(arrow(X0 + BW - 40, y, X0 + BW + 44, y, 11));
}
outlet.texts.push(mono(X0 + BW + 62, Y0 + BH / 2 - 52, "OUTLET", { size: 21, ls: 4 }));
outlet.texts.push(note(X0 + BW + 62, Y0 + BH / 2 - 10, "copied out,", { size: 27 }));
outlet.texts.push(note(X0 + BW + 62, Y0 + BH / 2 + 26, "zero pressure", { size: 27 }));
outlet.texts.push(note(X0 + BW + 62, Y0 + BH / 2 + 62, "beyond", { size: 27 }));

// ---- walls: nothing through, free to slide (the accent: velocity right up to the wall)
const SX = PX(1.36);
for (let k = 0; k < 4; k++) {
  const y = Y0 + 14 + k * 24;
  acc.push(arrow(SX, y, SX + 74, y, 10));
  acc.push(arrow(SX, Y0 + BH - 14 - k * 24, SX + 74, Y0 + BH - 14 - k * 24, 10));
}
walls.items.push(line(SX, Y0 + 4, SX, Y0 + 96), line(SX, Y0 + BH - 4, SX, Y0 + BH - 96));
walls.texts.push(mono(PX(0.95), Y0 - 52, "WALLS: NOTHING THROUGH, FREE TO SLIDE", { anchor: "middle", size: 20, ls: 4 }));
// the cylinder slides too
walls.items.push(curveArrow(CX - R - 14, CY - 22, CX - R + 4, CY - R - 16, CX + 26, CY - R - 12, 10));
walls.items.push(curveArrow(CX - R - 14, CY + 22, CX - R + 4, CY + R + 16, CX + 26, CY + R + 12, 10));
walls.texts.push(note(CX, CY + R + 58, "the cylinder: the same rule", { anchor: "middle", size: 25 }));

// ---- closed boxes
closed.texts.push(mono(290, Y0 + BH + 96, "CLOSED BOXES", { size: 18, ls: 3 }));
closed.texts.push(note(290, Y0 + BH + 132, "walls all round,", { size: 25 }));
closed.texts.push(note(290, Y0 + BH + 164, "mean pressure removed", { size: 25 }));

writePlate("edges", "The edges: inlet held at U, outlet copied out, free-slip walls", { con, main, det, acc, lbl });
appendKeyed("edges", { inlet, outlet, walls, closed });
