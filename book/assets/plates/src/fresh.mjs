// fresh: THE PAUSE. A three-hour dial since the agent last published. Book offers times while
// the last publish is at most staleMinutes old (150 by default, src/config.js:20,
// src/booking.js:67-72); after that slots() returns nothing (src/booking.js:86). The dial
// fills the plate's left half; the scene mounts the real paused page on the right.
// The accent (the 150 minute arc and the hand) is drawn by the scene on "quiet" and
// "minutes"; K-paused names the stop.
//
//   node assets/plates/src/fresh.mjs

import { W, H, line, circle, path_, P, centreLine, hatchCircle, register, mono, note, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const CX = 400, CY = 452, R = 270;
const ang = (m) => ((-90 + m * 2) * Math.PI) / 180; // 180 minutes to the turn, 0 at the top
const at = (m, r) => [CX + r * Math.cos(ang(m)), CY + r * Math.sin(ang(m))];

// ---------------------------------------------------------------- construction
con.push(circle(CX, CY, R + 34));
con.push(circle(CX, CY, 150));
con.push(centreLine(CX - R - 60, CY, CX + R + 60, CY));
con.push(centreLine(CX, CY - R - 60, CX, CY + R + 60));
for (const [px, py] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(px, py, 14));

// ---------------------------------------------------------------- the dial
main.push(circle(CX, CY, R));
for (let m = 0; m < 180; m += 30) {
  const [a, b] = at(m, R - 34), [c, d] = at(m, R);
  main.push(path_(`M${P(a, b)}L${P(c, d)}`));
}
for (let m = 0; m < 180; m += 5) {
  if (m % 30 === 0) continue;
  const [a, b] = at(m, R - (m % 10 === 0 ? 20 : 11)), [c, d] = at(m, R);
  det.push(path_(`M${P(a, b)}L${P(c, d)}`));
}
det.push(circle(CX, CY, 18));
det.push(hatchCircle(CX, CY, 18, 5, -45));
// the stretch past the limit: still on the dial, never reached while the agent runs
for (let m = 152; m < 180; m += 4) {
  const [a, b] = at(m, R - 52), [c, d] = at(m + 2, R - 52);
  det.push(path_(`M${P(a, b)}L${P(c, d)}`));
}

// ---------------------------------------------------------------- labels
for (let m = 0; m < 180; m += 30) {
  const [lx, ly] = at(m, R + 64);
  lbl.push(mono(lx, ly + 8, String(m), { anchor: "middle", size: 24, ls: 1 }));
}
lbl.push(mono(CX, CY + 62, "MINUTES SINCE", { anchor: "middle", size: 17, ls: 3 }));
lbl.push(mono(CX, CY + 88, "THE LAST PUBLISH", { anchor: "middle", size: 17, ls: 3 }));
lbl.push(note(CX, CY + R + 104, "staleMinutes, 150 by default", { anchor: "middle", size: 26 }));

writePlate("fresh", "The pause: 150 minutes without a publish, then nothing is offered", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: the accent and the stop
const A0 = at(0, R - 52), A1 = at(150, R - 52);
const arc = path_(`M${P(...A0)}A${R - 52} ${R - 52} 0 1 1 ${P(...A1)}`);
const [hx, hy] = at(150, R - 70);
const hand = path_(`M${P(CX, CY)}L${P(hx, hy)}`);
const [sx, sy] = at(150, R + 14), [ex, ey] = at(150, R - 12);
const stop = path_(`M${P(sx, sy)}L${P(ex, ey)}`);
appendKeyed("fresh", {
  arc: { w: 4, items: [arc] },
  hand: { w: 3.4, items: [hand, stop] },
  paused: { w: 1.4, items: [mono(150, 196, "PAUSED", { anchor: "middle", size: 24, ls: 4, weight: 600 }), mono(150, 224, "NOTHING OFFERED", { anchor: "middle", size: 16, ls: 2 })] },
});
