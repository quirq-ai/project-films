// frame: ONE FRAME, 22 BYTES. Each tick the server takes every player's three-byte input
// (scripts/net/server.gd:204-215), waits up to 20 ticks for a late one and then repeats that
// player's last input (server.gd:22, 300-321), adds the drones' moves from its own brain on a
// Recast navmesh (server.gd:315, scripts/ai/brain.gd:27-57) and a flags byte, and sends every
// player the same frame, up to 32 frames a packet (server.gd:364-385, scripts/net/proto.gd:34).
// The frame is 1 + 3 x 4 slots + 3 x 3 drones = 22 bytes (scripts/sim/sim.gd:96-97,
// server.gd:180). Slot names from scripts/sim/arena.gd:16; ENet on UDP 7777 (proto.gd:20,
// server.gd:32, 67).
//
// The frame strip is the accent (on "twenty-two"); the inputs coming in (K-1), the drones'
// moves (K-2) and the frame going out to everyone (K-3) are keyed groups.
//
//   node assets/plates/src/frame.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, arrowHead, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { cells, monitor, rack } from "./glyphs.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

const NAMES = ["EMBER", "TIDE", "MOSS", "DUSK"];
const ROWS = [200, 350, 500, 650];

// ---------------------------------------------------------------- the players, sending (left)
for (let s = 0; s < 4; s++) {
  const m = monitor(150, ROWS[s] - 12, 116);
  main.push(...m.main);
  det.push(...m.det);
  lbl.push(mono(150, m.bottom + 30, `SLOT ${s} · ${NAMES[s]}`, { anchor: "middle", size: 19, ls: 2 }));
}
lbl.push(mono(150, 112, "PLAYERS", { anchor: "middle", size: 20, ls: 4 }));

// ---------------------------------------------------------------- the server (middle)
const RX = 520, RY = 170, RW = 210, RH = 520;
const r = rack(RX, RY, RW, RH, 7);
main.push(...r.main);
det.push(...r.det);
lbl.push(mono(RX + RW / 2, RY - 30, "SERVER", { anchor: "middle", size: 22, ls: 5, weight: 600 }));
lbl.push(mono(RX + RW / 2, RY + RH + 38, "ENET · UDP 7777", { anchor: "middle", size: 19, ls: 2 }));
con.push(centreLine(RX + RW / 2, RY - 12, RX + RW / 2, RY + RH + 12));

// ---------------------------------------------------------------- the frame (right of the server)
const FX = 790, FY = 400, CW = 24, CH = 46;
const strip = [];
let x = FX;
const groupOf = (i) => (i === 0 ? 0 : i <= 12 ? 1 : 2);
const xs = [];
for (let i = 0; i < 22; i++) {
  if (i === 1 || i === 13) x += 12;
  xs.push(x);
  strip.push(rect(x, FY, CW, CH, 3));
  x += CW;
}
const FX1 = x;
det.push(...strip);
// player slots in fours of three, hatched by slot; drones cross-hatched
for (let s = 0; s < 4; s++) for (let k = 0; k < 3; k++) if (k === 0) det.push(hatch(xs[1 + s * 3] + 2, FY + 2, CW - 4, CH - 4, 5, -45));
for (let d = 0; d < 3; d++) det.push(hatch(xs[13 + d * 3] + 2, FY + 2, CW - 4, CH - 4, 5, 45));
// group brackets under the strip
const bracket = (i0, i1, text) => {
  const a = xs[i0], b = xs[i1] + CW, y = FY + CH + 16;
  det.push(path_(`M${P(a, y)}L${P(a, y + 10)}L${P(b, y + 10)}L${P(b, y)}`));
  lbl.push(mono((a + b) / 2, y + 40, text, { anchor: "middle", size: 18, ls: 1.5 }));
};
bracket(0, 0, "FLAGS");
bracket(1, 12, "4 SLOTS × 3");
bracket(13, 21, "3 DRONES × 3");
// slot numbers over the player cells
for (let s = 0; s < 4; s++) lbl.push(mono(xs[1 + s * 3] + CW * 1.5, FY - 14, String(s), { anchor: "middle", size: 17, ls: 0 }));
for (let d = 0; d < 3; d++) lbl.push(mono(xs[13 + d * 3] + CW * 1.5, FY - 14, `D${d + 1}`, { anchor: "middle", size: 17, ls: 0 }));
// the accent: the whole frame and its 22-byte dimension
acc.push(rect(FX - 10, FY - 40, FX1 - FX + 20, CH + 52, 10));
acc.push(path_(`M${P(FX - 10, FY - 82)}L${P(FX - 10, FY - 58)}M${P(FX1 + 10, FY - 82)}L${P(FX1 + 10, FY - 58)}M${P(FX - 10, FY - 70)}L${P(FX1 + 10, FY - 70)}` + arrowHead(FX1 + 10, FY - 70, 0, 9) + arrowHead(FX - 10, FY - 70, Math.PI, 9)));
const accLabel = mono((FX + FX1) / 2, FY - 92, "ONE FRAME · 22 BYTES", { anchor: "middle", size: 24, ls: 4, weight: 600 });
// the server hands the frame on
main.push(path_(`M${P(RX + RW, FY + CH / 2)}L${P(FX - 22, FY + CH / 2)}` + arrowHead(FX - 22, FY + CH / 2, 0, 12)));

