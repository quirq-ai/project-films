// score: HOW IT SCORES A POSITION. evaluate (engine.js:521-541): every piece counts its value
// (engine.js:451: pawn 100, knight 320, bishop 330, rook 500, queen 900) plus the number its
// square holds in that piece's table (engine.js:453-517), white minus black, from the side to
// move. Left: the values as bars over the app's own piece outlines (doodle.js:147-221). Right:
// the knight's table as written (engine.js:463-471), corners -50, centre +20.
// Keyed: K-p (the pawn's 100), K-q (the queen's 900), K-t (the table's numbers). Accent: the
// four centre squares.
//
//   node assets/plates/src/score.mjs

import { line, circle, path_, mono, note, display, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { pen, penRect, hatchPoly, piece } from "./pencil.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const K = { p: [], q: [], t: [] };

// ---------------------------------------------------------------- left: the values
const BASE = 600, PPX = 0.5; // half a pixel a point
const BARS = [["p", "PAWN", 100], ["n", "KNIGHT", 320], ["b", "BISHOP", 330], ["r", "ROOK", 500], ["q", "QUEEN", 900]];
const BX = [150, 285, 420, 555, 690], BW = 64;
con.push(line(90, BASE, 760, BASE));
for (let v = 100; v <= 900; v += 100) con.push(line(96, BASE - v * PPX, 104, BASE - v * PPX));
con.push(line(100, BASE, 100, BASE - 470));
BARS.forEach(([t, name, v], i) => {
  const x = BX[i] - BW / 2, h = v * PPX;
  const box = [[x, BASE - h], [x + BW, BASE - h], [x + BW, BASE], [x, BASE]];
  main.push(...penRect(x, BASE - h, BW, h, { seed: 40 + i, amp: 1.1, step: 18, w: 2.6 }));
  det.push(...hatchPoly(box, { spacing: 9, angle: -45, seed: 60 + i }));
  lbl.push(display(BX[i], BASE - h - 18, String(v), { anchor: "middle", size: 46 }));
  const pc = piece(t, BX[i] - 40, 614, 80, { seed: 70 + i, w: 2.6 });
  main.push(...pc.main);
  det.push(...pc.det, ...pc.dots.map(([cx, cy, r]) => circle(cx, cy, r)));
  lbl.push(mono(BX[i], 726, name, { anchor: "middle", size: 17, ls: 3 }));
});
// the two the narrator names: a double underline under each number, as the app underlines
// its own title (app.js:200-206)
const under = (i, v, seed) => {
  const y = BASE - v * PPX - 18 + 9, half = v >= 900 ? 56 : 48;
  return [
    ...pen([[BX[i] - half, y], [BX[i] + half, y - 2]], { seed, amp: 1.2, step: 30, second: false }),
    ...pen([[BX[i] - half + 8, y + 5], [BX[i] + half - 6, y + 4]], { seed: seed + 1, amp: 1.4, step: 34, second: false }),
  ];
};
K.p.push(...under(0, 100, 81));
K.q.push(...under(4, 900, 83));
lbl.push(mono(90, 790, "VALUE = [0, 100, 320, 330, 500, 900, 20000]", { size: 18, ls: 1 }));
lbl.push(mono(90, 818, "engine.js:451 · the last is the king", { size: 16, ls: 1 }));

// ---------------------------------------------------------------- right: the knight's table
const KN = [
  [-50, -40, -30, -30, -30, -30, -40, -50],
  [-40, -20, 0, 0, 0, 0, -20, -40],
  [-30, 0, 10, 15, 15, 10, 0, -30],
  [-30, 5, 15, 20, 20, 15, 5, -30],
  [-30, 0, 15, 20, 20, 15, 0, -30],
  [-30, 5, 10, 15, 15, 10, 5, -30],
  [-40, -20, 0, 5, 5, 0, -20, -40],
  [-50, -40, -30, -30, -30, -30, -40, -50],
];
const TX = 930, TY = 166, C = 62;
lbl.push(mono(TX, TY - 24, "THE KNIGHT'S TABLE, WHITE'S SIDE · engine.js:463", { size: 17, ls: 2 }));
for (let i = 0; i <= 8; i++) {
  main.push(...pen([[TX, TY + i * C], [TX + 8 * C, TY + i * C]], { seed: 200 + i, amp: 1.1, step: 40, second: i === 0 || i === 8, w: i === 0 || i === 8 ? 2.6 : 1.6 }));
  main.push(...pen([[TX + i * C, TY], [TX + i * C, TY + 8 * C]], { seed: 220 + i, amp: 1.1, step: 40, second: i === 0 || i === 8, w: i === 0 || i === 8 ? 2.6 : 1.6 }));
}
"abcdefgh".split("").forEach((f, j) => lbl.push(mono(TX + j * C + C / 2, TY + 8 * C + 26, f, { anchor: "middle", size: 15, ls: 0 })));
for (let r = 0; r < 8; r++) lbl.push(mono(TX - 14, TY + r * C + C / 2 + 5, String(8 - r), { anchor: "end", size: 15, ls: 0 }));
KN.forEach((row, r) => row.forEach((v, f) => {
  const x = TX + f * C, y = TY + r * C;
  K.t.push(mono(x + C / 2, y + C / 2 + 6, v > 0 ? `+${v}` : String(v), { anchor: "middle", size: 17, ls: 0, weight: v >= 15 || v <= -40 ? 600 : undefined }));
}));
// accent: the four centre squares (d5, e5, d4, e4: +20 each)
acc.push(...penRect(TX + 3 * C - 5, TY + 3 * C - 5, 2 * C + 10, 2 * C + 10, { seed: 500, amp: 1.2, step: 20, second: false }));
acc.push(...pen([[TX + 7 * C + 3, TY + 3], [TX + 8 * C - 3, TY + 3], [TX + 8 * C - 3, TY + C - 3], [TX + 7 * C + 3, TY + C - 3]], { close: true, seed: 501, amp: 1.0, step: 20, second: false }));
lbl.push(mono(TX + 8 * C + 22, TY + 4 * C - 6, "CENTRE", { size: 15, ls: 3 }));
lbl.push(mono(TX + 8 * C + 22, TY + 4 * C + 18, "+20", { size: 15, ls: 1 }));
lbl.push(mono(TX + 8 * C + 22, TY + C / 2 - 6, "CORNER", { size: 15, ls: 3 }));
lbl.push(mono(TX + 8 * C + 22, TY + C / 2 + 18, "-50", { size: 15, ls: 1 }));
det.push(path_(`M${TX + 8 * C + 16} ${TY + 4 * C}L${TX + 5 * C + 8} ${TY + 4 * C}`));

// ---------------------------------------------------------------- the sum
lbl.push(mono(TX, 770, "EVERY PIECE: VALUE + ITS SQUARE · WHITE MINUS BLACK", { size: 18, ls: 1 }));
lbl.push(note(TX, 812, "a knight on e4 counts 320 + 20 = 340; in a corner, 320 - 50 = 270", { size: 23 }));

writePlate("score", "How it scores a position: piece values plus a table for every piece", { con, main, det, acc, lbl });
appendKeyed("score", { p: { w: 2.2, items: K.p }, q: { w: 2.2, items: K.q }, t: { w: 1.6, items: K.t } });
