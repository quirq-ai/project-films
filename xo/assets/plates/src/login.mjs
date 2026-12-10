// login: THE BROWSER LOGIN. `xo login` as a sequence plate (weblogin.py, server.py:1305-1376,
// FACTS.md chapter I): four lifelines (the browser and the terminal on this machine, the xo
// server at xo.quirq.dev, Clerk's sign-in) and eight keyed steps. Frame 04 draws K-1 to K-4
// (ask, open, sign in, come back to 127.0.0.1); frame 05 draws K-5 to K-8 on the same sheet
// (the code and verifier to the server, the swap with Clerk, the key, reused or new). K-7, the
// key, is the accent.
//
//   node assets/plates/src/login.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, writing, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const X = { B: 190, T: 570, S: 1010, C: 1410 };
const TOP = 292, BOT = 812;

// ---------------------------------------------------------------- construction
for (const x of Object.values(X)) con.push(centreLine(x, TOP, x, BOT));
con.push(line(110, 286, 1490, 286));
con.push(ticks(110, 286, 1490, 286, 46, 5, 5, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the four heads
// the browser: a window with an address bar and a page
{
  const x = X.B;
  main.push(rect(x - 76, 104, 152, 100, 9));
  main.push(line(x - 76, 128, x + 76, 128));
  for (const dx of [-62, -50, -38]) det.push(circle(x + dx, 116, 3.6));
  det.push(rect(x - 22, 110, 84, 12, 6));
  det.push(writing(x - 56, 150, 112, 3, 16, 2));
}
// the terminal: xo login at a prompt
{
  const x = X.T;
  main.push(rect(x - 76, 104, 152, 100, 9));
  main.push(line(x - 76, 128, x + 76, 128));
  for (const dx of [-62, -50, -38]) det.push(circle(x + dx, 116, 3.6));
  det.push(path_(`M${P(x - 54, 148)}L${P(x - 40, 160)}L${P(x - 54, 172)}`));
  det.push(line(x - 30, 174, x - 6, 174));
  det.push(writing(x - 54, 190, 96, 1, 0, 5));
}
// the xo server: two stacked units
{
  const x = X.S;
  main.push(rect(x - 72, 104, 144, 44, 7));
  main.push(rect(x - 72, 158, 144, 44, 7));
  for (const y of [126, 180]) {
    det.push(circle(x - 50, y, 4.5));
    det.push(line(x - 30, y, x + 50, y));
  }
}
// Clerk's sign-in: a small form with an avatar, two fields and a button
{
  const x = X.C;
  main.push(rect(x - 64, 100, 128, 108, 10));
  det.push(circle(x, 124, 11));
  det.push(rect(x - 44, 144, 88, 14, 4));
  det.push(rect(x - 44, 164, 88, 14, 4));
  main.push(rect(x - 30, 184, 60, 14, 7));
}
for (const [k, s] of [["B", "BROWSER"], ["T", "xo login"], ["S", "XO SERVER"], ["C", "CLERK"]]) lbl.push(mono(X[k], 240, s, { anchor: "middle", size: 22, ls: k === "T" ? 1 : 4, weight: 500 }));
for (const [k, s] of [["B", "this machine"], ["T", "this machine"], ["S", "xo.quirq.dev"], ["C", "the sign-in"]]) lbl.push(note(X[k], 268, s, { anchor: "middle", size: 22 }));

writePlate("login", "The browser login: browser, xo login, the xo server and Clerk", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the eight steps (keyed)
// An arrow from lifeline f to lifeline t at y, with a numbered circle at its start (n > 0).
function msg(n, f, t, y, label, sub) {
  const x1 = X[f], x2 = X[t], dir = Math.sign(x2 - x1);
  const a = x1 + dir * (n ? 30 : 8), b = x2 - dir * 10;
  const mid = (x1 + x2) / 2;
  const items = [path_(`M${P(a, y)}L${P(b, y)}` + arrowHead(b, y, dir > 0 ? 0 : Math.PI, 13))];
  if (n) {
    items.unshift(circle(x1, y, 17));
    items.push(mono(x1, y + 6.5, String(n), { anchor: "middle", size: 18, ls: 0, weight: 600 }));
  }
  if (label) items.push(mono(mid, y - 15, label, { anchor: "middle", size: 21, ls: 1.2 }));
  if (sub) items.push(mono(mid, y + 32, sub, { anchor: "middle", size: 19, ls: 0.3 }));
  return items;
}
const groups = {
  1: { items: msg(1, "T", "S", 326, "GET /login", "Clerk's address · 3 ports · 90 days") },
  2: { items: msg(2, "T", "B", 396, "OPENS THE SIGN-IN", "a one-time verifier's SHA-256") },
  3: { items: msg(3, "B", "C", 466, "YOU SIGN IN AT CLERK", null) },
  4: {
    items: [
      ...msg(4, "C", "B", 536, "BACK WITH A ONE-TIME CODE", null),
      ...msg(0, "B", "T", 584, "127.0.0.1:8976/callback", null),
      note(X.T - 24, 628, "xo waits up to 5 minutes", { anchor: "end", size: 22 }),
    ],
  },
  5: { items: msg(5, "T", "S", 664, "POST /login/browser", "code + verifier") },
  6: { items: msg(6, "S", "C", 728, "/oauth/token", "/oauth/userinfo: who you are") },
  7: { w: 3.2, items: msg(7, "S", "T", 792, "YOUR KEY · ak_…", null) },
  8: { items: [note((X.T + X.S) / 2, 832, "reused if 7+ days are left; else new, for 90 days", { anchor: "middle", size: 23 })] },
};
appendKeyed("login", groups);
