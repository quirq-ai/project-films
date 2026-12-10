// read: READ, NEVER START. Where a console's text comes from (src/lib/catalog.ts:45-73).
// The programs on PATH split two ways: 32 familiar names are asked for their own help
// (git help -a, curl --help all, otherwise --help); any other program is only read through
// /usr/bin/man and is never started. The text then becomes a console: parsed, saved
// (catalog.ts:90-94), and reused while the program's fingerprint matches (catalog.ts:23-26,
// 105). The program names are the local run's (PATH /usr/bin:/bin).
// The skeleton engraves first; the routes are keyed groups (K-1 to K-5) the scene draws on
// the words that name them. K-5, never started, is the accent.
//
//   node assets/plates/src/read.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, writing, register, mono, writePlate, P, file, curveArrow, arrow } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
con.push(ticks(440, 104, 1545, 104, 50, 6, 5, 1));
con.push(centreLine(105, 545, 355, 545, [10, 8]));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the PATH column
main.push(rect(90, 150, 280, 670, 14));
main.push(line(90, 214, 370, 214));
lbl.push(mono(230, 194, "PATH", { anchor: "middle", size: 26, ls: 8, weight: 600 }));
lbl.push(mono(230, 250, "/usr/bin  /bin", { anchor: "middle", size: 18, ls: 1 }));
lbl.push(mono(230, 130, "950 PROGRAMS · LOCAL RUN", { anchor: "middle", size: 16, ls: 2 }));
const FAM = ["git", "curl", "jq", "python3"], OTH = ["aa", "actool", "afclip", "afconvert"];
FAM.forEach((n, i) => {
  const y = 312 + i * 58;
  det.push(rect(116, y - 21, 26, 26, 6));
  lbl.push(mono(158, y, n, { size: 23, ls: 0 }));
});
OTH.forEach((n, i) => {
  const y = 602 + i * 58;
  det.push(rect(116, y - 21, 26, 26, 6));
  lbl.push(mono(158, y, n, { size: 23, ls: 0 }));
});

// ---------------------------------------------------------------- the stations (engraved first)
// asked: a terminal
main.push(rect(600, 190, 330, 210, 12));
main.push(line(600, 230, 930, 230));
for (const dx of [0, 18, 36]) det.push(circle(624 + dx, 210, 4.5));
// read: an open manual
main.push(path_(`M${P(600, 612)}Q${P(682, 592)} ${P(765, 614)}L${P(765, 762)}Q${P(682, 740)} ${P(600, 762)}Z`));
main.push(path_(`M${P(765, 614)}Q${P(848, 592)} ${P(930, 612)}L${P(930, 762)}Q${P(848, 740)} ${P(765, 762)}`));
det.push(writing(622, 646, 122, 5, 20, 2));
det.push(writing(786, 646, 122, 5, 20, 4));
// the help text
main.push(file(1010, 385, 150, 200));
det.push(writing(1030, 432, 104, 7, 20, 5));
// the console: title bar, a sidebar, flags as switches
main.push(rect(1255, 345, 290, 280, 14));
main.push(line(1255, 385, 1545, 385));
main.push(line(1335, 385, 1335, 625));
for (let i = 0; i < 4; i++) det.push(line(1272, 420 + i * 34, 1318 - (i % 2) * 12, 420 + i * 34));
for (let i = 0; i < 4; i++) {
  const y = 425 + i * 50;
  det.push(line(1355, y, 1440 - (i % 3) * 14, y));
  det.push(rect(1478, y - 12, 46, 24, 12));
  det.push(circle(i % 2 ? 1512 : 1490, y, 7));
}

writePlate("read", "Read, never start: familiar tools are asked for their help, any other program is only read from its manual", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the routes (keyed)
const lab = (x, y, s, o = {}) => mono(x, y, s, { anchor: "middle", size: 19, ls: 3, ...o });
appendKeyed("read", {
  // familiar: the bracket, the route, the help commands
  1: {
    w: 2.4,
    items: [
      path_(`M${P(384, 290)}L${P(400, 290)}L${P(400, 494)}L${P(384, 494)}M${P(400, 392)}L${P(420, 392)}`),
      curveArrow(420, 392, 505, 300, 588, 300, 13),
      lab(765, 172, "32 FAMILIAR NAMES"),
      mono(626, 276, "$ git help -a", { size: 20, ls: 0 }),
      mono(626, 318, "$ jq --help", { size: 20, ls: 0 }),
      mono(626, 360, "$ curl --help all", { size: 20, ls: 0 }),
    ],
  },
  // their help becomes the console
  2: {
    w: 2.4,
    items: [
      curveArrow(936, 300, 984, 300, 1002, 412, 13),
      arrow(1168, 485, 1246, 485, 12),
      lab(765, 434, "ASKED FOR THEIR HELP"),
      lab(1085, 616, "HELP TEXT", { size: 17 }),
      lab(1400, 660, "CONSOLE", { size: 19 }),
      lab(1400, 694, "PARSED · SAVED · REUSED", { size: 16, ls: 1 }),
    ],
  },
  // any other program: the bracket and its route
  3: {
    w: 2.4,
    items: [
      path_(`M${P(384, 580)}L${P(400, 580)}L${P(400, 784)}L${P(384, 784)}M${P(400, 682)}L${P(420, 682)}`),
      curveArrow(420, 682, 505, 682, 588, 682, 13),
      lab(765, 574, "ANY OTHER PROGRAM"),
    ],
  },
  // read through man
  4: {
    w: 2.4,
    items: [
      curveArrow(936, 690, 984, 690, 1002, 560, 13),
      lab(765, 800, "READ WITH /usr/bin/man"),
    ],
  },
  // never started (the accent)
  5: {
    w: 3.2,
    items: [
      circle(505, 770, 27),
      path_(`M${P(497, 757)}L${P(518, 770)}L${P(497, 783)}Z`),
      path_(`M${P(480, 745)}L${P(530, 795)}M${P(530, 745)}L${P(480, 795)}`),
      mono(505, 832, "NEVER STARTED", { anchor: "middle", size: 20, ls: 3, weight: 600 }),
    ],
  },
});
