// folder: THE FILM'S OWN FOLDER. The card folder that hangs under the five tabs (the tabs are
// src/scenes/_folder.mjs): its two sides, the papers between them, the wear on its edge. Frame 02
// lays the five files in it. In frame 18 it is closed: the answer is written on it, and the string
// goes round its two buttons (the keyed group "tie"). Mounted one to one at (160, 40).
//
//   node assets/plates/src/folder.mjs

import { circle, path_, writePlate, P, rand } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const X0 = -58, X1 = 1658, TOP = 284, BOT = 826;
const main = [], det = [], con = [];

// the front side, and the edge of the back side under it
main.push(path_(`M${P(X0, TOP)}V${BOT - 16}q0,16 16,16H${X1 - 16}q16,0 16,-16V${TOP}`));
main.push(path_(`M${P(X0 + 22, BOT)}v9q0,7 7,7H${X1 - 11}q7,0 7,-7V${BOT - 5}`));
// the papers between
det.push(path_(`M${P(X0 + 26, BOT + 5)}H${X1 - 18}`), path_(`M${P(X0 + 40, BOT + 10.5)}H${X1 - 22}`));
// the scored line along the foot and the side
det.push(path_(`M${P(X0 + 12, TOP + 4)}V${BOT - 12}H${X1 - 12}V${TOP + 4}`));
// shade in the two lower corners, as an engraver lays it: lines that shorten away from the corner
for (let i = 0; i < 17; i++) {
  const a = 5 + i * 8.2, l = (17 - i) * 1.55 + 4 * rand(i, 2);
  const r = Math.min(l, (a - 1) / 0.42); // at the right the lines end at the scored line
  det.push(path_(`M${P(X1 - 12 - a, BOT - 12)}l${P(0.42 * r, -0.9 * r)}`));
  det.push(path_(`M${P(X0 + 12 + a, BOT - 12)}l${P(0.42 * l, -0.9 * l)}`));
}
// a little wear along the foot
for (let i = 0; i < 30; i++) { const x = X0 + 60 + i * 54 + 24 * rand(i, 5), w = 6 + 20 * rand(i, 6); det.push(path_(`M${P(x, BOT - 5 + 3 * rand(i, 7))}h${w.toFixed(1)}`)); }
// and its shadow on the table
let sh = "";
for (let i = 0; i < 88; i++) { const x = X0 + 40 + i * 19.2; sh += `M${P(x, BOT + 22)}l${P(9 + 5 * rand(i, 8), -4)}`; }
det.push(path_(sh));

writePlate("folder", "The film's own folder", { con, main, det, acc: [], lbl: [] });

// two buttons and the string that closes it
const A = [1556, 404], B = [1556, 548], r = 25;
const button = ([x, y]) => [circle(x, y, r), `<circle stroke-width="1.4" cx="${x}" cy="${y}" r="${r - 5}"/>`, `<circle stroke-width="1.4" cx="${x}" cy="${y}" r="5"/>`, `<path stroke-width="1.2" d="${Array.from({ length: 9 }, (_, i) => { const a = (-10 + i * 13) * Math.PI / 180; return `M${P(x + (r - 4) * Math.cos(a), y + (r - 4) * Math.sin(a))}L${P(x + (r - 0.6) * Math.cos(a), y + (r - 0.6) * Math.sin(a))}`; }).join("")}"/>`];
const s = r + 3.5;
appendKeyed("folder", {
  buttons: { w: 2.5, items: [...button(A), ...button(B)] },
  tie: { w: 3, items: [path_(`M${P(A[0] - s, A[1])}A${s} ${s} 0 0 1 ${P(A[0] + s, A[1])}C${P(A[0] + s, A[1] + 54)} ${P(B[0] - s, B[1] - 54)} ${P(B[0] - s, B[1])}A${s} ${s} 0 0 0 ${P(B[0] + s, B[1])}C${P(B[0] + s, B[1] - 54)} ${P(A[0] - s, A[1] + 54)} ${P(A[0] - s, A[1])}`), path_(`M${P(B[0] + s - 4, B[1] + 14)}q${P(16, 22)} ${P(2, 46)}q${P(-8, 14)} ${P(4, 26)}`)] },
});
