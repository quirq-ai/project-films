// turns: SOMEWHERE TO RUN. The open's plate. On the left, the agent's turns (the README's own
// words for the session, README.md:14), each asking for a shell command: the commands are
// EXAMPLE commands, labelled so. On the right, an unnamed dashed box: somewhere to run them,
// with what that place needs, from README.md:3-5: a shell for the commands, a workspace
// folder, and a user to run them as. The accent is the three commands arriving at the box.
//
// Keyed groups (book/assets/plates/src/keyed.mjs): K-q, the box's title, drawn in the open;
// K-chat, K-box and K-user, the answers the close draws on its words (one chat, one container,
// one unprivileged user; README.md:3-5, 57-58), hidden in the open.
//
//   node assets/plates/src/turns.mjs

import { W, H, line, circle, rect, path_, centreLine, hatch, ticks, writing, folder, curveArrow, register, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed, dashed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
const COLX = 380, BOX = { x: 960, y: 230, w: 520, h: 540 };
const BX = BOX.x + BOX.w / 2;
con.push(centreLine(1090, 232, 1090, 800)); // the glyphs axis
con.push(centreLine(660, 500, 940, 500));
con.push(ticks(660, 845, 940, 845, 14, 6, 5, -1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the agent's turns
const TURNS = [
  { y: 240, cmd: "$ git status" },
  { y: 430, cmd: "$ npm test" },
  { y: 620, cmd: "$ rg TODO" },
];
TURNS.forEach(({ y, cmd }, i) => {
  main.push(rect(130, y, 500, 150, 14));
  main.push(path_(`M${P(630, y + 58)}L${P(664, y + 75)}L${P(630, y + 92)}`)); // the turn points at the box
  det.push(hatch(130, y + 10, 16, 130, 7, -45));
  det.push(line(160, y + 50, 600, y + 50));
  det.push(writing(166, y + 108, 300, 2, 17, i + 2));
  lbl.push(mono(166, y + 38, `TURN ${i + 1}`, { size: 15, ls: 3 }));
  lbl.push(mono(166, y + 90, cmd, { size: 30, ls: 0.5 }));
});
lbl.push(mono(130, 205, "THE AGENT'S TURNS", { size: 20, ls: 4 }));
lbl.push(mono(630, 205, "EXAMPLE COMMANDS", { anchor: "end", size: 15, ls: 3 }));

// ---------------------------------------------------------------- the box: somewhere to run
for (const [x1, y1, x2, y2] of [
  [BOX.x, BOX.y, BOX.x + BOX.w, BOX.y],
  [BOX.x + BOX.w, BOX.y, BOX.x + BOX.w, BOX.y + BOX.h],
  [BOX.x + BOX.w, BOX.y + BOX.h, BOX.x, BOX.y + BOX.h],
  [BOX.x, BOX.y + BOX.h, BOX.x, BOX.y],
]) main.push(dashed(x1, y1, x2, y2, 16, 10));
const c = 26; // corner brackets
for (const [x, y, dx, dy] of [[BOX.x, BOX.y, 1, 1], [BOX.x + BOX.w, BOX.y, -1, 1], [BOX.x, BOX.y + BOX.h, 1, -1], [BOX.x + BOX.w, BOX.y + BOX.h, -1, -1]])
  det.push(path_(`M${P(x - dx * 10, y + dy * c)}L${P(x - dx * 10, y - dy * 10)}L${P(x + dx * c, y - dy * 10)}`));

// what that place needs: a shell, a folder, a user (README.md:3-5)
const GX = 1040, LX = 1170;
// a shell
main.push(rect(GX, 285, 100, 74, 9));
det.push(path_(`M${P(GX + 18, 308)}L${P(GX + 36, 322)}L${P(GX + 18, 336)}`));
det.push(line(GX + 46, 338, GX + 74, 338));
lbl.push(mono(LX, 318, "A SHELL", { size: 20, ls: 4 }));
lbl.push(note(LX, 350, "for the commands", { size: 22 }));
// a folder
main.push(folder(GX, 440, 100, 78));
det.push(hatch(GX + 6, 462, 88, 50, 9, -45));
lbl.push(mono(LX, 475, "A FOLDER", { size: 20, ls: 4 }));
lbl.push(note(LX, 507, "to work in", { size: 22 }));
// a user
main.push(circle(GX + 50, 618, 22));
main.push(path_(`M${P(GX + 6, 690)}Q${P(GX + 50, 628)} ${P(GX + 94, 690)}`));
lbl.push(mono(LX, 632, "A USER", { size: 20, ls: 4 }));
lbl.push(note(LX, 664, "to run them as", { size: 22 }));
det.push(line(GX - 20, 400, BOX.x + BOX.w - 40, 400));
det.push(line(GX - 20, 565, BOX.x + BOX.w - 40, 565));

// ---------------------------------------------------------------- L-acc: each command has to run somewhere
acc.push(curveArrow(672, 315, 820, 315, 948, 420, 13));
acc.push(curveArrow(672, 505, 810, 505, 948, 500, 13));
acc.push(curveArrow(672, 695, 820, 695, 948, 580, 13));

writePlate("turns", "Somewhere to run: the agent's turns, each a shell command, and the box they must run in", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
appendKeyed("turns", {
  q: { w: 2.4, items: [mono(BX, 205, "SOMEWHERE TO RUN", { anchor: "middle", size: 20, ls: 4 })] },
  chat: {
    w: 2.6,
    items: [
      path_(`M${P(130, 800)}L${P(130, 815)}L${P(630, 815)}L${P(630, 800)}`),
      mono(COLX, 846, "ONE CHAT", { anchor: "middle", size: 22, ls: 5 }),
    ],
  },
  box: {
    w: 3.2,
    items: [
      rect(BOX.x, BOX.y, BOX.w, BOX.h, 4),
      mono(BX, 205, "EXECUTOR", { anchor: "middle", size: 24, ls: 6, weight: 600 }),
      mono(BX, 846, "ONE CONTAINER", { anchor: "middle", size: 22, ls: 5 }),
    ],
  },
  user: {
    w: 2.8,
    items: [
      circle(GX + 50, 652, 62),
      mono(LX, 708, "UNPRIVILEGED · UID 1000", { size: 17, ls: 2 }),
    ],
  },
});
