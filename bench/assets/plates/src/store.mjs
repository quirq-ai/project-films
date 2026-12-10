// store: EVERY RUN KEPT. Frame 15 (night). The repo's runs/ folder, its 11 runs listed by
// timestamp (ls runs/, 10 Dec 2026): the ten on the README board of 8 Dec 2026 and the
// eleventh, inkling-2-mini__20261209-212414, opened to its five files. Adding a run is
// copying those files in and running `npm run build`, which validates every meta.json; the
// board, the ranks and the charts update by themselves (README:94-101). Runs are never
// overwritten (src/app.js:727).
//
// Scene-owned group: X-new (the eleventh run and its files, on "newest").
//
//   node assets/plates/src/store.mjs

import { W, H, line, rect, path_, P, arrow, ticks, mono, note, display, folder, file, register } from "./lib.mjs";
import { writePlateX } from "./more.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const fresh = [];

for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(40, 784, 1570, 784));
con.push(ticks(40, 784, 1570, 784, 96, 5, 8, -1));

// ---------------------------------------------------------------- runs/
main.push(folder(60, 146, 42, 32));
lbl.push(mono(116, 172, "runs/", { size: 26, ls: 0.5, weight: 600 }));
lbl.push(mono(212, 170, "NEVER OVERWRITTEN", { size: 14, ls: 3 }));
const RUNS = [
  "qwen4-35b-a3b__20261207-212702",
  "gpt-oss-120b__20261207-230642",
  "gpt-oss-120b__20261208-004701",
  "qwen4-35b-a3b__20261208-013034",
  "qwen3.5-9b__20261208-035329",
  "gpt-oss-20b__20261208-050209",
  "gemma-4-26b-a4b__20261208-054736",
  "qwen3.6-35b-a3b-fp8__20261208-070540",
  "phonellm-mini-alpha-2__20261208-081304",
  "qwen3.5-4b__20261208-090214",
];
const ROW = (i) => 220 + i * 40;
det.push(path_(`M${P(81, 182)}L${P(81, ROW(9))}`));
RUNS.forEach((r, i) => {
  const y = ROW(i);
  det.push(path_(`M${P(81, y)}L${P(100, y)}`));
  main.push(folder(104, y - 12, 26, 20));
  lbl.push(mono(142, y + 6, r, { size: 18, ls: 0 }));
});
// the ten on the board of 8 Dec 2026
main.push(path_(`M${P(584, ROW(0) - 12)}L${P(596, ROW(0) - 12)}L${P(596, ROW(9) + 10)}L${P(584, ROW(9) + 10)}M${P(596, (ROW(0) + ROW(9)) / 2)}L${P(610, (ROW(0) + ROW(9)) / 2)}`));
lbl.push(mono(624, (ROW(0) + ROW(9)) / 2 - 6, "TEN RUNS ON THE BOARD", { size: 15, ls: 1.5 }));
lbl.push(mono(624, (ROW(0) + ROW(9)) / 2 + 20, "OF 8 DEC 2026", { size: 15, ls: 1.5 }));

// ---------------------------------------------------------------- the eleventh, opened
const Y11 = ROW(10);
fresh.push(path_(`M${P(81, ROW(9))}L${P(81, Y11)}L${P(100, Y11)}`));
fresh.push(folder(104, Y11 - 12, 26, 20));
fresh.push(mono(142, Y11 + 6, "inkling-2-mini__20261209-212414", { size: 18, ls: 0, weight: 600 }));
fresh.push(rect(96, Y11 - 22, 490, 42, 8));
fresh.push(mono(624, Y11 - 2, "9 DEC 2026, 21:24 UTC:", { size: 15, ls: 2.5 }));
fresh.push(mono(624, Y11 + 22, "THE ELEVENTH", { size: 15, ls: 2.5, weight: 600 }));
fresh.push(path_(`M${P(117, Y11 + 20)}L${P(117, Y11 + 52)}`));
["meta.json", "users.csv", "context.csv", "longdocs.csv", "timeline.csv"].forEach((f, i) => {
  const x = 104 + i * 118;
  fresh.push(file(x + 30, Y11 + 52, 34, 44));
  fresh.push(mono(x + 47, Y11 + 120, f, { anchor: "middle", size: 13, ls: 0.5 }));
});

// ---------------------------------------------------------------- build, then the board
const BX = { x: 920, y: 300, w: 290, h: 176 };
main.push(arrow(862, BX.y + 86, BX.x - 8, BX.y + 86, 10));
main.push(rect(BX.x, BX.y, BX.w, BX.h, 12));
lbl.push(mono(BX.x + 22, BX.y + 46, "$ npm run build", { size: 21, ls: 0, weight: 600 }));
main.push(line(BX.x, BX.y + 68, BX.x + BX.w, BX.y + 68));
lbl.push(mono(BX.x + 22, BX.y + 102, "VALIDATES EVERY", { size: 14, ls: 2 }));
lbl.push(mono(BX.x + 22, BX.y + 126, "meta.json, AND FAILS", { size: 14, ls: 1 }));
lbl.push(mono(BX.x + 22, BX.y + 150, "ON A MISSING FIELD", { size: 14, ls: 2 }));
const BD = { x: 1276, y: 300, w: 290, h: 176 };
main.push(arrow(BX.x + BX.w + 8, BX.y + 86, BD.x - 8, BX.y + 86, 10));
main.push(rect(BD.x, BD.y, BD.w, BD.h, 12));
lbl.push(display(BD.x + 22, BD.y + 62, "The board", { size: 46 }));
lbl.push(note(BD.x + 22, BD.y + 106, "the ranks and the charts", { size: 21 }));
lbl.push(note(BD.x + 22, BD.y + 134, "update by themselves", { size: 21 }));
lbl.push(mono(BD.x + 22, BD.y + 160, "NO PAGE CODE CHANGES", { size: 12, ls: 2 }));
det.push(path_(`M${P(BD.x + 22, BD.y + 76)}L${P(BD.x + BD.w - 22, BD.y + 76)}`));
// to add a run (README:94-99)
lbl.push(mono(BX.x, 560, "TO ADD A RUN", { size: 14, ls: 3, weight: 600 }));
con.push(line(BX.x, 574, BD.x + BD.w, 574));
[["1", "copy its four summary CSVs into a new folder"], ["2", "add its meta.json: run_id is the folder name"], ["3", "npm run build"]].forEach(([n, t], i) => {
  lbl.push(mono(BX.x, 612 + i * 40, n, { size: 18, ls: 0, weight: 600 }));
  lbl.push(mono(BX.x + 34, 612 + i * 40, t, { size: 17, ls: 0 }));
});

writePlateX("store", "Every run kept", { con, main, det, acc, lbl }, [
  { name: "new", w: 2.2, items: fresh },
]);
