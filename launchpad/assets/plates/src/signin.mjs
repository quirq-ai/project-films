// signin: XO SIGNS YOU IN. `xo-launchpad auth login` as a sequence plate (cli.py:542-571,
// auth.py:1-19, client.py:70-140; FACTS.md, F08): four lifelines (xo-launchpad, the xo CLI,
// xo's credentials file, the Launchpad API) and four keyed groups. K-1 the hand-off
// (`xo login xo --timeout 30`, the real dry run) and xo saving its key; K-2 the read (read
// only: a regular file, private, yours); K-3 the check (GET /launchpad/apps); K-4, the accent,
// the one thing xo-launchpad saves: the approved address in its settings file.
//
//   node assets/plates/src/signin.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, writing, register, mono, note, file, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const X = { T: 230, X: 600, F: 970, A: 1340 };
const TOP = 300, BOT = 670;

// ---------------------------------------------------------------- construction
for (const x of Object.values(X)) con.push(centreLine(x, TOP, x, BOT));
con.push(line(110, 288, 1490, 288));
con.push(ticks(110, 288, 1490, 288, 46, 5, 5, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the four heads
// a terminal with a prompt (xo-launchpad, then xo)
function terminal(x, seed) {
  main.push(rect(x - 76, 104, 152, 100, 9));
  main.push(line(x - 76, 128, x + 76, 128));
  for (const dx of [-62, -50, -38]) det.push(circle(x + dx, 116, 3.6));
  det.push(path_(`M${P(x - 54, 148)}L${P(x - 40, 160)}L${P(x - 54, 172)}`));
  det.push(line(x - 30, 174, x - 6, 174));
  det.push(writing(x - 54, 190, 96, 1, 0, seed));
}
terminal(X.T, 5);
terminal(X.X, 9);
// xo's credentials file: a page of writing
main.push(file(X.F - 44, 100, 88, 108));
det.push(writing(X.F - 30, 140, 58, 4, 15, 3));
// the Launchpad API: two stacked units
{
  const x = X.A;
  main.push(rect(x - 72, 104, 144, 44, 7));
  main.push(rect(x - 72, 158, 144, 44, 7));
  for (const y of [126, 180]) {
    det.push(circle(x - 50, y, 4.5));
    det.push(line(x - 30, y, x + 50, y));
  }
}
lbl.push(mono(X.T, 244, "xo-launchpad", { anchor: "middle", size: 23, ls: 1, weight: 500 }));
lbl.push(note(X.T, 274, "auth login", { anchor: "middle", size: 22 }));
lbl.push(mono(X.X, 244, "xo", { anchor: "middle", size: 23, ls: 1, weight: 500 }));
lbl.push(note(X.X, 274, "XO owns the sign-in", { anchor: "middle", size: 22 }));
lbl.push(mono(X.F, 244, "~/.config/xo/credentials", { anchor: "middle", size: 20, ls: 0.5, weight: 500 }));
lbl.push(note(X.F, 274, "the key xo saves", { anchor: "middle", size: 22 }));
lbl.push(mono(X.A, 244, "LAUNCHPAD API", { anchor: "middle", size: 23, ls: 4, weight: 500 }));
lbl.push(note(X.A, 274, "launchpad-beta-api.xo.builders", { anchor: "middle", size: 22 }));

writePlate("signin", "auth login: xo signs you in; xo-launchpad reads the key, checks it and saves only the address", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the keyed groups
// An arrow from x1 to x2 at y; a numbered circle on lifeline `at` (n > 0); a label centred at lx.
function msg(n, x1, x2, y, label, lx, sub, at = x1) {
  const dir = Math.sign(x2 - x1);
  const a = x1 + dir * (n && at === x1 ? 30 : 8), b = x2 - dir * (n && at === x2 ? 30 : 10);
  const items = [path_(`M${P(a, y)}L${P(b, y)}` + arrowHead(b, y, dir > 0 ? 0 : Math.PI, 13))];
  if (n) {
    items.unshift(circle(at, y, 17));
    items.push(mono(at, y + 6.5, String(n), { anchor: "middle", size: 18, ls: 0, weight: 600 }));
  }
  if (label) items.push(mono(lx, y - 15, label, { anchor: "middle", size: 21, ls: 0.8 }));
  if (sub) items.push(note(lx, y + 34, sub, { anchor: "middle", size: 22 }));
  return items;
}

// the settings file, under xo-launchpad
const SF = { x: X.T - 44, y: 718, w: 88, h: 104 };
const settings = [
  path_(`M${P(X.T, BOT + 6)}L${P(X.T, SF.y - 10)}` + arrowHead(X.T, SF.y - 10, Math.PI / 2, 12)),
  file(SF.x, SF.y, SF.w, SF.h),
  mono(X.T + 80, 744, "~/.config/xo-launchpad/config.json", { size: 20, ls: 0.5 }),
  mono(X.T + 80, 784, '{"url": "https://launchpad-beta-api.xo.builders"}', { size: 22, ls: 0.3, weight: 600 }),
  note(X.T + 80, 820, "the address only: the key stays in xo's file", { size: 23 }),
];

const groups = {
  1: {
    items: [
      ...msg(1, X.T, X.X, 346, "xo login xo --timeout 30", (X.T + X.X) / 2 + 10),
      ...msg(0, X.X, X.F, 414, "XO SAVES YOUR KEY", (X.X + X.F) / 2, "ak_…"),
    ],
  },
  2: { items: msg(2, X.F, X.T, 506, "READ, NEVER WRITTEN", (X.X + X.F) / 2, "a regular file, private, yours", X.T) },
  3: {
    items: [
      ...msg(3, X.T, X.A, 596, "GET /launchpad/apps", (X.F + X.A) / 2 - 40),
      ...msg(0, X.A, X.T, 656, "ACCEPTED", (X.F + X.A) / 2 - 40),
    ],
  },
  4: { w: 3.2, items: settings },
};
appendKeyed("signin", groups);
