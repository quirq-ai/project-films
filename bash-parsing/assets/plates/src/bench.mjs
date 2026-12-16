// bench: THE READING BENCH. A ledge that holds one typed line as 47 pieces of type, and above it
// a rail with a mark for every piece, for the reading glass to ride on. The type and the glass
// are the scene's (src/scenes/_stage.mjs): they move, the bench does not. bench-49 is the same bench
// for the mended line, two pieces longer: one more place at each end.
//
//   node assets/plates/src/bench.mjs

import { line, circle, rect, path_, mono, writePlate } from "./lib.mjs";
import { mid, left, right, onScreen } from "./stage-geo.mjs";

function bench(id, title, grow, count) {
  const con = [], main = [], det = [], acc = [], lbl = [];
  const A = 136 - grow, B = 1784 + grow; // the rail's two ends
  const at = (n) => mid(n - 1) - grow; // the middle of the n-th piece

  // -------------------------------------------------------------- the rail
  main.push(rect(A, 224, B - A, 10, 2));
  for (const x of [A - 15, B + 1]) main.push(rect(x, 213, 14, 32, 3));
  det.push(line(A + 6, 229, B - 6, 229));
  // one mark a piece, a longer one every ten
  for (let n = 1; n <= count; n++) det.push(line(at(n), 236, at(n), n % 10 === 0 || n === count ? 247 : 241));
  for (const n of [10, 20, 30, 40, count]) lbl.push(mono(at(n), 263, String(n), { anchor: "middle", size: 16, ls: 0 }));

  // -------------------------------------------------------------- posts and feet
  for (const x of [A - 13, B + 3]) {
    main.push(path_(`M${x},245L${x},362M${x + 10},245L${x + 10},362`));
    for (let i = 0; i < 12; i++) det.push(path_(`M${x + 1.5},${258 + i * 9}L${x + 8.5},${252 + i * 9}`));
    main.push(path_(`M${x - 8},378L${x - 8},370Q${x - 8},362 ${x},362L${x + 10},362Q${x + 18},362 ${x + 18},370L${x + 18},378Z`));
    det.push(circle(x + 5, 370, 2.6));
  }

  // -------------------------------------------------------------- the ledge
  main.push(line(A, 352, B, 352), line(A, 361, B, 361));
  let d = "";
  for (let x = A + 8; x < B - 4; x += 12) d += `M${x},360L${x + 7},353`;
  det.push(path_(d));
  con.push(path_(`M${left(0) - grow},276L${left(0) - grow},268M${right(46) + grow},276L${right(46) + grow},268`));

  writePlate(id, title, { con, main, det, acc, lbl });
  onScreen(id);
}
bench("bench", "The reading bench: a typed line on a ledge, under a rail for the glass", 0, 47);
bench("bench-49", "The same bench, for a line two characters longer", 34, 49);
