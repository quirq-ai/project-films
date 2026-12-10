// input: ONE INPUT, THREE BYTES. What a player sends for one tick (scripts/sim/sim.gd:106-110):
// a buttons byte (DASH 1, BRAKE 2, HOP 4; sim.gd:24-26) and the move direction as two signed
// bytes, -127 to 127, already turned from the camera's view into the arena's own axes
// (scripts/view/controls.gd:40-54). Keys and a gamepad fill the same actions
// (controls.gd:9-15). It is queued for a tick a few ticks ahead, the input delay D, 2 to 15
// ticks, sized from ping and jitter (scripts/net/client.gd:279-286,
// scripts/net/server.gd:23-25, 254-255).
//
// The byte strip is the accent (on "three bytes"); the buttons (K-1), the direction (K-2) and
// the input delay (K-3) are keyed groups the scene draws on their own words.
//
//   node assets/plates/src/input.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, arrowHead, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { cells } from "./glyphs.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(centreLine(600, 571, 1570, 571));

// ---------------------------------------------------------------- the keys (top left)
const KEY = 76;
const key = (x, y, w = KEY, h = KEY) => {
  main.push(rect(x, y, w, h, 10));
  det.push(rect(x + 8, y + 7, w - 16, h - 20, 6));
};
const keys = { W: [232, 140], E: [316, 140], A: [148, 224], S: [232, 224], D: [316, 224] };
for (const [k, [x, y]] of Object.entries(keys)) {
  key(x, y);
  lbl.push(mono(x + KEY / 2, y + KEY / 2 + 6, k, { anchor: "middle", size: 24, ls: 0, weight: 600 }));
}
key(64, 318, 150, KEY);
lbl.push(mono(139, 318 + KEY / 2 + 6, "SHIFT", { anchor: "middle", size: 18, ls: 3 }));
key(232, 318, 300, KEY);
lbl.push(mono(382, 318 + KEY / 2 + 6, "SPACE", { anchor: "middle", size: 18, ls: 3 }));
lbl.push(mono(64, 116, "KEYS OR A GAMEPAD", { size: 20, ls: 3 }));

// ---------------------------------------------------------------- the stick (top right of the keys)
const SX = 1000, SY = 262, SR = 104;
main.push(circle(SX, SY, SR));
det.push(circle(SX, SY, SR * 0.6));
det.push(circle(SX, SY, 6));
con.push(centreLine(SX - SR - 26, SY, SX + SR + 26, SY));
con.push(centreLine(SX, SY - SR - 26, SX, SY + SR + 26));
for (let i = 0; i < 24; i++) {
  const a = (i * Math.PI) / 12, r0 = SR, r1 = SR + (i % 6 === 0 ? 15 : 7);
  det.push(path_(`M${P(SX + Math.cos(a) * r0, SY + Math.sin(a) * r0)}L${P(SX + Math.cos(a) * r1, SY + Math.sin(a) * r1)}`));
}
lbl.push(mono(SX + SR + 34, SY + 7, "X", { size: 22, ls: 0, weight: 600 }));
lbl.push(mono(SX + 12, SY + SR + 44, "Z", { size: 22, ls: 0, weight: 600 }));
lbl.push(mono(SX, 116, "DIRECTION", { anchor: "middle", size: 20, ls: 3 }));

// ---------------------------------------------------------------- the three bytes
const BX = 640, BY = 540, CW = 34, CH = 62, GAP = 40;
const strip = cells(BX, BY, 24, CW, CH, { gapEvery: 8, gap: GAP });
const byteX = (b) => [strip.cellX(b * 8), strip.cellX(b * 8 + 7) + CW];
for (let b = 0; b < 3; b++) {
  const [x0, x1] = byteX(b);
  main.push(rect(x0 - 6, BY - 6, x1 - x0 + 12, CH + 12, 8));
}
det.push(...strip.items);
for (let i = 0; i < 8; i++) {
  const v = 1 << (7 - i);
  lbl.push(mono(strip.cellX(i) + CW / 2, BY + CH / 2 + 6, String(v), { anchor: "middle", size: v >= 100 ? 13 : 15, ls: 0 }));
}
for (const b of [1, 2]) {
  const [x0] = byteX(b);
  det.push(hatch(x0 + 2, BY + 2, CW - 4, CH - 4, 6, -45));
}
const below = BY + CH + 40;
lbl.push(mono((byteX(0)[0] + byteX(0)[1]) / 2, below, "BYTE 0 · BUTTONS", { anchor: "middle", size: 19, ls: 2 }));
lbl.push(mono((byteX(1)[0] + byteX(1)[1]) / 2, below, "BYTE 1 · X, -127 TO 127", { anchor: "middle", size: 19, ls: 0.5 }));
lbl.push(mono((byteX(2)[0] + byteX(2)[1]) / 2, below, "BYTE 2 · Z, -127 TO 127", { anchor: "middle", size: 19, ls: 0.5 }));
// the accent: the strip, bracketed as one input
const SX0 = byteX(0)[0] - 14, SX1 = byteX(2)[1] + 14, BR = below + 24;
acc.push(rect(SX0, BY - 16, SX1 - SX0, CH + 32, 12));
acc.push(path_(`M${P(SX0, BR)}L${P(SX0, BR + 16)}L${P(SX1, BR + 16)}L${P(SX1, BR)}M${P((SX0 + SX1) / 2, BR + 16)}L${P((SX0 + SX1) / 2, BR + 34)}`));
const accLabel = mono((SX0 + SX1) / 2, BR + 66, "3 BYTES A TICK", { anchor: "middle", size: 24, ls: 4, weight: 600 });

