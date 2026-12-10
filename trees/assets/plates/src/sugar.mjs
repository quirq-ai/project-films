// sugar: SUGAR TO WOOD. Where the fixed carbon goes, in the page's step (index.html:603 to
// :665). All of it lands in the reserve, the starch store (:628). Breathing draws on it every
// step, day and night: R = rm · living C · 2^((T - 20)/10), rm 9.0×10⁻⁹ per second (:508),
// living C = leaf + 0.4 root + 0.06 wood + reserve (:623 to :627). New leaves come from it up
// to the leaf ceiling, each gram costing 1.25 (growth respiration 25 %, :631 to :639); in
// autumn 45 % of a shed leaf comes back and 55 % falls (:640 to :642). Only the surplus above
// a winter store, 1.1 · ceiling · 1.25 (:646), is built, again at 1.25, and split stem 42 %,
// branches 28 %, roots 30 % (:647 to :653, alloc :512). The accent is the surplus.
//
//   node assets/plates/src/sugar.mjs

import { line, path_, arrow, mono, note, writePlate, hatch, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const breath = { tone: "main", items: [], texts: [] }, leaves = { tone: "main", items: [], texts: [] }, tree = { tone: "main", items: [], texts: [] }, split = { tone: "det", items: [], texts: [] }, surp = { tone: "det", items: [], texts: [] };

// the reserve: a vessel with the starch in it
const TX = 400, TY = 250, TW = 210, TH = 430;
main.push(path_(`M${P(TX, TY)}L${P(TX, TY + TH)}L${P(TX + TW, TY + TH)}L${P(TX + TW, TY)}`));
con.push(line(TX - 14, TY, TX + TW + 14, TY));
det.push(hatch(TX + 6, TY + 170, TW - 12, TH - 176, 11, -45));
con.push(line(TX, TY + 170, TX + TW, TY + 170));
lbl.push(mono(TX + TW / 2, TY + TH + 44, "RESERVE · STARCH", { anchor: "middle", size: 21, ls: 4 }));
lbl.push(note(TX + TW / 2, TY + TH + 86, "all fixed sugar lands here", { anchor: "middle", size: 26 }));
// in from the leaf
main.push(arrow(TX + TW / 2, 112, TX + TW / 2, TY - 22, 13));
lbl.push(mono(TX + TW / 2 + 22, 150, "GPP · FROM THE LEAF", { size: 19, ls: 3 }));

// three ways out, in the order the step takes them
const OX = TX + TW + 12, EX = 1090;
// 1. breathing, every step
const Y1 = 330;
breath.items.push(arrow(OX, Y1, EX, Y1, 13));
breath.texts.push(mono(OX + 30, Y1 - 24, "BREATHING · DAY AND NIGHT", { size: 20, ls: 3 }));
breath.texts.push(note(OX + 30, Y1 + 42, "R = rm × living C × 2^((T - 20)/10)", { size: 27 }));
breath.texts.push(mono(EX + 18, Y1 + 7, "CO₂ TO THE AIR", { size: 20, ls: 3 }));
// 2. new leaves, up to the ceiling
const Y2 = 490;
leaves.items.push(arrow(OX, Y2, EX, Y2, 13));
leaves.texts.push(mono(OX + 30, Y2 - 24, "NEW LEAVES · 1.25 G PER G", { size: 20, ls: 3 }));
leaves.texts.push(note(OX + 30, Y2 + 42, "up to the leaf ceiling; 45 % back in autumn", { size: 27 }));
// 3. the surplus, above a winter store (the accent)
const Y3 = 650;
acc.push(arrow(OX, Y3, 1240, Y3, 15));
surp.texts.push(mono(OX + 30, Y3 - 24, "THE SURPLUS · WOOD AND ROOTS", { size: 20, ls: 3 }));
surp.texts.push(note(OX + 30, Y3 + 42, "after a winter store of 1.1 × ceiling × 1.25", { size: 27 }));

// the tree it builds: stem, branches, roots (a bare engraved tree; leaves are the other flow)
const GX = 1330, GY = 760, TOP = 600;
tree.items.push(line(1160, GY, 1510, GY));
tree.items.push(path_(`M${P(GX - 15, GY)}L${P(GX - 8, TOP)}`));
tree.items.push(path_(`M${P(GX + 15, GY)}L${P(GX + 8, TOP)}`));
function fork(x, y, ang, len, depth) {
  const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
  tree.items.push(line(x, y, x2, y2));
  if (depth > 0) for (const d of [-0.42, 0.38]) fork(x2, y2, ang + d, len * 0.68, depth - 1);
}
fork(GX, TOP, -Math.PI / 2 - 0.5, 76, 3);
fork(GX, TOP, -Math.PI / 2 + 0.46, 80, 3);
fork(GX, TOP + 6, -Math.PI / 2, 60, 2);
for (const [x1, y1, x2, y2] of [[GX, GY, 1240, 846], [GX, GY, 1424, 852], [GX, GY, GX - 4, 878], [1290, 798, 1200, 810], [1372, 804, 1466, 816]]) tree.items.push(line(x1, y1, x2, y2));
split.texts.push(mono(GX, 412, "BRANCHES 28 %", { anchor: "middle", size: 20, ls: 3 }));
split.texts.push(mono(GX + 30, 700, "STEM 42 %", { size: 20, ls: 3 }));
split.texts.push(mono(GX + 56, 906, "ROOTS 30 %", { size: 20, ls: 3 }));

writePlate("sugar", "Sugar to wood: breathing and new leaves first, the surplus becomes wood and roots", { con, main, det, acc, lbl });
appendKeyed("sugar", { breath, leaves, surp, tree, split });
