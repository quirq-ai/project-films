// back: THE WAY BACK (F06). The same three stations as dialout. The node writes a signed
// result and its log (DESIGN.md:44-47); they travel back through the queue to the controller,
// which checks four things before it shows a word (src/controller.js:76-92). The accent is
// the node's seal on the result. Keyed groups: K-back (the two arrows home, on "back"),
// K-checks (the controller's four checks, after "node"), K-x (a cross on the digest check,
// on "refuses"). The bottom of the plate is left clear for the scene's LOCAL RUN inset.
//
//   node assets/plates/src/back.mjs

import { W, H, line, circle, rect, path_, hatch, ticks, writing, register, mono, note, file, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

const Q = { x: 610, y: 110, w: 380, h: 190 };
const L = { x: 160, y: 384, w: 220, h: 128 };
const N = { x: 1230, y: 364, w: 220, h: 170 };
const F = { y: 176, w: 84, h: 110 }; // the result and its log, above the node
const fx = [N.x + 4, N.x + 132];

// ---------------------------------------------------------------- construction
con.push(line(110, 560, 1490, 560));
con.push(ticks(110, 560, 1490, 560, 56, 5, 4, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the queue
main.push(rect(Q.x, Q.y, Q.w, Q.h, 14));
det.push(line(Q.x, Q.y + 44, Q.x + Q.w, Q.y + 44));
for (let i = 0; i < 3; i++) det.push(file(Q.x + 40 + i * 50, Q.y + 68, 38, 50));
for (let i = 0; i < 2; i++) det.push(file(Q.x + 236 + i * 50, Q.y + 68, 38, 50));
lbl.push(mono(Q.x + Q.w / 2, Q.y + 30, "SHARED QUEUE", { anchor: "middle", size: 21, ls: 5 }));
lbl.push(mono(Q.x + 40, Q.y + 158, "JOBS", { size: 15, ls: 3 }));
lbl.push(mono(Q.x + 236, Q.y + 158, "RESULTS", { size: 15, ls: 3 }));

// ---------------------------------------------------------------- the controller
main.push(rect(L.x, L.y, L.w, L.h, 10));
main.push(path_(`M${P(L.x - 24, L.y + L.h + 6)}L${P(L.x + L.w + 24, L.y + L.h + 6)}L${P(L.x + L.w + 40, L.y + L.h + 26)}L${P(L.x - 40, L.y + L.h + 26)}Z`));
det.push(path_(`M${P(L.x + 24, L.y + 32)}L${P(L.x + 40, L.y + 46)}L${P(L.x + 24, L.y + 60)}`));
det.push(writing(L.x + 54, L.y + 46, 130, 3, 22, 7));
lbl.push(mono(L.x + L.w / 2, 606, "CONTROLLER", { anchor: "middle", size: 21, ls: 5 }));
lbl.push(note(L.x + L.w / 2, 640, "alice", { anchor: "middle", size: 23 }));

// ---------------------------------------------------------------- the node, writing a result and its log
main.push(rect(N.x, N.y, N.w, N.h, 14));
det.push(line(N.x, N.y + 40, N.x + N.w, N.y + 40));
det.push(circle(N.x + N.w - 26, N.y + 20, 6));
for (let i = 0; i < 2; i++) det.push(rect(N.x + 24, N.y + 60 + i * 38, 120, 26, 4));
for (let i = 0; i < 4; i++) {
  const x = N.x + 24 + i * 48;
  det.push(rect(x, N.y + 136, 36, 22, 4));
  det.push(hatch(x + 2, N.y + 138, 32, 18, 6, -45));
}
lbl.push(mono(N.x + N.w / 2, 606, "CONTROLLED NODE", { anchor: "middle", size: 21, ls: 5 }));
lbl.push(note(N.x + N.w / 2, 640, "box", { anchor: "middle", size: 23 }));
main.push(file(fx[0], F.y, F.w, F.h));
main.push(file(fx[1], F.y, F.w, F.h));
det.push(writing(fx[0] + 14, F.y + 40, 52, 3, 16, 4));
det.push(writing(fx[1] + 14, F.y + 40, 52, 4, 14, 8));
det.push(path_(`M${P(N.x + N.w / 2, N.y - 6)}L${P(N.x + N.w / 2, F.y + F.h + 18)}` + arrowHead(N.x + N.w / 2, F.y + F.h + 18, -Math.PI / 2, 10)));
lbl.push(mono(fx[0] + F.w / 2, F.y - 16, "RESULT", { anchor: "middle", size: 16, ls: 3 }));
lbl.push(mono(fx[1] + F.w / 2, F.y - 16, "LOG", { anchor: "middle", size: 16, ls: 3 }));
// the seal on the result: the accent
{
  const sx = fx[0] + F.w - 6, sy = F.y + F.h - 10;
  acc.push(circle(sx, sy, 22));
  acc.push(path_(`M${P(sx - 10, sy + 1)}L${P(sx - 3, sy + 8)}L${P(sx + 11, sy - 8)}`));
  lbl.push(mono(fx[0] - 18, F.y + F.h - 26, "SIGNED BY", { anchor: "end", size: 15, ls: 2 }));
  lbl.push(mono(fx[0] - 18, F.y + F.h - 4, "THE NODE", { anchor: "end", size: 15, ls: 2 }));
}

writePlate("back", "The answer comes back through the queue, signed by the node, and the controller checks it", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const groups = {};
{
  const y = 216;
  groups.back = {
    w: 2.6,
    items: [
      path_(`M${P(fx[0] - 14, y)}L${P(Q.x + Q.w + 16, y)}` + arrowHead(Q.x + Q.w + 16, y, Math.PI, 14)),
      path_(`M${P(Q.x - 16, y)}Q${P(L.x + L.w / 2, y)} ${P(L.x + L.w / 2, L.y - 20)}` + arrowHead(L.x + L.w / 2, L.y - 20, Math.PI / 2, 14)),
      mono(Q.x - 130, y - 18, "THE ANSWER", { anchor: "middle", size: 16, ls: 3 }),
    ],
  };
}
{
  const x = 444, y0 = 404, dy = 38;
  const rows = ["SIGNED BY THE NODE'S KEY", "NODE AND ID MATCH", "LOG MATCHES ITS DIGEST", "ANSWERS THE JOB IT SENT"];
  const items = [mono(x, y0 - 30, "THE CONTROLLER CHECKS", { size: 16, ls: 3 })];
  rows.forEach((s, i) => {
    const y = y0 + i * dy;
    items.push(rect(x, y - 15, 20, 20, 4));
    items.push(path_(`M${P(x + 4, y - 5)}L${P(x + 9, y + 1)}L${P(x + 17, y - 11)}`));
    items.push(mono(x + 34, y + 2, s, { size: 17, ls: 2 }));
  });
  groups.checks = { w: 2, items };
  const y = y0 + 2 * dy;
  groups.x = {
    w: 3.2,
    items: [
      path_(`M${P(x - 6, y - 21)}L${P(x + 26, y + 11)}M${P(x + 26, y - 21)}L${P(x - 6, y + 11)}`),
      path_(`M${P(x + 30, y - 5)}L${P(x + 34 + 22 * 12.2, y - 5)}`),
    ],
  };
}
appendKeyed("back", groups);
