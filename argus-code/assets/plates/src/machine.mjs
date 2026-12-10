// machine: ONE MACHINE. What stays on it (README.md:227-237, each checked in code): Argus
// reads ~/.claude and ~/.codex, writes one SQLite file, ~/.argus/argus.db (cli.py:77), and
// serves the dashboard on 127.0.0.1 only (cli.py:84-87; a non-loopback Host header gets 421,
// server/app.py:43,102-118). Nothing goes out: no telemetry, no analytics, no LLM calls. The
// one exception is `argus pricing refresh`, a manual command that fetches one JSON price file
// from LiteLLM's GitHub (pricing/refresh.py:12-13,56-62, the only HTTP call in the package).
// Content sits in plate y 60 to 530; the scene puts the real start log below. Keyed: K-mine
// (the machine's boundary, accent), K-loop (the browser on loopback), K-out (the refused
// way out), K-refresh (the manual exception), K-file (the one file).
//
//   node assets/plates/src/machine.mjs

import { line, circle, ellipse, rect, path_, centreLine, writing, register, file, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const B = { x: 60, y: 60, w: 1040, h: 470 };

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [40, 960], [1560, 960]]) con.push(register(x, y, 14));
con.push(centreLine(415, 150, 415, 520, [18, 6, 3, 6]));
con.push(centreLine(110, 275, 1060, 275, [18, 6, 3, 6]));

// ---------------------------------------------------------------- inside: sources, Argus, db
main.push(file(100, 150, 72, 92, 0.28));
det.push(writing(112, 186, 46, 4, 12, 2));
lbl.push(mono(136, 268, "~/.claude/", { size: 18, ls: 0.5, anchor: "middle" }));
main.push(file(100, 320, 72, 92, 0.28));
det.push(writing(112, 356, 46, 4, 12, 6));
lbl.push(mono(136, 438, "~/.codex/", { size: 18, ls: 0.5, anchor: "middle" }));
det.push(path_(`M${P(184, 200)}L${P(292, 248)}` + arrowHead(292, 248, Math.atan2(48, 108), 10)));
det.push(path_(`M${P(184, 366)}L${P(292, 314)}` + arrowHead(292, 314, Math.atan2(-52, 108), 10)));

main.push(rect(300, 206, 230, 140, 12));
lbl.push(mono(415, 268, "ARGUS", { size: 30, ls: 8, anchor: "middle" }));
lbl.push(mono(415, 306, "reads · prices · serves", { size: 15, ls: 0, anchor: "middle" }));
det.push(path_(`M${P(415, 346)}L${P(415, 390)}` + arrowHead(415, 390, Math.PI / 2, 10)));

// ---------------------------------------------------------------- outside
lbl.push(mono(1330, 316, "OUTSIDE", { size: 20, ls: 6, anchor: "middle" }));

writePlate("machine", "One machine: everything stays on it, nothing goes out", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const mine = [
  rect(B.x, B.y, B.w, B.h, 26),
  mono(B.x + 30, B.y + 40, "YOUR MACHINE", { size: 22, ls: 6 }),
];

const loop = [
  rect(640, 150, 380, 230, 10),
  line(640, 190, 1020, 190),
  circle(664, 170, 5), circle(682, 170, 5), circle(700, 170, 5),
  mono(730, 177, "127.0.0.1:4242", { size: 17, ls: 0 }),
  writing(664, 222, 200, 6, 22, 9),
  rect(892, 214, 104, 140, 4),
  path_(`M${P(534, 262)}L${P(632, 262)}` + arrowHead(632, 262, 0, 10) + `M${P(632, 290)}L${P(534, 290)}` + arrowHead(534, 290, Math.PI, 10)),
  mono(583, 246, "loopback", { size: 14, ls: 0, anchor: "middle" }),
];

const out = [
  path_(`M${P(530, 330)}L${P(600, 470)}L${P(B.x + B.w - 30, 470)}`),
  path_(`M${P(B.x + B.w - 24, 446)}L${P(B.x + B.w + 24, 494)}M${P(B.x + B.w + 24, 446)}L${P(B.x + B.w - 24, 494)}`),
  mono(1290, 448, "NO TELEMETRY", { size: 20, ls: 4, anchor: "middle" }),
  note(1290, 512, "no analytics, no LLM calls", { size: 24, anchor: "middle" }),
];

const refresh = [
  centreLine(470, 206, 470, 110, [8, 7]),
  centreLine(470, 110, 1180, 110, [8, 7]),
  path_(arrowHead(470, 200, Math.PI / 2, 9)),
  mono(1196, 104, "argus pricing refresh", { size: 17, ls: 0 }),
  note(1196, 138, "manual: one JSON price file", { size: 22 }),
];

const fileK = [
  ellipse(415, 412, 74, 16),
  path_(`M${P(341, 412)}L${P(341, 470)}A74 16 0 0 0 ${P(489, 470)}L${P(489, 412)}`),
  path_(`M${P(341, 441)}A74 16 0 0 0 ${P(489, 441)}`),
  mono(415, 516, "~/.argus/argus.db", { size: 18, ls: 0.5, anchor: "middle" }),
];

appendKeyed("machine", {
  mine: { w: 3.2, items: mine },
  loop: { w: 2.2, items: loop },
  out: { w: 2.6, items: out },
  refresh: { w: 1.6, items: refresh },
  file: { w: 3.0, items: fileK },
});
