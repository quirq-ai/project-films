// cabinet: THE STORE. .git/objects as a card cabinet: 16 x 16 drawers, one for each first pair
// of digits of a name (row = first digit, column = second). The drawers the lab really used
// (lab/out.txt, step 9) are keyed groups, K-d-<pair>, in the order a scene wants them.
//
//   node assets/plates/src/cabinet.mjs

import { line, circle, rect, path_, hatch, ticks, mono, writePlate, P, dimLine } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { X0, Y0, DW, DH, drawer, USED } from "./cabinet-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const HEX = "0123456789abcdef";
const W = 16 * DW, H = 16 * DH, X1 = X0 + W, Y1 = Y0 + H, D = 58; // D: the depth of the side

// ---------------------------------------------------------------- construction
con.push(dimLine(X0, Y0 - 96, X1, Y0 - 96), dimLine(X0 - 78, Y0, X0 - 78, Y1));
con.push(ticks(X0, Y0 - 96, X1, Y0 - 96, 64, 4, 4, -1));

// ---------------------------------------------------------------- the carcass
main.push(rect(X0 - 14, Y0 - 14, W + 28, H + 28, 3));
main.push(path_(`M${P(X0 - 14, Y0 - 14)}L${P(X0 - 14 + D, Y0 - 14 - D * 0.55)}L${P(X1 + 14 + D, Y0 - 14 - D * 0.55)}L${P(X1 + 14, Y0 - 14)}`));
main.push(path_(`M${P(X1 + 14 + D, Y0 - 14 - D * 0.55)}L${P(X1 + 14 + D, Y1 + 14 - D * 0.55)}L${P(X1 + 14, Y1 + 14)}`));
main.push(path_(`M${P(X0 - 2, Y1 + 14)}L${P(X0 - 2, Y1 + 44)}L${P(X0 + 46, Y1 + 44)}L${P(X0 + 46, Y1 + 14)}`));
main.push(path_(`M${P(X1 - 46, Y1 + 14)}L${P(X1 - 46, Y1 + 44)}L${P(X1 + 2, Y1 + 44)}L${P(X1 + 2, Y1 + 14)}`));
// the side in shade: sloping strokes, denser to the back
for (let i = 1; i < 34; i++) {
  const y = Y0 - 14 + ((H + 28) * i) / 34;
  det.push(path_(`M${P(X1 + 14 + 5, y - 2)}L${P(X1 + 14 + D - 4, y - 2 - (D - 9) * 0.55)}`));
}
det.push(hatch(X0 + 30, Y0 - 14 - D * 0.5, W - 10, D * 0.42, 15, -28));

// ---------------------------------------------------------------- drawers
for (let i = 0; i <= 16; i++) {
  main.push(line(X0 + i * DW, Y0, X0 + i * DW, Y1));
  main.push(line(X0, Y0 + i * DH, X1, Y0 + i * DH));
}
// each row's label holders and knobs, one path a row so the row fills together
for (let r = 0; r < 16; r++) {
  let hold = "", knob = "", shade = "";
  for (let c = 0; c < 16; c++) {
    const x = X0 + c * DW, y = Y0 + r * DH;
    hold += `M${P(x + 17, y + 8)}L${P(x + DW - 17, y + 8)}L${P(x + DW - 17, y + 19)}L${P(x + 17, y + 19)}Z`;
    knob += `M${P(x + DW / 2 - 4, y + 30)}a4,4 0 1 0 8,0a4,4 0 1 0 -8,0`;
    shade += `M${P(x + 5, y + DH - 4)}L${P(x + DW - 4, y + DH - 4)}L${P(x + DW - 4, y + 5)}`;
  }
  det.push(path_(hold), path_(knob), path_(shade));
}

// ---------------------------------------------------------------- the axes
for (let i = 0; i < 16; i++) {
  lbl.push(mono(X0 + i * DW + DW / 2, Y0 - 62, HEX[i], { anchor: "middle", size: 21, ls: 0 }));
  lbl.push(mono(X0 - 48, Y0 + i * DH + DH / 2 + 7, HEX[i], { anchor: "middle", size: 21, ls: 0 }));
}

writePlate("cabinet", "The store: 256 drawers, one for each first pair of digits", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the drawers in use
const groups = {};
for (const h of USED) {
  const [x, y] = drawer(h);
  groups["d-" + h] = { w: 3.2, items: [rect(x + 2.5, y + 2.5, DW - 5, DH - 5, 2), mono(x + DW / 2, y + DH / 2 + 8, h, { anchor: "middle", size: 24, ls: 1, weight: 600 })] };
}
appendKeyed("cabinet", groups);
