// core-arm, core-x86: TWO CHIPS THAT KNOW DIFFERENT INSTRUCTIONS. The chip of frames 01 and 02 seen
// closer, its window large enough to read four instructions in, and beside it a different one: more
// and finer legs, a cut corner, its own name. The scene writes the instructions into the windows.
//
//   node assets/plates/src/core.mjs

import { circle, hatch, line, rect, path_, centreLine, mono, writePlate, P } from "./lib.mjs";
import { CORE } from "./core-geo.mjs";

const { x: X, y: Y, s: S, c: C, win: W } = CORE, D = 20, w0 = (S - W) / 2;
const draw = (id, title, { n, leg, cut, name }) => {
  const con = [], main = [], det = [], acc = [], lbl = [];
  con.push(centreLine(X - 74, C, X - 34, C), centreLine(X + S + D + 34, C, X + S + D + 66, C));
  // the package and its thickness
  main.push(cut ? path_(`M${P(X + cut, Y)}L${P(X + S - 14, Y)}Q${P(X + S, Y)} ${P(X + S, Y + 14)}L${P(X + S, Y + S - 14)}Q${P(X + S, Y + S)} ${P(X + S - 14, Y + S)}L${P(X + 14, Y + S)}Q${P(X, Y + S)} ${P(X, Y + S - 14)}L${P(X, Y + cut)}Z`) : rect(X, Y, S, S, 20));
  main.push(path_(`M${P(X + S, Y + 20)}L${P(X + S + D, Y + 34)}L${P(X + S + D, Y + S + D - 12)}Q${P(X + S + D, Y + S + D)} ${P(X + S + D - 12, Y + S + D)}L${P(X + 34, Y + S + D)}L${P(X + 20, Y + S)}`));
  det.push(hatch(X + S + 2, Y + 40, D - 4, S - 38, 7, 60), hatch(X + 40, Y + S + 2, S - 38, D - 4, 7, 30), path_(`M${P(X + S - 4, Y + S - 4)}L${P(X + S + D - 4, Y + S + D - 4)}`));
  det.push(cut ? path_(`M${P(X + cut + 6, Y + 11)}L${P(X + S - 20, Y + 11)}Q${P(X + S - 11, Y + 11)} ${P(X + S - 11, Y + 20)}L${P(X + S - 11, Y + S - 20)}Q${P(X + S - 11, Y + S - 11)} ${P(X + S - 20, Y + S - 11)}L${P(X + 20, Y + S - 11)}Q${P(X + 11, Y + S - 11)} ${P(X + 11, Y + S - 20)}L${P(X + 11, Y + cut + 6)}Z`) : rect(X + 11, Y + 11, S - 22, S - 22, 13));
  if (!cut) main.push(circle(X + 33, Y + 33, 9));
  // the legs
  const [a, b, l0, l1, l2] = leg, at = (i) => 34 + (i * (S - 68)) / (n - 1);
  const down = (x, y, d) => path_(`M${P(x - a, y)}L${P(x - a, y + d * l0)}L${P(x - b, y + d * l1)}L${P(x - b, y + d * l2)}L${P(x + b, y + d * l2)}L${P(x + b, y + d * l1)}L${P(x + a, y + d * l0)}L${P(x + a, y)}`);
  const side = (x, y, d) => path_(`M${P(x, y - a)}L${P(x + d * l0, y - a)}L${P(x + d * l1, y - b)}L${P(x + d * l2, y - b)}L${P(x + d * l2, y + b)}L${P(x + d * l1, y + b)}L${P(x + d * l0, y + a)}L${P(x, y + a)}`);
  for (let i = 0; i < n; i++) {
    const t = at(i), q = w0 + 8 + (i * (W - 16)) / (n - 1);
    if (!cut || t > cut + 12) { main.push(down(X + t, Y, -1), side(X, Y + t, -1)); det.push(path_(`M${P(X + q, Y + w0 - 24)}L${P(X + t, Y + 17)}M${P(X + w0 - 24, Y + q)}L${P(X + 17, Y + t)}`)); }
    main.push(down(X + t + 8, Y + S + D, 1), side(X + S + D, Y + t + 8, 1));
    det.push(path_(`M${P(X + S - w0 + 24, Y + q)}L${P(X + S - 17, Y + t)}`));
    if (t < S - 170) det.push(path_(`M${P(X + q, Y + S - w0 + 24)}L${P(X + t, Y + S - 17)}`));
    for (const [px, py] of [[X + q, Y + w0 - 12], [X + q, Y + S - w0 + 12], [X + w0 - 12, Y + q], [X + S - w0 + 12, Y + q]]) det.push(rect(px - 3.5, py - 3.5, 7, 7));
  }
  // the window, and the name on the package
  main.push(rect(X + w0 - 22, Y + w0 - 22, W + 44, W + 44, 6), rect(X + w0, Y + w0, W, W, 3));
  lbl.push(mono(X + S - 24, Y + S - 17, name, { anchor: "end", size: 22, ls: 4, weight: 600 }));
  writePlate(id, title, { con, main, det, acc, lbl });
};
draw("core-arm", "This chip, its window open", { n: 13, leg: [7, 10, 14, 18, 28], cut: 0, name: "ARM64" });
draw("core-x86", "Another chip, with instructions of its own", { n: 21, leg: [4, 4, 10, 12, 24], cut: 46, name: "X86-64" });
