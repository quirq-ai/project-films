// merge: THE EXACT MERGE (F05). xo-space main with the PR's base (1fa7924), #305 landing at
// 08:37 (2fa1de4, three new tests) and the merge result 1d90251; PR #304 branching from the
// base. The pull_request run (4,380 passed, 07:06 to 07:19) is drawn with the plate; the
// scene reveals the keyed groups on the words: K-1 #305 on "moved", K-2 the merge queue and
// its run (4,383 passed, 09:00 to 09:13) on "merge", K-3 (accent) the three new tests on
// "three". Every name, time and count is from FACTS.md.
//
//   node assets/plates/src/merge.mjs

import { line, circle, ellipse, rect, path_, centreLine, arrow, curveArrow, register, mono, note, display, writePlate, W, H } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const MY = 600; // main
const C1 = 230, C2 = 780, C3 = 1260; // commits on main
const PX = 470, PYc = 330; // the PR's commit
const BX = 600; // the PR run's box

// ---------------------------------------------------------------- construction
con.push(centreLine(60, MY, 1560, MY));
con.push(centreLine(C1, 170, C1, 850));
con.push(centreLine(C2, 520, C2, 720));
con.push(centreLine(C3, 520, C3, 640));
con.push(centreLine(60, PYc, BX - 20, PYc));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- main, the base, the PR
main.push(line(80, MY, C1 - 15, MY));
main.push(line(C1 + 15, MY, C2 - 15, MY));
main.push(line(C2 + 15, MY, C3 - 15, MY));
main.push(arrow(C3 + 15, MY, 1540, MY, 14));
main.push(circle(C1, MY, 15));
main.push(path_(`M${C1},${MY - 15}C${C1},420 330,${PYc} ${PX - 15},${PYc}`));
main.push(circle(PX, PYc, 15));
main.push(line(PX + 15, PYc, BX - 4, PYc));
main.push(rect(BX, 190, 440, 190, 14));
det.push(line(BX + 25, 240, BX + 415, 240));
det.push(circle(PX, PYc, 6));
det.push(circle(C1, MY, 6));

lbl.push(mono(80, MY - 22, "MAIN", { size: 20, ls: 5 }));
lbl.push(mono(C1, MY + 52, "1fa7924", { anchor: "middle", size: 21, ls: 1 }));
lbl.push(note(C1, MY + 88, "the PR's base", { anchor: "middle", size: 25 }));
lbl.push(mono(PX, PYc - 76, "PR #304 · 41511eb", { anchor: "middle", size: 20, ls: 1 }));
lbl.push(note(PX, PYc - 38, "opened 07:06", { anchor: "middle", size: 25 }));
lbl.push(mono(BX + 25, 226, "PULL_REQUEST RUN", { size: 18, ls: 3 }));
lbl.push(display(BX + 25, 318, "4,380", { size: 80 }));
lbl.push(note(BX + 258, 290, "tests passed", { size: 26 }));
lbl.push(note(BX + 258, 324, "07:06 to 07:19", { size: 26 }));
lbl.push(mono(BX + 25, 368, "kind presubmit · base 1fa7924", { size: 16, ls: 1 }));

writePlate("merge", "The exact merge: main moved while PR #304 waited, and the merge queue tested the merge result", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
appendKeyed("merge", {
  // K-1: main moved (#305 lands with three new tests)
  1: {
    w: 2.6,
    items: [
      circle(C2, MY, 15),
      circle(C2, MY, 6),
      mono(C2, MY + 52, "2fa1de4", { anchor: "middle", size: 21, ls: 1 }),
      note(C2, MY + 88, "#305 lands, 08:37", { anchor: "middle", size: 25 }),
    ],
  },
  // K-2: the merge queue puts #304 on top of 2fa1de4 and tests that exact commit
  2: {
    w: 2.6,
    items: [
      path_(`M${PX + 8},${PYc + 13}C520,430 560,450 640,450L1150,450C1220,450 ${C3},500 ${C3},${MY - 15}`),
      circle(C3, MY, 15),
      circle(C3, MY, 6),
      line(C3, MY + 15, C3, 650),
      rect(1010, 650, 470, 190, 14),
      line(1035, 700, 1455, 700),
      mono(895, 430, "MERGE QUEUE", { anchor: "middle", size: 18, ls: 4 }),
      note(895, 490, "#304 on top of 2fa1de4", { anchor: "middle", size: 25 }),
      mono(C3 + 28, MY - 22, "1d90251", { size: 21, ls: 1 }),
      note(C3 + 28, MY - 56, "merged 09:13", { size: 25 }),
      mono(1035, 686, "MERGE_GROUP RUN", { size: 18, ls: 3 }),
      display(1035, 776, "4,383", { size: 80 }),
      note(1292, 748, "tests passed", { size: 26 }),
      note(1292, 782, "09:00 to 09:13", { size: 26 }),
      mono(1035, 826, "kind gate · commit 1d90251", { size: 16, ls: 1 }),
    ],
  },
  // K-3 (accent): the three tests #305 added reach only the queue run
  3: {
    w: 3.2,
    items: [
      curveArrow(C2 + 62, MY + 104, 930, 700, 1006, 736, 13),
      ellipse(1136, 748, 124, 46),
      note(C2 - 10, MY + 158, "3 new tests the PR run never saw", { anchor: "middle", size: 25 }),
    ],
  },
});
