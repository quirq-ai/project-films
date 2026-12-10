// check: FINGERPRINTS, EVERY 30 TICKS. Every 30 ticks (scripts/net/proto.gd:36) each player
// hashes its whole world state with MD5 (scripts/sim/sim.gd:493-525: every body's transform,
// velocity and spin, plus lives, timers and the random state) and reports it to the server
// (scripts/net/client.gd:306-312), which compares it with its own hash for that tick
// (scripts/net/server.gd:236-249, 322-325). A mismatch orders a resync: the server takes a
// snapshot, sends it to every player and loads it itself (server.gd:339-361); each player
// loads it at that tick (client.gd:295-305). The client has a test hook that nudges one core
// by 1 mm (sim.gd:462-467, client.gd:313-315).
//
// The fingerprints at t and t + 30 (K-1), the drifted one at t + 60 (K-2) and the snapshot
// with the matching prints after it (K-3) are keyed groups the scene draws on their words.
//
//   node assets/plates/src/check.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { whorl, packet } from "./glyphs.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

const X0 = 290, X1 = 1530;
const COLS = [430, 730, 1030, 1330];
const LANES = [370, 515, 660];
const NAMES = ["SERVER", "PLAYER", "PLAYER"];
const R = 36;

// ---------------------------------------------------------------- the tick line (top)
const TY = 200;
main.push(line(X0, TY, X1, TY));
det.push(ticks(X0, TY, X1, TY, 40, 7, 5, -1));
COLS.forEach((x, i) => {
  main.push(path_(`M${P(x, TY - 22)}L${P(x, TY + 10)}`));
  lbl.push(mono(x, TY - 36, i === 0 ? "TICK t" : `t + ${i * 30}`, { anchor: "middle", size: 21, ls: 2 }));
});
con.push(path_(`M${P(COLS[0] + 8, TY + 36)}L${P(COLS[1] - 8, TY + 36)}` + arrowHead(COLS[1] - 8, TY + 36, 0, 9) + arrowHead(COLS[0] + 8, TY + 36, Math.PI, 9)));
lbl.push(mono((COLS[0] + COLS[1]) / 2, TY + 68, "30 TICKS · HALF A SECOND", { anchor: "middle", size: 17, ls: 2 }));

// ---------------------------------------------------------------- the lanes
LANES.forEach((y, i) => {
  con.push(centreLine(X0, y, X1, y));
  lbl.push(mono(X0 - 26, y + 7, NAMES[i], { anchor: "end", size: 21, ls: 4, weight: 600 }));
});
for (const x of COLS) con.push(centreLine(x, TY + 96, x, LANES[2] + 52));
// the server's own print is the one the others are checked against
det.push(rect(X0 - 150, LANES[0] - 26, 140, 52, 8));
// what a fingerprint covers
lbl.push(mono(X0 - 150, 836, "FINGERPRINT = MD5 OF THE WHOLE WORLD STATE", { size: 17, ls: 2 }));

writePlate("check", "Fingerprints every 30 ticks: a drifted world is caught and a snapshot puts everyone back in step", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const print = (x, y, o) => whorl(x, y, R, o);
const report = (x, y) => path_(`M${P(x + R + 8, y - 6)}Q${P(x + R + 48, (y + LANES[0]) / 2)} ${P(x + R + 10, LANES[0] + 8)}` + arrowHead(x + R + 10, LANES[0] + 8, Math.PI + 1.0, 9));
const BL = LANES[2] + 86, BN = LANES[2] + 124;
const groups = {};
// K-1 the prints at t and t + 30, each player's reported and matched against the server's
{
  const items = [];
  for (const c of [0, 1]) {
    const x = COLS[c];
    LANES.forEach((y) => items.push(print(x, y, { seed: c })));
    items.push(report(x, LANES[1]), report(x, LANES[2]));
    items.push(mono(x, BL, "MATCH", { anchor: "middle", size: 20, ls: 4, weight: 600 }));
  }
  items.push(note((COLS[0] + COLS[1]) / 2, BN, "reported to the server, checked against its own", { anchor: "middle", size: 26 }));
  groups[1] = { w: 2.2, items };
}
// K-2 at t + 60 one print has drifted: a core 1 mm off
{
  const x = COLS[2];
  const items = [print(x, LANES[0], { seed: 2 }), print(x, LANES[1], { seed: 2 }), print(x, LANES[2], { seed: 2, skew: 0.32 })];
  items.push(circle(x, LANES[2], R + 16));
  items.push(report(x, LANES[1]), report(x, LANES[2]));
  items.push(mono(x, BL, "NO MATCH: 1 MM OFF", { anchor: "middle", size: 20, ls: 2, weight: 600 }));
  items.push(note(x, BN, "a test hook nudges one core", { anchor: "middle", size: 26 }));
  groups[2] = { w: 2.6, items };
}
// K-3 the snapshot: taken by the server, loaded by everyone, and the prints agree again
{
  const sx = (COLS[2] + COLS[3]) / 2 + 6, sy = LANES[0];
  const items = [...packet(sx, sy, 84, 58)];
  items.push(mono(sx, sy - 50, "SNAPSHOT", { anchor: "middle", size: 19, ls: 4, weight: 600 }));
  for (const y of [LANES[1], LANES[2]]) items.push(path_(`M${P(sx, sy + 34)}Q${P(sx + 4, (sy + y) / 2)} ${P(COLS[3] - R - 14, y)}` + arrowHead(COLS[3] - R - 14, y, 0.3, 10)));
  items.push(path_(`M${P(sx + 46, sy)}L${P(COLS[3] - R - 12, sy)}` + arrowHead(COLS[3] - R - 12, sy, 0, 10)));
  for (const y of LANES) items.push(print(COLS[3], y, { seed: 3 }));
  items.push(mono(COLS[3] - 122, BL, "LOADED BY ALL", { size: 20, ls: 3, weight: 600 }));
  items.push(note(COLS[3] - 122, BN, "every body's place, speed, spin", { size: 26 }));
  groups[3] = { w: 2.6, items };
}
appendKeyed("check", groups);
