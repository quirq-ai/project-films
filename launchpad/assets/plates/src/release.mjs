// release: ONE RELEASE. `app deploy APP --tag latest --wait` as a sequence plate (cli.py:452-476,
// wait_release at cli.py:344-357; FACTS.md, F05): two lifelines (xo-launchpad on this machine,
// the Launchpad API) and six keyed groups. K-1 the deploy POST and the release id it returns;
// K-2 the loop, every 2 s (--interval), of GET …/status; K-3 to K-6 the four ways the wait
// ends: READY (the accent, exit 0), FAILED, REPLACED, TIMED OUT (600 s, --wait-timeout).
//
//   node assets/plates/src/release.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, writing, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const X = { T: 330, A: 1270 };
const TOP = 300, BOT = 640;

// ---------------------------------------------------------------- construction
for (const x of Object.values(X)) con.push(centreLine(x, TOP, x, BOT));
con.push(line(110, 288, 1490, 288));
con.push(ticks(110, 288, 1490, 288, 46, 5, 5, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the two heads
// xo-launchpad: a terminal with a prompt
{
  const x = X.T;
  main.push(rect(x - 76, 104, 152, 100, 9));
  main.push(line(x - 76, 128, x + 76, 128));
  for (const dx of [-62, -50, -38]) det.push(circle(x + dx, 116, 3.6));
  det.push(path_(`M${P(x - 54, 148)}L${P(x - 40, 160)}L${P(x - 54, 172)}`));
  det.push(line(x - 30, 174, x - 6, 174));
  det.push(writing(x - 54, 190, 96, 1, 0, 5));
}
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
lbl.push(note(X.T, 274, "app deploy my-app --wait", { anchor: "middle", size: 22 }));
lbl.push(mono(X.A, 244, "LAUNCHPAD API", { anchor: "middle", size: 23, ls: 4, weight: 500 }));
lbl.push(note(X.A, 274, "launchpad-beta-api.xo.builders", { anchor: "middle", size: 22 }));

writePlate("release", "One release: app deploy --wait follows the release it started", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the keyed groups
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

// the loop frame, with its tab
const LF = { x: 150, y: 462, w: 1300, h: 182 };
const loop = [
  rect(LF.x, LF.y, LF.w, LF.h, 6),
  path_(`M${P(LF.x, LF.y + 38)}L${P(LF.x + 138, LF.y + 38)}L${P(LF.x + 156, LF.y + 20)}L${P(LF.x + 156, LF.y)}`),
  mono(LF.x + 14, LF.y + 27, "EVERY 2 s", { size: 18, ls: 2, weight: 600 }),
  ...msg(2, "T", "A", 530, "GET /launchpad/apps/{id}/status", null),
  ...msg(0, "A", "T", 600, "release id · app status · rollout status", null),
];

// the four ends of the wait, each with an arrow down from the loop
const BOX = { y: 690, w: 320, h: 148 };
const CX = [245, 615, 985, 1355];
function end(i, title, l1, l2, code) {
  const cx = CX[i];
  return [
    path_(`M${P(cx, LF.y + LF.h + 6)}L${P(cx, BOX.y - 8)}` + arrowHead(cx, BOX.y - 8, Math.PI / 2, 12)),
    rect(cx - BOX.w / 2, BOX.y, BOX.w, BOX.h, 10),
    mono(cx, BOX.y + 36, title, { anchor: "middle", size: 24, ls: 3, weight: 600 }),
    note(cx, BOX.y + 72, l1, { anchor: "middle", size: 22 }),
    note(cx, BOX.y + 100, l2, { anchor: "middle", size: 22 }),
    mono(cx, BOX.y + 134, code, { anchor: "middle", size: 20, ls: 1 }),
  ];
}

const groups = {
  1: {
    items: [
      ...msg(1, "T", "A", 330, "POST /launchpad/apps/{id}/deploy", '{"tag": "latest"}'),
      ...msg(0, "A", "T", 424, "A NEW RELEASE, WITH ITS ID", null),
    ],
  },
  2: { items: loop },
  3: { w: 3.2, items: end(0, "READY", "app running,", "rollout ready", "exit 0") },
  4: { items: end(1, "FAILED", "failed, timeout, superseded", "or stopped: it says why", "exit 1") },
  5: { items: end(2, "REPLACED", "another release", "took its place", "exit 1") },
  6: { items: end(3, "TIMED OUT", "after 600 s; the deploy", "continues on the server", "exit 1") },
};
appendKeyed("release", groups);
