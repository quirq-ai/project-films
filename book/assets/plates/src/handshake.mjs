// handshake: THE HANDSHAKE. Book's five steps (README:29-34) as a sequence plate: four
// lifelines (visitor, Book, your agent, your calendar) and seven numbered messages. The
// lifelines engrave first; each message is a keyed group (K-1 to K-7) the scene draws on
// the word that names it. K-6, the confirmation, is the accent.
//
//   node assets/plates/src/handshake.mjs

import { W, H, line, circle, rect, path_, centreLine, hatch, ticks, writing, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const X = { V: 190, B: 590, A: 1010, C: 1410 };
const TOP = 262, BOT = 830;

// ---------------------------------------------------------------- construction
for (const x of Object.values(X)) con.push(centreLine(x, TOP, x, BOT));
con.push(line(110, 250, 1490, 250));
con.push(ticks(110, 250, 1490, 250, 46, 5, 5, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the four heads
// visitor: a browser window with slot pills
{
  const x = X.V;
  main.push(rect(x - 74, 104, 148, 98, 9));
  main.push(line(x - 74, 126, x + 74, 126));
  for (const dx of [-60, -48, -36]) det.push(circle(x + dx, 115, 3.6));
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) det.push(rect(x - 54 + c * 58, 138 + r * 20, 50, 13, 4));
}
// Book: a booking page with rings and a month grid
{
  const x = X.B;
  main.push(rect(x - 74, 108, 148, 96, 9));
  for (const dx of [-38, 38]) main.push(path_(`M${P(x + dx, 98)}L${P(x + dx, 118)}`));
  det.push(line(x - 74, 132, x + 74, 132));
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) det.push(rect(x - 60 + c * 25, 142 + r * 19, 18, 13, 2));
  det.push(hatch(x - 10, 161, 18, 13, 4, -45));
}
// your agent: a terminal with a prompt
{
  const x = X.A;
  main.push(rect(x - 74, 104, 148, 98, 9));
  main.push(line(x - 74, 126, x + 74, 126));
  for (const dx of [-60, -48, -36]) det.push(circle(x + dx, 115, 3.6));
  det.push(path_(`M${P(x - 52, 146)}L${P(x - 38, 158)}L${P(x - 52, 170)}`));
  det.push(line(x - 30, 172, x - 10, 172));
  det.push(writing(x - 52, 188, 90, 1, 0, 4));
}
// your calendar: a wall calendar with two busy days hatched
{
  const x = X.C;
  main.push(rect(x - 70, 108, 140, 96, 9));
  for (const dx of [-36, 36]) main.push(path_(`M${P(x + dx, 98)}L${P(x + dx, 118)}`));
  det.push(line(x - 70, 132, x + 70, 132));
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) det.push(rect(x - 56 + c * 29, 142 + r * 19, 22, 13, 2));
  det.push(hatch(x - 27, 142, 22, 13, 4, -45));
  det.push(hatch(x + 31, 180, 22, 13, 4, -45));
}
for (const [k, s] of [["V", "VISITOR"], ["B", "BOOK"], ["A", "YOUR AGENT"], ["C", "YOUR CALENDAR"]]) lbl.push(mono(X[k], 238, s, { anchor: "middle", size: 21, ls: 4 }));

writePlate("handshake", "The handshake: visitor, Book, your agent and your calendar", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the seven messages (keyed)
// [step, from, to, y, label, api (under the arrow, or null)]
const MSG = [
  [1, "A", "C", 312, "READ BUSY TIMES", null],
  [2, "A", "B", 392, "PUBLISH", "PUT /api/agent/availability"],
  [3, "V", "B", 472, "REQUEST A TIME", "HELD, PENDING"],
  [4, "A", "B", 552, "CHECK EACH REQUEST", "GET /api/agent/requests"],
  [5, "A", "C", 632, "CREATE THE INVITE", null],
  [6, "A", "B", 712, "CONFIRM", "POST /api/agent/requests/<id>"],
  [7, "B", "V", 792, "STATUS: CONFIRMED", null],
];
const groups = {};
for (const [n, f, t, y, label, api] of MSG) {
  const x1 = X[f], x2 = X[t], dir = Math.sign(x2 - x1);
  const a = x1 + dir * 30, b = x2 - dir * 10;
  const mid = (x1 + x2) / 2;
  const items = [
    circle(x1, y, 17),
    path_(`M${P(a + dir * 4, y)}L${P(b, y)}` + arrowHead(b, y, dir > 0 ? 0 : Math.PI, 13)),
    mono(x1, y + 6.5, String(n), { anchor: "middle", size: 18, ls: 0, weight: 600 }),
    mono(mid, y - 15, label, { anchor: "middle", size: 19, ls: 2 }),
  ];
  if (api) items.push(mono(mid, y + 31, api, { anchor: "middle", size: 16, ls: 0.5 }));
  groups[n] = { w: n === 6 ? 3.2 : 2.4, items };
}
appendKeyed("handshake", groups);
