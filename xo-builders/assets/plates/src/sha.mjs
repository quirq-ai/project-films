// sha: SAME SHA, SAME SNAPSHOT. The three branches of the second chapter as first-parent
// paths of xo-space, oldest commit on the left, lined up commit for commit. From the saved
// replay (/replays/xo-space.json, read Oct 16, 2026): main's chapter is 12 commits ending at
// 577850b; channels/canary points at 3bb8687, main's 11th; lkgr points at 577850b, main's
// head. The app tags main and lkgr SAME SHA. The rows engrave first; the SAME SHA bracket
// (K-same) and canary's missing last step (K-short) are keyed groups drawn on their words.
//
//   node assets/plates/src/sha.mjs

import { W, H, line, circle, centreLine, register, mono, note, display, writePlate, P, path_ } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

const ROWS = [
  { name: "main", n: 12, y: 330 },
  { name: "channels/canary", n: 11, y: 530 },
  { name: "lkgr", n: 12, y: 730 },
];
const X0 = 420, DX = 78;
const xOf = (i) => X0 + i * DX; // commit i (0 = the oldest of the chapter)
const XH = xOf(11), X11 = xOf(10);

// ---------------------------------------------------------------- construction
con.push(centreLine(X11, 236, X11, 800));
con.push(centreLine(XH, 236, XH, 800));
con.push(line(X0 - 30, 840, XH + 30, 840));
for (let i = 0; i < 12; i++) con.push(line(xOf(i), 834, xOf(i), 846));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the three first-parent paths
for (const r of ROWS) {
  main.push(line(X0 - 30, r.y, xOf(r.n - 1), r.y));
  for (let i = 0; i < r.n - 1; i++) det.push(circle(xOf(i), r.y, 8));
  main.push(circle(xOf(r.n - 1), r.y, 15));
  det.push(circle(xOf(r.n - 1), r.y, 6));
}

// ---------------------------------------------------------------- labels
for (const r of ROWS) {
  lbl.push(display(110, r.y + 14, r.name, { size: r.name.length > 8 ? 34 : 46 }));
  lbl.push(mono(110, r.y + 52, `${r.n} COMMITS`, { size: 17, ls: 3 }));
}
lbl.push(mono(X11, 222, "3bb8687", { anchor: "middle", size: 19, ls: 1 }));
lbl.push(mono(XH, 202, "577850b", { anchor: "middle", size: 19, ls: 1 }));
lbl.push(mono(X0 - 30, 878, "OLDEST", { size: 16, ls: 3 }));
lbl.push(mono(XH + 30, 878, "NEWEST", { anchor: "end", size: 16, ls: 3 }));

// ---------------------------------------------------------------- L-acc: the head each branch points at
acc.push(circle(XH, ROWS[0].y, 24));
acc.push(circle(X11, ROWS[1].y, 24));
acc.push(circle(XH, ROWS[2].y, 24));

writePlate("sha", "Same SHA, same snapshot: three branches lined up commit for commit", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: SAME SHA, one commit short
const bx = XH + 64;
const same = [
  path_(`M${P(XH + 30, ROWS[0].y)}L${P(bx, ROWS[0].y)}L${P(bx, ROWS[2].y)}L${P(XH + 30, ROWS[2].y)}`),
  line(bx, (ROWS[0].y + ROWS[2].y) / 2, bx + 26, (ROWS[0].y + ROWS[2].y) / 2),
  mono(bx + 40, (ROWS[0].y + ROWS[2].y) / 2 - 8, "SAME SHA", { size: 21, ls: 3 }),
  note(bx + 40, (ROWS[0].y + ROWS[2].y) / 2 + 30, "same snapshot", { size: 28 }),
];
// canary's missing step: a dashed ring where main's newest commit would be
let d = "";
for (let k = 0; k < 12; k++) {
  const a0 = (k / 12) * Math.PI * 2, a1 = a0 + (Math.PI * 2) / 24;
  d += `M${P(XH + 15 * Math.cos(a0), ROWS[1].y + 15 * Math.sin(a0))}A15 15 0 0 1 ${P(XH + 15 * Math.cos(a1), ROWS[1].y + 15 * Math.sin(a1))}`;
}
const short = [
  path_(d),
  note(XH + 16, ROWS[1].y + 58, "one commit short", { anchor: "end", size: 28 }),
];
appendKeyed("sha", { same: { w: 2.6, items: same }, short: { w: 2, items: short } });
