// press: cp, THE PROGRAM THAT COPIES. A copying press with a rack on its front, one shelf for each
// name it is given. The third shelf (K-r3) is there only once the line asks for it. The bar with
// two balls that works the screw (K-bar) turns when cp starts.
//
//   node assets/plates/src/press.mjs

import { line, circle, rect, path_, hatch, mono, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { onScreen } from "./stage-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const X = 1500, A = 1216, B = 1784;
export const SHELF = (n) => 566 + (n - 1) * 72; // its top

con.push(path_(`M${X},432L${X},448`));
// ---------------------------------------------------------------- base
con.push(`<path class="F" d="M${A},826H${B}V852H${A}Z"/>`);
main.push(rect(A, 826, B - A, 26, 3));
main.push(path_(`M${A + 20},852L${A + 12},868L${A + 82},868L${A + 74},852M${B - 74},852L${B - 82},868L${B - 12},868L${B - 20},852`));
let d = "";
for (let x = A + 10; x < B - 8; x += 9) d += `M${x},850L${x + 9},832`;
det.push(path_(d));
// ---------------------------------------------------------------- columns
for (const x of [A + 14, B - 40]) {
  con.push(`<path class="F" d="M${x},540H${x + 26}V826H${x}Z"/>`);
  main.push(rect(x, 540, 26, 286, 1));
  det.push(line(x + 8, 552, x + 8, 814), line(x + 13, 552, x + 13, 814), line(x + 18, 552, x + 18, 814));
  main.push(line(x - 5, 546, x + 31, 546), line(x - 5, 820, x + 31, 820));
}
// ---------------------------------------------------------------- beam, with the name on its boss
con.push(`<path class="F" d="M${A},498H${B}V540H${A}Z"/>`);
main.push(rect(A, 498, B - A, 42, 6));
det.push(hatch(A + 14, 504, 180, 30, 9, -50), hatch(B - 194, 504, 180, 30, 9, -50));
con.push(`<path class="F" d="M${X - 72},486H${X + 72}V550H${X - 72}Z"/>`);
main.push(rect(X - 72, 486, 144, 64, 7));
det.push(rect(X - 65, 493, 130, 50, 4));
lbl.push(mono(X, 531, "cp", { anchor: "middle", size: 38, ls: 2, weight: 600 }));
// the screw
main.push(path_(`M${X - 11},486L${X - 11},464M${X + 11},486L${X + 11},464`));
for (let i = 0; i < 5; i++) det.push(path_(`M${X - 11},${484 - i * 5}L${X + 11},${481 - i * 5}`));
// ---------------------------------------------------------------- two shelves
const shelf = (n) => [rect(A + 56, SHELF(n), B - A - 112, 58, 3), line(A + 60, SHELF(n) + 52, B - 60, SHELF(n) + 52)];
for (const n of [1, 2]) { const [a, b] = shelf(n); main.push(a); det.push(b); lbl.push(mono(A + 78, SHELF(n) + 36, String(n), { anchor: "middle", size: 21, ls: 0 })); }

writePlate("press", "cp, the program that copies, with a shelf for each name it is given", { con, main, det, acc, lbl });
appendKeyed("press", {
  r3: { w: 2.8, items: [...shelf(3), mono(A + 78, SHELF(3) + 36, "3", { anchor: "middle", size: 21, ls: 0 })] },
  bar: { w: 2.8, items: [
    `<path class="F" d="M${X - 140},446H${X + 140}V454H${X - 140}Z"/>`, rect(X - 140, 446, 280, 8, 4),
    ...[-1, 1].flatMap((s) => [`<circle class="F" cx="${X + s * 150}" cy="450" r="14"/>`, circle(X + s * 150, 450, 14), path_(`M${X + s * 150 - 7},445a8,8 0 0 1 6,-4`)]),
    `<path class="F" d="M${X - 17},438H${X + 17}V464H${X - 17}Z"/>`, rect(X - 17, 438, 34, 26, 4),
  ] },
});
onScreen("press");
