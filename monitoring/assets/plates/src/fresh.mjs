// fresh: WRITERS ON TIME. Health judges each of the nine scheduled writers
// (config/freshness.ts:22-103, their intervals and windows) on its newest completed run,
// cancelled and skipped set aside (lib/model/freshness.ts:8-39): unreadable runs are unknown
// with the reason; no run inside the window is stale; success inside it is green; any other
// conclusion inside it is red, "the data may still be current".
// Keyed groups: K-run (the newest finished run), K-green, K-red, K-stale (the accent).
//
//   node assets/plates/src/fresh.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, arrow, register, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[W - 40, H - 40], [40, H - 40]]) con.push(register(x, y, 14));
con.push(centreLine(800, 100, 800, 850));


// ---------------------------------------------------------------- the nine writers
const ROWS = [
  ["gardener/tree-status", "every 5 min", "20 min"],
  ["release/lkgr", "every 10 min", "30 min"],
  ["perf/perf", ":17 and :47", "90 min"],
  ["test-pipelines/scorecard", "every 6 h", "13 h"],
  ["release/canary", "daily", "26 h"],
  ["release/canary-watchdog", "09:43, 13:43 UTC", "26 h"],
  ["rollers/roll-toolchains", "weekly", "8 days"],
  ["qq/e2e-sync", "daily, 06:17 UTC", "26 h"],
  ["installer/live-manifest", "every 6 h", "13 h"],
];
lbl.push(mono(40, 128, "THE NINE WRITERS", { size: 17, ls: 3 }));
lbl.push(mono(470, 128, "RUNS", { size: 15, ls: 3 }));
lbl.push(mono(760, 128, "WINDOW", { anchor: "end", size: 15, ls: 3 }));
main.push(line(40, 146, 760, 146));
ROWS.forEach(([name, every, win], j) => {
  const y = 196 + j * 66;
  if (j > 0) det.push(line(40, y - 40, 760, y - 40));
  lbl.push(mono(40, y, name, { size: 18, ls: 0.2 }));
  lbl.push(note(470, y, every, { size: 20 }));
  lbl.push(mono(760, y, win, { anchor: "end", size: 19, ls: 0.2 }));
});
main.push(line(40, 776, 760, 776));
lbl.push(note(40, 818, "a window is about two intervals, plus slack", { size: 20 }));

// ---------------------------------------------------------------- the rule (outlines)
// run box, two questions, three outcomes; unknown when the runs cannot be read
main.push(rect(880, 130, 540, 92, 14));
main.push(path_(`M${P(1150, 300)}L${P(1300, 360)}L${P(1150, 420)}L${P(1000, 360)}Z`));
main.push(path_(`M${P(1150, 500)}L${P(1300, 560)}L${P(1150, 620)}L${P(1000, 560)}Z`));
det.push(arrow(1150, 222, 1150, 296, 9));
det.push(arrow(1150, 420, 1150, 496, 9));
lbl.push(mono(1150, 366, "IN ITS WINDOW?", { anchor: "middle", size: 16, ls: 2 }));
lbl.push(mono(1150, 566, "SUCCESS?", { anchor: "middle", size: 16, ls: 2 }));
lbl.push(mono(1170, 466, "yes", { size: 16, ls: 1 }));
// unknown: below, plain
det.push(line(880, 770, 1560, 770));
lbl.push(mono(880, 808, "RUNS UNREADABLE", { size: 16, ls: 2 }));
lbl.push(note(1090, 808, "unknown, with the reason", { size: 21 }));

writePlate("fresh", "Writers on time: nine scheduled writers, each judged on its newest finished run", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed outcomes
appendKeyed("fresh", {
  run: {
    w: 2.6,
    items: [
      rect(888, 138, 524, 76, 10),
      mono(1150, 172, "THE NEWEST FINISHED RUN", { anchor: "middle", size: 18, ls: 2 }),
      mono(1150, 200, "cancelled and skipped set aside", { anchor: "middle", size: 15, ls: 0.3 }),
    ],
  },
  green: {
    w: 2.6,
    items: [arrow(1150, 620, 1150, 676, 9), rect(1040, 680, 220, 62, 31), mono(1150, 719, "green", { anchor: "middle", size: 22, ls: 1 }), mono(1170, 656, "yes", { size: 16, ls: 1 })],
  },
  red: {
    w: 2.6,
    items: [arrow(1300, 560, 1352, 560, 9), rect(1356, 530, 196, 62, 31), mono(1454, 569, "red", { anchor: "middle", size: 22, ls: 1 }), mono(1316, 548, "no", { size: 16, ls: 1 }), note(1454, 622, "the data may", { anchor: "middle", size: 19 }), note(1454, 646, "still be current", { anchor: "middle", size: 19 })],
  },
  stale: {
    w: 3.2,
    items: [arrow(1300, 360, 1352, 360, 9), rect(1356, 330, 196, 62, 31), mono(1454, 369, "stale", { anchor: "middle", size: 22, ls: 1 }), mono(1316, 348, "no", { size: 16, ls: 1 }), note(1454, 422, "nothing inside", { anchor: "middle", size: 19 }), note(1454, 446, "the window", { anchor: "middle", size: 19 })],
  },
});
