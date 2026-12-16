// cutter: A BARE VALUE IS CUT AT ITS SPACE. A table, an arch and a blade between its posts. The
// blade (K-blade) is keyed: the scene drops it, always at CUT, the space in "my notes.txt". The
// rail that stops it when the value has its quote marks is K-guard.
//
//   node assets/plates/src/cutter.mjs

import { line, circle, rect, path_, hatch, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { CUT, TIP, TABLE, SLIP, QUOTE, onScreen } from "./stage-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const X = CUT, A = 560, B = 1168; // the table's two ends

// ---------------------------------------------------------------- construction: the line of the cut
con.push(path_(`M${X},606L${X},${TABLE}`));

// ---------------------------------------------------------------- the arch, behind the slip
for (const s of [-1, 1]) {
  const x0 = X + s * 76 - 9;
  con.push(`<path class="F" d="M${x0},484H${x0 + 18}V${TABLE}H${x0}Z"/>`);
  main.push(rect(x0, 484, 18, TABLE - 484, 1));
  for (let i = 0; i < 24; i++) det.push(line(s < 0 ? x0 + 18 : x0, 500 + i * 11, s < 0 ? x0 + (i % 4 ? 12 : 7) : x0 + (i % 4 ? 6 : 11), 500 + i * 11));
}
con.push(`<path class="F" d="M${X - 104},456H${X + 104}V486H${X - 104}Z"/>`);
main.push(rect(X - 104, 456, 208, 30, 4));
main.push(path_(`M${X - 30},456Q${X - 28},444 ${X},444Q${X + 28},444 ${X + 30},456`));
det.push(circle(X - 76, 471, 5), circle(X + 76, 471, 5), hatch(X - 60, 461, 120, 20, 8, -50));

// ---------------------------------------------------------------- the table
con.push(`<path class="F" d="M${A},${TABLE}H${B}V${TABLE + 20}H${A}Z"/>`);
main.push(rect(A, TABLE, B - A, 20, 2));
let d = "";
for (let x = A + 10; x < B - 8; x += 9) d += `M${x},${TABLE + 18}L${x + 8},${TABLE + 4}`;
det.push(path_(d));
main.push(path_(`M${X - 9},${TABLE}L${X - 9},${TABLE + 8}L${X + 9},${TABLE + 8}L${X + 9},${TABLE}`));
for (const x of [A + 36, B - 60]) {
  main.push(path_(`M${x},${TABLE + 20}L${x + 4},866M${x + 24},${TABLE + 20}L${x + 20},866`));
  main.push(path_(`M${x - 12},876L${x - 12},870Q${x - 12},866 ${x - 6},866L${x + 30},866Q${x + 36},866 ${x + 36},870L${x + 36},876Z`));
}
main.push(line(A + 59, 836, B - 57, 836), line(A + 59, 844, B - 57, 844));

writePlate("cutter", "A bare value is cut at its space", { con, main, det, acc, lbl });
const g0 = QUOTE.l + 16, g1 = QUOTE.r + 16, gy = SLIP.top - 18; // from one quote mark to the other
appendKeyed("cutter", {
  // the bar over the value; then the same bar, longer, for the whole word
  guard: { w: 5, items: [path_(`M${g0},${gy}L${g1},${gy}L${g1},${SLIP.top - 3}`)] },
  "guard-post": { w: 5, items: [path_(`M${g0},${gy}L${g0},${SLIP.top - 3}`)] },
  "guard-ext": { w: 5, items: [path_(`M${g0},${gy}L${g0 - QUOTE.ext},${gy}L${g0 - QUOTE.ext},${SLIP.top - 3}`)] },
  blade: { w: 2.6, items: [
    `<path class="F" d="M${X - 60},506H${X + 60}V540H${X - 60}Z"/>`, rect(X - 60, 506, 120, 34, 3), circle(X - 44, 523, 4), circle(X + 44, 523, 4),
    line(X - 24, 514, X + 24, 514), line(X - 24, 532, X + 24, 532),
    `<path class="F" d="M${X - 10},540V${TIP - 16}L${X},${TIP}L${X + 10},${TIP - 16}V540Z"/>`,
    path_(`M${X - 10},540L${X - 10},${TIP - 16}L${X},${TIP}L${X + 10},${TIP - 16}L${X + 10},540`), line(X, 544, X, TIP - 4),
    path_(`M${X + 2},552L${X + 9},546M${X + 2},562L${X + 9},556M${X + 2},572L${X + 9},566M${X + 2},582L${X + 9},576`),
  ] },
});
onScreen("cutter");
