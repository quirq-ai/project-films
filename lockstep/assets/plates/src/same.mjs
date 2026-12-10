// same: SAME FRAME, SAME WORLD. The server steps the frame through its own copy of the game
// (scripts/net/server.gd:322-328) and so does every player (scripts/net/client.gd:289-321):
// the same scripts/sim/sim.gd, with the physics engine set to Jolt Physics in the exported
// project settings, at 60 ticks a second (sim.gd:20, scripts/net/proto.gd:37). The arena in
// each machine is drawn in plan from scripts/sim/arena.gd; the bodies on it are an example
// state, the same in all three.
//
// The equals signs and the SAME WORLD bracket are the accent (on "world"); the frame going
// into each machine (K-1), the server ring (K-2) and the Jolt chips (K-3) are keyed groups.
// The lower left stays empty for the scene's caption block.
//
//   node assets/plates/src/same.mjs

import { W, H, line, circle, rect, path_, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { arenaPlan } from "./glyphs.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the frame (top)
const FX = 856, FY = 140, CW = 16, CH = 30;
let x = FX;
for (let i = 0; i < 22; i++) {
  if (i === 1 || i === 13) x += 6;
  det.push(rect(x, FY, CW, CH, 2));
  x += CW;
}
const FX1 = x;
main.push(rect(FX - 8, FY - 8, FX1 - FX + 16, CH + 16, 6));
lbl.push(mono(FX - 26, FY + 22, "FRAME, TICK t", { anchor: "end", size: 19, ls: 2 }));
lbl.push(mono(FX1 + 24, FY + 22, "22 B", { size: 19, ls: 2 }));

// ---------------------------------------------------------------- three machines
const MX = [590, 920, 1250], MW = 300, MY = 250, MH = 404;
const NAMES = ["SERVER", "PLAYER", "PLAYER"];
const bodies = [
  { kind: "roller", x: -5.5, z: 6.5 }, { kind: "roller", x: 7.5, z: -8.5 },
  { kind: "core", x: -1.5, z: 1.2 }, { kind: "core", x: 2.4, z: -1.8 }, { kind: "core", x: 9.5, z: 9.0 }, { kind: "core", x: -10.5, z: -4.5 },
  { kind: "drone", x: 1.5, z: 10.5 }, { kind: "drone", x: -8.5, z: 9.5 }, { kind: "drone", x: 11.0, z: -2.0 },
];
const plans = [];
for (let m = 0; m < 3; m++) {
  const x0 = MX[m];
  main.push(rect(x0, MY, MW, MH, 12));
  det.push(line(x0, MY + 46, x0 + MW, MY + 46));
  lbl.push(mono(x0 + 20, MY + 30, NAMES[m], { size: 20, ls: 4, weight: 600 }));
  for (const dx of [MW - 52, MW - 36, MW - 20]) det.push(circle(x0 + dx, MY + 23, 4));
  const plan = arenaPlan(x0 + MW / 2, MY + 46 + 158, 250, { active: [0, 1], bodies });
  con.push(...plan.con);
  main.push(...plan.main);
  det.push(...plan.det, ...plan.bod);
  plans.push(plan);
  lbl.push(mono(x0 + MW / 2, MY + MH + 34, "t  →  t + 1", { anchor: "middle", size: 19, ls: 2 }));
}
lbl.push(mono(MX[1] + MW / 2, MY + MH + 64, "EXAMPLE STATE", { anchor: "middle", size: 15, ls: 3 }));

// ---------------------------------------------------------------- the accent: the same world
for (const m of [0, 1]) {
  const cx = MX[m] + MW + (MX[m + 1] - MX[m] - MW) / 2, cy = MY + MH / 2 + 20;
  acc.push(path_(`M${P(cx - 13, cy - 7)}L${P(cx + 13, cy - 7)}M${P(cx - 13, cy + 7)}L${P(cx + 13, cy + 7)}`));
}
const BY = MY + MH + 84;
acc.push(path_(`M${P(MX[0], BY)}L${P(MX[0], BY + 16)}L${P(MX[2] + MW, BY + 16)}L${P(MX[2] + MW, BY)}M${P(MX[1] + MW / 2, BY + 16)}L${P(MX[1] + MW / 2, BY + 32)}`));
const accLabel = mono(MX[1] + MW / 2, BY + 64, "SAME FRAME IN, SAME WORLD OUT", { anchor: "middle", size: 22, ls: 4, weight: 600 });

writePlate("same", "Same frame, same world: the server and every player step the same physics", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const groups = { 0: { w: 2.4, items: [accLabel] } };
// K-1 the frame goes into each machine
{
  const items = [];
  for (let m = 0; m < 3; m++) {
    const tx = MX[m] + MW / 2;
    items.push(path_(`M${P((FX + FX1) / 2, FY + CH + 10)}Q${P(tx, FY + CH + 20)} ${P(tx, MY - 12)}` + arrowHead(tx, MY - 12, Math.PI / 2, 12)));
  }
  groups[1] = { w: 2.4, items };
}
// K-2 the server is one of them
{
  const items = [rect(MX[0] - 12, MY - 12, MW + 24, MH + 24, 18), path_(`M${P(MX[0] - 14, MY + 150)}L${P(MX[0] - 60, MY + 150)}`), note(MX[0] - 72, MY + 158, "the server too", { anchor: "end", size: 27 })];
  groups[2] = { w: 2.6, items };
}
// K-3 Jolt Physics in every machine, sixty ticks a second
{
  const items = [];
  for (let m = 0; m < 3; m++) {
    const cx = MX[m] + MW / 2, y = MY + MH - 16;
    items.push(rect(cx - 104, y - 22, 208, 30, 6));
    items.push(mono(cx, y - 1, "JOLT · 60 TICKS/S", { anchor: "middle", size: 16, ls: 2 }));
  }
  groups[3] = { w: 2.2, items };
}
appendKeyed("same", groups);
