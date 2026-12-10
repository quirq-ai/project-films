// backoff: STARTED AGAIN. The supervisor's restart rule (executor.mjs:56-65) as a bar chart of
// the waits it really made in LOCAL RUN A (FACTS.md "Local runs"): the stand-in for exec-server
// exited at once every time, and the supervisor waited 3, 6, 12, 24, 30 and 30 s before
// starting it again (the times under the bars are the restarts in the executor's own log).
// The seventh wait was cut short when the run was stopped at 22:46:21. Each exit (x) and
// each bar is a keyed group the scene draws on the number the narrator says; the cap at
// 30 s is the accent.
//
//   node assets/plates/src/backoff.mjs

import { W, H, line, rect, path_, centreLine, hatch, ticks, register, mono, note, display, writePlate, P } from "./lib.mjs";
import { appendKeyed, dashed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const X0 = 200, X1 = 1460, BASE = 740, PX = 15; // 15 px a second
const Y = (s) => BASE - s * PX;

// ---------------------------------------------------------------- construction
for (const s of [6, 12, 18, 24]) con.push(centreLine(X0 + 6, Y(s), X1 - 10, Y(s), [10, 8]));
con.push(ticks(X0, BASE, X0, Y(30), 10, 7, 2, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- axes
main.push(line(X0, BASE, X1, BASE));
main.push(line(X0, BASE, X0, Y(30) - 30));
for (const s of [0, 6, 12, 18, 24, 30]) lbl.push(mono(X0 - 18, Y(s) + 6, String(s), { anchor: "end", size: 16, ls: 0 }));
lbl.push(mono(X0, Y(30) - 44, "SECONDS", { anchor: "middle", size: 14, ls: 3 }));

// the rule, from the code
lbl.push(mono(X0, 150, "Math.min(30000, 3000 * 2 ** Math.min(restarts, 4))", { size: 22, ls: 0 }));
lbl.push(note(X0, 188, "executor.mjs:62, the wait in milliseconds before each restart", { size: 21 }));
det.push(path_(`M${P(1186, 140)}L${P(1200, 154)}M${P(1186, 154)}L${P(1200, 140)}`));
lbl.push(mono(1214, 153, "exec-server exited (1)", { size: 16, ls: 0 }));
lbl.push(note(1186, 188, "times: the executor's own log, UTC", { size: 19 }));

writePlate("backoff", "Started again: the waits before each restart in a local run, doubling to a cap of 30 s", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the waits (keyed)
const WAITS = [
  [3, "22:44:20"],
  [6, "22:44:26"],
  [12, "22:44:38"],
  [24, "22:45:02"],
  [30, "22:45:32"],
  [30, "22:46:02"],
  [30, null], // stopped at 22:46:21, 19 s into this wait
];
const BW = 120, STEP = 172, BX = (i) => 262 + i * STEP;
const groups = {};
WAITS.forEach(([s, t], i) => {
  const x = BX(i), top = Y(s), cx = x + BW / 2, n = i + 1;
  groups["x" + n] = { w: 2.6, items: [path_(`M${P(x - 9, BASE - 9)}L${P(x + 9, BASE + 9)}M${P(x - 9, BASE + 9)}L${P(x + 9, BASE - 9)}`)] };
  const items = [];
  if (t) {
    items.push(path_(`M${P(x, BASE)}L${P(x, top)}L${P(x + BW, top)}L${P(x + BW, BASE)}`));
    items.push(hatch(x + 3, top + 3, BW - 6, s * PX - 4, 9, -45));
    items.push(display(cx, top - 16, `${s} s`, { anchor: "middle", size: 44 }));
    items.push(mono(cx, BASE + 34, `RESTART ${n}`, { anchor: "middle", size: 14, ls: 2 }));
    items.push(mono(cx, BASE + 62, t, { anchor: "middle", size: 18, ls: 0 }));
  } else {
    items.push(dashed(x, BASE, x, top, 10, 8));
    items.push(dashed(x, top, x + BW, top, 10, 8));
    items.push(dashed(x + BW, top, x + BW, BASE, 10, 8));
    items.push(hatch(x + 3, Y(19) + 3, BW - 6, 19 * PX - 4, 9, -45));
    items.push(line(x, Y(19), x + BW, Y(19)));
    items.push(note(cx, Y(19) - 14, "stopped", { anchor: "middle", size: 22 }));
    items.push(mono(cx, BASE + 34, "RUN STOPPED", { anchor: "middle", size: 14, ls: 2 }));
    items.push(mono(cx, BASE + 62, "22:46:21", { anchor: "middle", size: 18, ls: 0 }));
  }
  groups[String(n)] = { w: 2.4, items };
});
// the cap: never more than 30 s (accent)
groups.cap = {
  w: 3.2,
  items: [dashed(X0, Y(30), X1 - 10, Y(30), 18, 10), mono(X0 + 18, Y(30) - 14, "CAP · 30 s", { size: 18, ls: 3 })],
};
appendKeyed("backoff", groups);
