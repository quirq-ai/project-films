// kit: THE DECISION KIT, on one time ruler (js/kit.js:10-24, 106-124, 150; js/decide.js:798-812).
// Any decision waits 3 s in a commit window with Undo, then it is sent. A destructive ask can
// only be held: the detail must be on screen 0.3 s, then the button held 1.2 s; the decision
// then waits in the same 3 s Undo window. Below, the needs-you order: destructive always
// last (js/content.js:49-57), set apart and never forced first (js/content.js:7-8). The
// times are the code's; the cards are a drawing.
//
//   node assets/plates/src/kit.mjs

import { W, H, circle, rect, path_, P, centreLine, ticks, hatch, writing, register, arrow, curveArrow, mono, note, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const r1 = [], r1T = [], u1 = [], u1T = [], r2 = [], r2T = [], hold = [], holdT = [], u2 = [], u2T = [], last = [], lastT = [];

// ---------------------------------------------------------------- the time ruler (seconds)
const X0 = 360, PX = 200; // t = 0 at X0, 200 px a second
const tx = (t) => X0 + t * PX;
const RY = 560;
main.push(path_(`M${P(tx(0), RY)}L${P(tx(5.2), RY)}`));
con.push(ticks(tx(0), RY, tx(5), RY, 50, 7, 10));
for (let s = 0; s <= 5; s++) lbl.push(mono(tx(s), RY + 44, `${s} s`, { anchor: "middle", size: 20, ls: 2 }));
for (const t of [0, 0.3, 1.5, 3, 4.5]) con.push(centreLine(tx(t), 150, tx(t), RY));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- row 1: any decision
const Y1 = 250, BH = 48;
r1.push(circle(tx(0), Y1, 10));
r1T.push(mono(110, Y1 + 8, "ANY DECISION", { size: 22, ls: 4, weight: 600 }));
u1.push(rect(tx(0) + 14, Y1 - BH / 2, tx(3) - tx(0) - 14, BH, 8));
u1.push(curveArrow(tx(3) - 10, Y1 - BH / 2 - 10, tx(1.5), Y1 - 120, tx(0) + 24, Y1 - BH / 2 - 10, 12));
u1.push(arrow(tx(3), Y1, tx(3) + 110, Y1, 12));
u1T.push(mono((tx(0) + tx(3)) / 2, Y1 + 8, "UNDO", { anchor: "middle", size: 22, ls: 6, weight: 600 }));
u1T.push(note(tx(1.5), Y1 - 92, "Undo for 3 seconds.", { anchor: "middle", size: 30 }));
u1T.push(mono(tx(3) + 126, Y1 + 8, "SENT", { size: 22, ls: 6, weight: 600 }));

// ---------------------------------------------------------------- row 2: destructive
const Y2 = 430;
r2.push(circle(tx(0), Y2, 10));
r2.push(rect(tx(0) + 14, Y2 - BH / 2, tx(0.3) - tx(0) - 14, BH, 6));
r2T.push(mono(110, Y2 + 8, "DESTRUCTIVE", { size: 22, ls: 4, weight: 600 }));
r2T.push(mono(tx(0.15) + 7, Y2 + BH / 2 + 34, "READ 0.3 s", { anchor: "middle", size: 18, ls: 2 }));
// the hold: a bar that fills, and the padlock that closes
hold.push(rect(tx(0.3), Y2 - BH / 2, tx(1.5) - tx(0.3), BH, 8));
hold.push(hatch(tx(0.3), Y2 - BH / 2, tx(1.5) - tx(0.3), BH, 9, -55));
const LX = tx(1.5) - 2, LY = Y2 - BH / 2 - 44;
hold.push(rect(LX - 15, LY, 30, 24, 4));
hold.push(path_(`M${P(LX - 9, LY)}L${P(LX - 9, LY - 8)}Q${P(LX - 9, LY - 18)} ${P(LX, LY - 18)}Q${P(LX + 9, LY - 18)} ${P(LX + 9, LY - 8)}L${P(LX + 9, LY)}`));
holdT.push(mono(tx(0.9), Y2 - BH / 2 - 16, "HOLD 1.2 s", { anchor: "middle", size: 22, ls: 4, weight: 600 }));
// then the same window
u2.push(rect(tx(1.5) + 8, Y2 - BH / 2, tx(4.5) - tx(1.5) - 8, BH, 8));
u2.push(arrow(tx(4.5), Y2, tx(4.5) + 70, Y2, 12));
u2T.push(mono((tx(1.5) + tx(4.5)) / 2, Y2 + 8, "UNDO", { anchor: "middle", size: 22, ls: 6, weight: 600 }));
u2T.push(mono(tx(4.5) + 84, Y2 + 8, "SENT", { size: 22, ls: 6, weight: 600 }));

// ---------------------------------------------------------------- the needs-you order: destructive last
const QY = 720, CW = 130, CH = 92;
lastT.push(mono(110, QY + CH / 2 + 8, "IN ORDER", { size: 22, ls: 4, weight: 600 }));
[0, 1, 2].forEach((i) => {
  const x = tx(0) + i * (CW + 24);
  last.push(rect(x, QY, CW, CH, 10));
  last.push(writing(x + 18, QY + 30, CW - 36, 3, 18, i + 7));
});
const DX = tx(0) + 3 * (CW + 24) + 90;
last.push(path_(`M${P(tx(0) + 3 * (CW + 24) - 4, QY + CH / 2)}L${P(DX - 18, QY + CH / 2)}`));
last.push(rect(DX, QY, CW, CH, 10));
last.push(hatch(DX, QY, CW, CH, 10, -55));
lastT.push(mono(DX + CW + 30, QY + 36, "DESTRUCTIVE: ALWAYS LAST", { size: 22, ls: 4, weight: 600 }));
lastT.push(note(DX + CW + 30, QY + 76, "set apart, never forced first", { size: 28 }));

writePlate("kit", "The decision kit: 3 s Undo for every decision, a 1.2 s hold for destructive ones", { con, main, det, acc, lbl });
appendKeyed("kit", {
  r1: { w: 2.2, items: [...r1, ...r1T] },
  u1: { w: 2.2, items: [...u1, ...u1T] },
  r2: { w: 2.2, items: [...r2, ...r2T] },
  hold: { w: 2.6, items: [...hold, ...holdT] },
  u2: { w: 2.2, items: [...u2, ...u2T] },
  last: { w: 2.2, items: [...last, ...lastT] },
});
