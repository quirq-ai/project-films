// rank: THE RANKING. How Home orders the asks (js/content.js:4-57, js/pacing.js:5-37).
// Every ask gets an effort label with its seconds of you (Glance 5 s, Decide 60 s, Think
// 300 s) and a leverage estimate, the agent work one answer frees (steps left × 21 agent
// minutes). Asks sort by effort first, then by the bid, leverage ÷ effort, highest first.
// A small ask (under 30 agent minutes) whose agent keeps working waits in "Can wait", in the
// product's words "Small, and its agent works around it." Four asks and their bars are a
// drawing: the counts are illustrative, the rules are the code's.
//
//   node assets/plates/src/rank.mjs

import { W, H, circle, rect, path_, P, centreLine, dimLine, ticks, hatch, writing, register, curveArrow, mono, note, display, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const eff = [], effT = [], rk = [], rkT = [], lev = [], levT = [], bid = [], bidT = [], wait = [], waitT = [];

// ---------------------------------------------------------------- the axis: seconds of you (log scale)
const AX = { x0: 330, x1: 1290, y: 132 };
const lx = (s) => AX.x0 + ((Math.log10(s) - Math.log10(5)) / (Math.log10(300) - Math.log10(5))) * (AX.x1 - AX.x0);
eff.push(path_(`M${P(150, AX.y)}L${P(1450, AX.y)}`));
let td = "";
for (const s of [5, 10, 20, 30, 60, 120, 180, 240, 300]) td += `M${P(lx(s), AX.y)}L${P(lx(s), AX.y + 10)}`;
eff.push(path_(td));
const COLS = [
  { s: 5, name: "GLANCE", t: "5 s" },
  { s: 60, name: "DECIDE", t: "60 s" },
  { s: 300, name: "THINK", t: "300 s" },
];
for (const c of COLS) {
  const x = lx(c.s);
  eff.push(circle(x, AX.y, 9));
  effT.push(mono(x, AX.y - 26, c.name, { anchor: "middle", size: 24, ls: 6, weight: 600 }));
  effT.push(note(x, AX.y + 46, c.t, { anchor: "middle", size: 28 }));
}
effT.push(mono((lx(5) + lx(60)) / 2, AX.y + 40, "SECONDS OF YOU", { anchor: "middle", size: 18, ls: 4 }));

// ---------------------------------------------------------------- construction
con.push(centreLine(70, 440, W - 70, 440));
for (const c of COLS) con.push(centreLine(lx(c.s), 200, lx(c.s), 580));
con.push(dimLine(110, 604, 1450, 604));
con.push(ticks(110, 622, 1450, 622, 60, 6, 5));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the asks, in rank order (main + det)
// [x, effort column, steps left]; agent minutes = steps × 21 (js/content.js:34)
const CW = 210, CH = 240, CY = 290;
const CARDS = [
  { x: lx(5) - CW - 14, steps: 3 },
  { x: lx(5) + 14, steps: 2 },
  { x: lx(60) - CW / 2, steps: 4 },
  { x: lx(300) - CW / 2, steps: 5 },
];
const BAR = (CW - 48) / (5 * 21); // px per agent minute
CARDS.forEach((c, i) => {
  main.push(rect(c.x, CY, CW, CH, 14));
  det.push(path_(`M${P(c.x, CY + 50)}L${P(c.x + CW, CY + 50)}`));
  det.push(writing(c.x + 24, CY + 82, CW - 48, 3, 22, i + 3));
  // the leverage bar: agent work this answer frees
  const m = c.steps * 21, w = m * BAR;
  lev.push(rect(c.x + 24, CY + 172, w, 28, 4));
  lev.push(hatch(c.x + 24, CY + 172, w, 28, 7, -50));
  levT.push(mono(c.x + 24, CY + 156, `${m} AGENT MIN`, { size: 18, ls: 2 }));
  // the rank numeral, in a ring above the card
  rk.push(circle(c.x + CW / 2, CY - 44, 28));
  rkT.push(display(c.x + CW / 2, CY - 29, String(i + 1), { anchor: "middle", size: 44 }));
});
levT.push(note((lx(5) + CW + 14 + lx(60) - CW / 2) / 2, CY + 194, "what one answer frees", { anchor: "middle", size: 24 }));

// ---------------------------------------------------------------- the bid
const BX = 1010, BY = 716;
bid.push(path_(`M${P(BX - 230, BY)}L${P(BX + 230, BY)}`));
bidT.push(note(BX, BY - 22, "agent minutes it unblocks", { anchor: "middle", size: 34 }));
bidT.push(note(BX, BY + 46, "seconds of you", { anchor: "middle", size: 34 }));
bidT.push(mono(BX - 270, BY + 9, "BID =", { anchor: "end", size: 26, ls: 5, weight: 600 }));
bidT.push(mono(BX, BY + 110, "WITHIN EACH COLUMN, HIGHEST FIRST", { anchor: "middle", size: 18, ls: 4 }));

// ---------------------------------------------------------------- can wait: the small ask that blocks nobody
const TX = 110, TY = 676, TW = 440, TH = 100;
wait.push(path_(`M${P(TX, TY)}L${P(TX, TY + TH)}L${P(TX + TW, TY + TH)}L${P(TX + TW, TY)}`));
wait.push(rect(TX + 30, TY + 22, 200, 60, 10));
wait.push(rect(TX + 52, TY + 44, 21 * BAR, 18, 3));
wait.push(hatch(TX + 52, TY + 44, 21 * BAR, 18, 7, -50));
wait.push(curveArrow(lx(5) - 120, CY + CH + 16, TX + 40, TY - 50, TX + 120, TY + 14, 12));
waitT.push(mono(TX + 250, TY + 58, "21 AGENT MIN", { size: 18, ls: 2 }));
waitT.push(mono(TX, TY + TH + 40, "CAN WAIT", { size: 24, ls: 6, weight: 600 }));
waitT.push(mono(TX + 196, TY + TH + 40, "UNDER 30 AGENT MIN", { size: 18, ls: 3 }));
waitT.push(note(TX, TY + TH + 84, "Small, and its agent works around it.", { size: 30 }));

writePlate("rank", "The ranking: effort first, then agent work per second of you", { con, main, det, acc, lbl });
appendKeyed("rank", {
  eff: { w: 2.2, items: [...eff, ...effT] },
  rk: { w: 2.4, items: [...rk, ...rkT] },
  lev: { w: 2, items: [...lev, ...levT] },
  bid: { w: 2.4, items: [...bid, ...bidT] },
  wait: { w: 2.2, items: [...wait, ...waitT] },
});
