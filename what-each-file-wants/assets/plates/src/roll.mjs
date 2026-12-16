// roll: ONE LONG ROLL OF PAPER. A log zipped in one piece, as a scroll standing on its end: to
// reach a line in the middle you must unroll all that is wound outside it. The plate is the roll
// alone. The paper that runs from it, with the log's own lines, is the scene's (frame 14), because
// its length is data. Mounted one to one at (160, 40); the roll stands at x = 800, and the scene
// slides it along the paper.
//
//   node assets/plates/src/roll.mjs

import { path_, writePlate, P, rand } from "./lib.mjs";

const con = [], main = [], det = [];
const C = [800, 314], RX = 64, RY = 18, H = 140;
const on = (a, r = 1) => [C[0] + RX * r * Math.cos(a), C[1] + RY * r * Math.sin(a)];

con.push(path_(`M${P(C[0] - 9, C[1])}L${P(C[0] + 9, C[1])}M${P(C[0], C[1] - 4)}L${P(C[0], C[1] + 4)}`)); // its axis

// the outside: the top edge, the two sides, the foot
const arc = (a, b, r = 1, dy = 0, n = 60) => Array.from({ length: n + 1 }, (_, i) => on(a + ((b - a) * i) / n, r)).map(([x, y], i) => `${i ? "L" : "M"}${P(x, y + dy)}`).join("");
main.push(path_(arc(Math.PI / 2, Math.PI / 2 + 2 * Math.PI)));
main.push(path_(`M${P(C[0] + RX, C[1])}L${P(C[0] + RX, C[1] + H)}`), path_(arc(0, Math.PI, 1, H)), path_(`M${P(C[0] - RX, C[1])}L${P(C[0] - RX, C[1] + H)}`));

// the windings, from the outer edge to the core, not quite even
let d = "";
for (let i = 1; i <= 470; i++) { const t = i / 470, a = Math.PI / 2 + t * 2 * Math.PI * 8.5, r = 1 - 0.8 * t + 0.012 * Math.sin(a * 3.1) * (1 - t); d += `${d ? "L" : "M"}${P(...on(a, r))}`; }
det.push(`<path stroke-width="1.5" d="${d}"/>`);

// the engraver's shade on its right side: upright lines, closer and longer toward the edge
for (let i = 0; i < 19; i++) {
  const a = (Math.PI / 2) * (1 - Math.pow((i + 1) / 20, 0.8)), [x, y] = on(a), top = 6 + 46 * Math.pow(1 - i / 19, 1.7) * (0.7 + 0.5 * rand(i, 4)), foot = 3 + 10 * rand(i, 7) * (1 - i / 19);
  det.push(path_(`M${P(x, y + top)}L${P(x, y + H - foot)}`));
}
for (let i = 0; i < 9; i++) { const [x, y] = on(Math.PI - 0.09 - i * 0.085); det.push(path_(`M${P(x, y + 5 + 3 * i)}L${P(x, y + H - 4 - 9 * i)}`)); }
// its shadow on the table
for (let i = 0; i < 7; i++) det.push(path_(`M${P(C[0] + 10 + i * 9, C[1] + H + RY + 4 + i * 0.4)}L${P(C[0] + 58 + i * 11, C[1] + H + RY - 10 + i * 1.2)}`));

writePlate("roll", "One long roll of paper: the log, zipped in one piece", { con, main, det, acc: [], lbl: [] });