writePlate("input", "One input: a buttons byte and a direction, three bytes a tick", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: buttons, direction, delay
const groups = { 0: { w: 2.4, items: [accLabel] } };
// K-1 buttons: a legend over byte 0, each line led down to its bit (top line to the rightmost bit)
{
  const items = [];
  const rows = [["1  DASH · SPACE", 7], ["2  BRAKE · SHIFT", 6], ["4  HOP · E", 5]];
  rows.forEach(([text, cell], j) => {
    const y = 400 + j * 40;
    const cx = strip.cellX(cell) + CW / 2;
    items.push(mono(780, y, text, { anchor: "end", size: 20, ls: 2 }));
    items.push(path_(`M${P(792, y - 6)}L${P(cx, y - 6)}L${P(cx, BY - 22)}` + arrowHead(cx, BY - 22, Math.PI / 2, 9)));
    items.push(rect(strip.cellX(cell) + 4, BY + 4, CW - 8, CH - 8, 3));
  });
  // from SHIFT, SPACE and E to the legend
  items.push(path_(`M${P(534, 356)}Q${P(548, 384)} ${P(566, 390)}` + arrowHead(566, 390, 0.15, 10)));
  groups[1] = { w: 2.4, items };
}
// K-2 direction: W A S D into the stick, its vector, and its two axes down to bytes 1 and 2
{
  const ax = SX + 66, ay = SY - 62;
  const b1 = (byteX(1)[0] + byteX(1)[1]) / 2, b2 = (byteX(2)[0] + byteX(2)[1]) / 2;
  const items = [
    path_(`M${P(402, 262)}L${P(SX - SR - 22, SY)}` + arrowHead(SX - SR - 22, SY, 0, 12)),
    path_(`M${P(SX, SY)}L${P(ax, ay)}` + arrowHead(ax, ay, Math.atan2(ay - SY, ax - SX), 14)),
    path_(`M${P(ax, ay)}L${P(ax, SY)}`),
    path_(`M${P(SX + 40, SY + SR + 8)}Q${P(b1 - 20, BY - 100)} ${P(b1, BY - 22)}` + arrowHead(b1, BY - 22, Math.PI / 2, 12)),
    path_(`M${P(SX + SR + 8, SY + 30)}Q${P(b2 - 10, SY + 80)} ${P(b2, BY - 22)}` + arrowHead(b2, BY - 22, Math.PI / 2, 12)),
    note(SX + SR + 80, SY - 52, "W, A, S, D or a stick,", { size: 27 }),
    note(SX + SR + 80, SY - 20, "turned from the camera's", { size: 27 }),
    note(SX + SR + 80, SY + 12, "view to the arena's axes", { size: 27 }),
  ];
  groups[2] = { w: 2.4, items };
}
// K-3 the input delay: queued for tick t + D
{
  const y = 790, x0 = 120, step = 60;
  const items = [line(x0 - 20, y, x0 + 9 * step + 20, y)];
  for (let i = 0; i <= 9; i++) items.push(path_(`M${P(x0 + i * step, y - 9)}L${P(x0 + i * step, y + 9)}`));
  items.push(circle(x0, y, 9));
  items.push(path_(`M${P(x0 + 8, y - 22)}Q${P(x0 + 1.5 * step, y - 76)} ${P(x0 + 3 * step - 4, y - 20)}` + arrowHead(x0 + 3 * step - 4, y - 20, 1.15, 12)));
  items.push(rect(x0 + 3 * step - 14, y - 14, 28, 28, 4));
  items.push(mono(x0, y + 44, "NOW, t", { anchor: "middle", size: 20, ls: 2 }));
  items.push(mono(x0 + 3 * step, y + 44, "t + D", { anchor: "middle", size: 20, ls: 2, weight: 600 }));
  items.push(mono(x0 + 10 * step, y + 7, "D = 2 TO 15 TICKS, FROM PING AND JITTER", { size: 20, ls: 2 }));
  items.push(note(x0 + 10 * step, y + 46, "sent ahead, so it arrives before its tick runs", { size: 27 }));
  groups[3] = { w: 2.4, items };
}
appendKeyed("input", groups);
