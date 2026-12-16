// cabinet: A READY ANSWER FOR EVERY GAP. A cabinet of 480 small places, 24 across and 20 down. The
// layers draw it empty: the gaps. The drawers are keyed, row by row, and five of them stand open with
// a slip in each: in frame 13 Chrome fills the rows, and the five slips answer the five questions.
//
//   node assets/plates/src/cabinet.mjs       (content x 646 to 1554, y 126 to 848)

import { rect, path_, hatch, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { CAB, OUT, cell } from "./cabinet-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const { x: X, y: Y, cw, ch, cols, rows } = CAB, W = cols * cw, H = rows * ch;
const L = X - 16, R = X + W + 16, T = Y - 22, B = Y + H + 14;

// ---------------------------------------------------------------- the case
main.push(rect(L, T, R - L, B - T, 3), rect(X - 4, Y - 4, W + 8, H + 8, 2));
main.push(rect(L - 14, T - 18, R - L + 28, 18, 2), rect(L - 4, T - 28, R - L + 8, 10, 2));
main.push(rect(L - 12, B, R - L + 24, 14, 2), rect(L + 16, B + 14, 64, 14, 2), rect(R - 80, B + 14, 64, 14, 2));
det.push(hatch(L + 2, T + 2, R - L - 4, 12, 7, -45), hatch(L - 10, B + 2, R - L + 20, 10, 9, 45));
det.push(hatch(L + 2, Y - 2, 9, H + 4, 8, -45), hatch(R - 11, Y - 2, 9, H + 4, 8, -45));

// ---------------------------------------------------------------- the empty places
let down = "", across = "";
for (let c = 1; c < cols; c++) down += `M${P(X + c * cw, Y - 4)}V${(Y + H + 4).toFixed(1)}`;
for (let r = 1; r < rows; r++) across += `M${P(X - 4, Y + r * ch)}H${(X + W + 4).toFixed(1)}`;
det.push(path_(down), path_(across));
for (let r = 0; r < rows; r++) {
  let d = "";
  for (let c = 0; c < cols; c++) { const p = cell(c, r); d += `M${P(p.x + 4, p.y + ch - 5)}V${(p.y + 4).toFixed(1)}H${(p.x + cw - 5).toFixed(1)}`; }
  det.push(path_(d));
}
writePlate("cabinet", "A cabinet of 480 places", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the drawers, and the five that are open
const groups = {};
for (let r = 0; r < rows; r++) {
  let front = "", pull = "";
  for (let c = 0; c < cols; c++) {
    const p = cell(c, r);
    front += `M${P(p.x + 4, p.y + 4)}h${(cw - 8).toFixed(1)}v${(ch - 8).toFixed(1)}h${(8 - cw).toFixed(1)}z`;
    pull += `M${P(p.x + cw / 2 - 5, p.y + ch / 2)}h10`;
  }
  groups[`r${r}`] = { w: 1.8, items: [path_(front), path_(pull)] };
}
OUT.forEach(([c, r], i) => {
  const p = cell(c, r), fx = p.x - 7, fy = p.y + 2, fw = cw + 14, fh = ch + 7;
  groups[`o${i}`] = { w: 2.8, items: [rect(p.x + 6, p.y - 14, cw - 12, 24, 1), rect(fx, fy, fw, fh, 3), path_(`M${P(fx + fw / 2 - 9, fy + fh / 2)}h18`)] };
});
appendKeyed("cabinet", groups);