// ---------------------------------------------------------------- the drone brain (under the frame)
const BX = 860, BY = 610, BW = 300, BH = 150;
main.push(rect(BX, BY, BW, BH, 10));
// a navmesh: a triangulated floor with a path across it
{
  const pts = [[BX + 24, BY + 30], [BX + 110, BY + 22], [BX + 200, BY + 34], [BX + 276, BY + 28], [BX + 40, BY + 118], [BX + 130, BY + 124], [BX + 214, BY + 112], [BX + 272, BY + 120]];
  const tri = [[0, 1, 4], [1, 5, 4], [1, 2, 5], [2, 6, 5], [2, 3, 6], [3, 7, 6]];
  let d = "";
  for (const t of tri) d += `M${P(...pts[t[0]])}L${P(...pts[t[1]])}L${P(...pts[t[2]])}Z`;
  det.push(path_(d));
  con.push(path_(`M${P(BX + 40, BY + 100)}L${P(BX + 120, BY + 60)}L${P(BX + 205, BY + 82)}L${P(BX + 262, BY + 48)}`));
}
lbl.push(mono(BX + BW / 2, BY + BH + 34, "DRONE BRAIN · RECAST NAVMESH", { anchor: "middle", size: 19, ls: 2 }));

// ---------------------------------------------------------------- the players, receiving (right)
const RXC = 1508;
for (let s = 0; s < 4; s++) {
  const m = monitor(RXC, ROWS[s] - 12, 100);
  main.push(...m.main);
  det.push(...m.det);
  lbl.push(mono(RXC, m.bottom + 28, NAMES[s], { anchor: "middle", size: 18, ls: 2 }));
}
lbl.push(mono(RXC, 112, "EVERYONE", { anchor: "middle", size: 20, ls: 4 }));

writePlate("frame", "One frame: every input for a tick, the drones' moves and a flags byte, 22 bytes, sent to everyone", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const groups = { 0: { w: 2.4, items: [accLabel] } };
// K-1 the inputs come in: a three-byte token on each player's line into the server
{
  const items = [];
  for (let s = 0; s < 4; s++) {
    const y = ROWS[s] - 12;
    items.push(path_(`M${P(218, y)}L${P(RX - 14, y + (FY + CH / 2 - y) * 0.0)}` + arrowHead(RX - 14, y, 0, 12)));
    for (let k = 0; k < 3; k++) items.push(rect(300 + k * 22, y - 13, 20, 26, 3));
  }
  items.push(mono(366, ROWS[0] - 52, "3 B EACH, EVERY TICK", { anchor: "middle", size: 18, ls: 2 }));
  items.push(note(RX + RW / 2, RY + RH + 82, "late by 20 ticks? its last input repeats", { anchor: "middle", size: 25 }));
  groups[1] = { w: 2.4, items };
}
// K-2 the drones' moves: from the brain up into the drone cells
{
  const items = [];
  const tx = (xs[13] + xs[21] + CW) / 2;
  items.push(path_(`M${P(BX + BW / 2 + 60, BY - 8)}Q${P(tx - 20, BY - 60)} ${P(tx, FY + CH + 64)}` + arrowHead(tx, FY + CH + 64, -Math.PI / 2, 12)));
  for (let d = 0; d < 3; d++) items.push(rect(xs[13 + d * 3] - 3, FY - 4, CW * 3 + 6, CH + 8, 6));
  groups[2] = { w: 2.6, items };
}
// K-3 the frame goes out to everyone
{
  const items = [];
  for (let s = 0; s < 4; s++) {
    const y = ROWS[s] - 12;
    items.push(path_(`M${P(FX1 + 16, FY + CH / 2)}Q${P(FX1 + 56, y)} ${P(RXC - 64, y)}` + arrowHead(RXC - 64, y, 0, 12)));
  }
  items.push(note((FX + FX1) / 2, FY - 150, "the same bytes, for every player", { anchor: "middle", size: 26 }));
  items.push(mono(RXC + 52, ROWS[3] + 96, "UP TO 32 FRAMES A PACKET", { anchor: "end", size: 17, ls: 2 }));
  groups[3] = { w: 2.6, items };
}
appendKeyed("frame", groups);
