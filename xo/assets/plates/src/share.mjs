// share: AN INVITE. `xo share space:dev bob` as a sequence plate (cli.py:1242-1262,
// server.py:2215-2338, FACTS.md "Sharing"): ada's terminal, the xo server, Clerk (users by
// name) and bob's shared list. Keyed: K-1 the request, K-2 the lookup, K-3 the invite and its
// card (the accent), K-4 what is not in it, K-5 the answer, never sooner than 1.5 s. The names
// are examples: ada, bob, dev and ada/app come from the repo's own docs/demo.svg; the other
// repos and refs are made up, as on the space plate.
//
//   node assets/plates/src/share.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, writing, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const X = { A: 200, S: 640, C: 1030, B: 1410 };
const TOP = 292, BOT = 820;

// ---------------------------------------------------------------- construction
for (const [k, x] of Object.entries(X)) con.push(centreLine(x, TOP, x, k === "B" ? 500 : BOT));
con.push(line(110, 286, 1490, 286));
con.push(ticks(110, 286, 1490, 286, 46, 5, 5, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- heads
// ada's terminal
{
  const x = X.A;
  main.push(rect(x - 76, 104, 152, 100, 9));
  main.push(line(x - 76, 128, x + 76, 128));
  for (const dx of [-62, -50, -38]) det.push(circle(x + dx, 116, 3.6));
  det.push(path_(`M${P(x - 54, 148)}L${P(x - 40, 160)}L${P(x - 54, 172)}`));
  det.push(line(x - 30, 174, x - 6, 174));
}
// the xo server
{
  const x = X.S;
  main.push(rect(x - 72, 104, 144, 44, 7));
  main.push(rect(x - 72, 158, 144, 44, 7));
  for (const y of [126, 180]) {
    det.push(circle(x - 50, y, 4.5));
    det.push(line(x - 30, y, x + 50, y));
  }
}
// Clerk's users: three people in a list
{
  const x = X.C;
  main.push(rect(x - 70, 104, 140, 100, 10));
  for (const [i, y] of [[0, 128], [1, 154], [2, 180]]) {
    det.push(circle(x - 42, y, 8));
    det.push(line(x - 24, y, x + (i === 1 ? 30 : 48), y));
  }
}
// bob's shared list: a tray with cards in it
{
  const x = X.B;
  main.push(path_(`M${P(x - 74, 150)}L${P(x - 74, 204)}L${P(x + 74, 204)}L${P(x + 74, 150)}`));
  main.push(path_(`M${P(x - 74, 150)}L${P(x - 30, 150)}L${P(x - 22, 166)}L${P(x + 22, 166)}L${P(x + 30, 150)}L${P(x + 74, 150)}`));
  det.push(rect(x - 52, 108, 104, 30, 4));
  det.push(writing(x - 40, 123, 80, 1, 0, 6));
}
for (const [k, s] of [["A", "xo share"], ["S", "XO SERVER"], ["C", "CLERK"], ["B", "bob's shared"]]) lbl.push(mono(X[k], 240, s, { anchor: "middle", size: 22, ls: k === "S" || k === "C" ? 4 : 1, weight: 500 }));
for (const [k, s] of [["A", "ada's terminal"], ["S", "xo.quirq.dev"], ["C", "users, by name"], ["B", "his xo list shared"]]) lbl.push(note(X[k], 268, s, { anchor: "middle", size: 22 }));

writePlate("share", "An invite: xo share, the xo server, Clerk and the recipient's shared list", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
function msg(n, f, t, y, label, sub, at) {
  const x1 = X[f], x2 = X[t], dir = Math.sign(x2 - x1);
  const a = x1 + dir * 30, b = x2 - dir * 10;
  const mid = at ?? (x1 + x2) / 2;
  const items = [circle(x1, y, 17), path_(`M${P(a, y)}L${P(b, y)}` + arrowHead(b, y, dir > 0 ? 0 : Math.PI, 13)), mono(x1, y + 6.5, String(n), { anchor: "middle", size: 18, ls: 0, weight: 600 })];
  if (label) items.push(mono(mid, y - 15, label, { anchor: "middle", size: 21, ls: 1.2 }));
  if (sub) items.push(mono(mid, y + 32, sub, { anchor: "middle", size: 19, ls: 0.2 }));
  return items;
}
const CARD = { x: 1240, y: 532, w: 340, h: 214 };
const rows = [["from", "ada"], ["item", "space:dev"], ["projects", "ada/app main"], ["", "ada/api v2.1"], ["", "ada/docs 4f9c2e1"]];
const groups = {
  1: { items: msg(1, "A", "S", 330, "POST /me/share", '{"item": "space:dev", "to": "bob"}') },
  2: { items: msg(2, "S", "C", 410, "WHO IS bob?", "exactly one user, or 404") },
  3: {
    w: 3.0,
    items: [
      ...msg(3, "S", "B", 500, "AN INVITE, IN HIS LIST ONLY", null, 860),
      rect(CARD.x, CARD.y, CARD.w, CARD.h, 10),
      ...rows.map(([k, v], i) => mono(CARD.x + 20, CARD.y + 40 + i * 36, k, { size: 17, ls: 0.3 })),
      ...rows.map(([k, v], i) => mono(CARD.x + 124, CARD.y + 40 + i * 36, v, { size: 17, ls: 0.3, weight: 600 })),
      note(CARD.x + CARD.w / 2, CARD.y + CARD.h + 34, "id: 16 hex characters", { anchor: "middle", size: 22 }),
    ],
  },
  4: {
    items: [
      mono(1196, 590, "NOT IN IT", { anchor: "end", size: 18, ls: 4 }),
      mono(1196, 634, "the space's XO id", { anchor: "end", size: 19, ls: 0.3 }),
      mono(1196, 674, "local projects", { anchor: "end", size: 19, ls: 0.3 }),
      line(1196 - 216, 627, 1198, 627),
      line(1196 - 172, 667, 1198, 667),
    ],
  },
  5: {
    items: [
      ...msg(4, "S", "A", 800, "THE ANSWER: 1.5 S AT LEAST", "the same 404 for anything about bob"),
      note(CARD.x + CARD.w / 2, 822, "20 invites at most, 5 from one sender", { anchor: "middle", size: 21 }),
    ],
  },
};
appendKeyed("share", groups);
