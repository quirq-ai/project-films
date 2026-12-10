// day: A DAY'S CHANGES. How the Calendar gathers and groups (lib/model/build.ts:369-424,
// lib/model/calendar.ts:5-32, build.ts:149-168): nine kinds of change, each with the state it
// carries; every change lands on its UTC date, newest first; for a tree, canary or deploy the
// newest event per repo is the current one, and an older alarm is "since cleared" only when
// that newest one is green (red after red is replaced, not cleared).
// Keyed groups: K-merged, K-canary, K-deploy, K-tree (a kind lands on its day, on its word),
// K-day (the UTC day), K-clear (the accent: since cleared).
//
//   node assets/plates/src/day.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, writing, arrow, curveArrow, register, mono, note, writePlate, P, arrowHead, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(40, 140, 500, 140));
con.push(line(600, 140, 1040, 140));
con.push(line(1130, 140, 1560, 140));
con.push(ticks(600, 140, 1040, 140, 22, 5, 5, 1));
con.push(centreLine(560, 110, 560, 840));
con.push(centreLine(1085, 110, 1085, 840));

// ---------------------------------------------------------------- A: nine kinds of change
// [label, state it carries, glyph]
const KINDS = [
  ["MERGED PR", "green", "merge"],
  ["LKGR MOVED", "green", "flag"],
  ["CANARY RESULT", "its outcome", "bird"],
  ["DEPLOY", "its status", "up"],
  ["CHANNEL MOVED", "green", "lanes"],
  ["TREE", "opened green, closed red", "tree"],
  ["FAILURE RECORD", "red", "doc"],
  ["QQ-FAILURE ISSUE", "red", "issue"],
  ["WRITER RUN FAILED", "red", "clock"],
];
const CY = (i) => 172 + i * 72; // chip top
const glyph = (kind, x, y) => {
  switch (kind) {
    case "merge": return path_(`M${P(x - 7, y - 11)}L${P(x - 7, y + 11)}M${P(x - 7, y - 4)}Q${P(x - 7, y + 2)} ${P(x + 7, y + 3)}`) + circle(x - 7, y - 12, 3.2) + circle(x - 7, y + 12, 3.2) + circle(x + 8, y + 3, 3.2);
    case "flag": return path_(`M${P(x - 8, y + 12)}L${P(x - 8, y - 12)}L${P(x + 9, y - 6)}L${P(x - 8, y)}`);
    case "bird": return circle(x, y, 11) + path_(`M${P(x - 5, y)}L${P(x - 1, y + 4)}L${P(x + 6, y - 4)}`);
    case "up": return path_(`M${P(x - 11, y + 4)}L${P(x - 11, y + 12)}L${P(x + 11, y + 12)}L${P(x + 11, y + 4)}M${P(x, y + 6)}L${P(x, y - 12)}` + arrowHead(x, y - 12, -Math.PI / 2, 7));
    case "lanes": return path_(`M${P(x - 12, y - 6)}L${P(x + 12, y - 6)}M${P(x - 12, y + 6)}L${P(x + 12, y + 6)}`) + circle(x + 3, y - 6, 3.4);
    case "tree": return path_(`M${P(x, y - 13)}L${P(x + 11, y + 6)}L${P(x - 11, y + 6)}ZM${P(x, y + 6)}L${P(x, y + 13)}`);
    case "doc": return path_(`M${P(x - 9, y - 12)}L${P(x + 5, y - 12)}L${P(x + 9, y - 8)}L${P(x + 9, y + 12)}L${P(x - 9, y + 12)}ZM${P(x - 4, y - 3)}L${P(x + 4, y + 5)}M${P(x + 4, y - 3)}L${P(x - 4, y + 5)}`);
    case "issue": return circle(x, y, 11) + circle(x, y, 2.6);
    case "clock": return circle(x, y, 11) + path_(`M${P(x, y - 7)}L${P(x, y)}L${P(x + 6, y + 3)}`);
  }
  return "";
};
KINDS.forEach(([label, state, g], i) => {
  const y = CY(i);
  main.push(rect(40, y, 460, 54, 12));
  det.push(glyph(g, 74, y + 27));
  lbl.push(mono(104, y + 34, label, { size: 18, ls: 1.5 }));
  lbl.push(note(484, y + 34, state, { anchor: "end", size: 19 }));
});
lbl.push(mono(40, 122, "NINE KINDS OF CHANGE", { size: 19, ls: 3 }));

