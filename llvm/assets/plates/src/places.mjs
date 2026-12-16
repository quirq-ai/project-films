// places: ALL THE PLACES A CHIP HAS. One chip opened up as a rack: 31 drawers for whole numbers and
// addresses, 32 wide ones for four numbers at once (AArch64RegisterInfo.td). None has a name, only a
// number. The scene fills fourteen of them.
//
//   node assets/plates/src/places.mjs

import { circle, hatch, line, rect, path_, mono, writePlate, P } from "./lib.mjs";
import { BLOCK, CELL, FR, cell } from "./places-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const { x: X, y: Y, w: W, h: H } = FR;

// the chip's body and its legs, left and right
main.push(rect(X, Y, W, H, 20));
det.push(rect(X + 9, Y + 9, W - 18, H - 18, 13));
for (let i = 0; i < 16; i++) {
  const y = Y + 36 + (i * (H - 72)) / 15;
  for (const [x, d] of [[X, -1], [X + W, 1]]) main.push(path_(`M${P(x, y - 7)}L${P(x + d * 10, y - 7)}L${P(x + d * 13, y - 10)}L${P(x + d * 22, y - 10)}L${P(x + d * 22, y + 10)}L${P(x + d * 13, y + 10)}L${P(x + d * 10, y + 7)}L${P(x, y + 7)}`));
}
// the two blocks of drawers
const names = [...Array.from({ length: 31 }, (_, i) => "x" + i), ...Array.from({ length: 32 }, (_, i) => "v" + i)];
for (const n of names) {
  const c = cell(n);
  main.push(rect(c.x, c.y, c.w, c.h, 4));
  det.push(line(c.x + 7, c.y + c.h - 6, c.x + c.w - 7, c.y + c.h - 6), line(c.x + 44, c.y + 9, c.x + 44, c.y + c.h - 13));
  lbl.push(mono(c.x + 23, c.y + 36, n, { anchor: "middle", size: 17, weight: 600 }));
}
// the missing 32nd: not a place, so it is left as plain body
const z = { x: BLOCK.x + 3 * CELL.px, y: CELL.y + 7 * CELL.py };
det.push(hatch(z.x + 2, z.y + 2, CELL.w - 4, CELL.h - 4, 10, 45));
for (const [k, t] of [["x", "31 FOR WHOLE NUMBERS AND ADDRESSES"], ["v", "32 FOR FOUR NUMBERS AT ONCE"]]) lbl.push(mono(BLOCK[k] + 1, Y + 39, t, { size: 18, ls: 1.2 }));

writePlate("places", "All the places a chip has", { con, main, det, acc, lbl });