// ---------------------------------------------------------------- B: one UTC day, newest first
lbl.push(mono(600, 122, "ONE UTC DAY, NEWEST FIRST", { size: 19, ls: 3 }));
const DX = (i) => 600 + i * 64;
for (let i = 0; i < 7; i++) {
  main.push(rect(DX(i), 160, 56, 70, 8));
  const k = [0.25, 0.25, 0.62, 0.3, 0.25, 0.5, 0.35][i];
  det.push(line(DX(i) + 8, 216, DX(i) + 48, 216));
  det.push(line(DX(i) + 8, 220, DX(i) + 8 + 40 * k, 220));
}
lbl.push(mono(DX(0) + 28, 191, "TODAY", { anchor: "middle", size: 12, ls: 0.5 }));
for (let i = 1; i < 7; i++) lbl.push(mono(DX(i) + 28, 192, `-${i}`, { anchor: "middle", size: 14, ls: 0 }));
// the opened day: a bracket from its box down to the list
det.push(path_(`M${P(DX(2) + 28, 232)}L${P(DX(2) + 28, 258)}`));
main.push(rect(600, 262, 440, 486, 14));
const ROW = (j) => 316 + j * 70;
for (let j = 0; j < 6; j++) {
  const y = ROW(j);
  if (j > 0) det.push(line(616, y - 35, 1024, y - 35));
  det.push(line(622, y, 662, y));
  main.push(circle(688, y, 7));
  det.push(writing(708, y, 296, 1, 0, j + 3));
}
// newest first: the arrow down the list's left side
con.push(arrow(584, 300, 584, 720, 9));
lbl.push(note(820, 790, "its changes by time, the newest on top", { anchor: "middle", size: 21 }));

// ---------------------------------------------------------------- C: a later green clears an alarm
lbl.push(mono(1130, 122, "A LATER GREEN CLEARS IT", { size: 19, ls: 3 }));
lbl.push(mono(1130, 176, "SAME KIND, SAME REPO:", { size: 15, ls: 1.5 }));
lbl.push(mono(1130, 200, "A TREE, A CANARY, A DEPLOY", { size: 15, ls: 1.5 }));
// newer (green) above, older (red) below
main.push(rect(1150, 230, 410, 88, 14));
main.push(rect(1150, 382, 410, 88, 14));
det.push(circle(1186, 274, 8));
det.push(hatchCircle_(1186, 426, 8));
lbl.push(mono(1214, 266, "LATER · TREE OPEN", { size: 14, ls: 2 }));
lbl.push(mono(1214, 294, "green", { size: 19, ls: 0.5 }));
lbl.push(mono(1214, 418, "EARLIER · TREE CLOSED", { size: 14, ls: 2 }));
lbl.push(mono(1214, 446, "red", { size: 19, ls: 0.5 }));
det.push(arrow(1260, 322, 1260, 376, 8));
lbl.push(note(1276, 356, "the newest is the current one", { size: 19 }));
// red after red: replaced, not cleared
det.push(rect(1150, 590, 196, 56, 10));
det.push(rect(1364, 590, 196, 56, 10));
det.push(arrow(1346, 618, 1362, 618, 7));
lbl.push(mono(1248, 624, "red", { anchor: "middle", size: 17, ls: 0.5 }));
lbl.push(mono(1462, 624, "red again", { anchor: "middle", size: 17, ls: 0.5 }));
lbl.push(note(1355, 682, "a red after a red is replaced, not cleared", { anchor: "middle", size: 19 }));
lbl.push(mono(1130, 748, "markSuperseded", { size: 16, ls: 0.5 }));
lbl.push(note(1130, 780, "the newest event per subject is current;", { size: 19 }));
lbl.push(note(1130, 808, "older ones are history, not alarms", { size: 19 }));

function hatchCircle_(cx, cy, r) {
  return circle(cx, cy, r) + hatch(cx - r, cy - r, 2 * r, 2 * r, 4, -45);
}

writePlate("day", "A day's changes: nine kinds, one UTC day newest first, a later green clears an alarm", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
// A named kind: its chip outlined, and an arrow into the day's list.
const land = (i, j) => {
  const y = CY(i) + 27, ry = ROW(j);
  return [rect(34, CY(i) - 6, 472, 66, 15), curveArrow(506, y, 540, (y + ry) / 2 + (ry > y ? -10 : 10), 600 + 2, ry, 10)];
};
appendKeyed("day", {
  merged: { w: 2.6, items: land(0, 0) },
  canary: { w: 2.6, items: land(2, 2) },
  deploy: { w: 2.6, items: land(3, 3) },
  tree: { w: 2.6, items: land(5, 5) },
  day: { w: 3, items: [rect(DX(2) - 6, 154, 68, 82, 11), mono(1040, 253, "itemDate: the UTC date", { anchor: "end", size: 15, ls: 0.5 })] },
  clear: { w: 3.2, items: [path_(`M${P(1468, 471)}L${P(1468, 486)}`), rect(1380, 486, 176, 54, 27), note(1468, 521, "since cleared", { anchor: "middle", size: 24 })] },
});
