// street: half past five, outside. Left, your workspace, still lit. In the middle a street clock.
// Right, the office and the person going home. Under the ground, very large, the one cell that
// decides when the workspace stops, and a ruler of the day with "now" and "stop" on it (the scene
// draws the digits, the hands and the two marks).
//
//   node assets/plates/src/street.mjs

import { line, path_, rect, mono, circle, hatch, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { space, filled, SHEET, PAPER, container, dial, sitting, BOX } from "./parts.mjs";
import { G, BX, CLK, WIRE, OFFICE, WALK, ROWY, RUL } from "./street-geo.mjs";

const K = {};
const add = (key, w, items) => { K[key] = { w, items }; };

// ---------------------------------------------------------------- the street
add("ground", 2, [line(112, G, 1808, G)]);
let t = "";
for (let x = 116; x < 1800; x += 14) if (x < 228 || x > 252) t += `M${x + 9},${G + 2}L${x},${G + 12}`;
add("groundd", 1, [path_(t)]);
const star = (x, y, s) => path_(`M${x - s},${y}H${x + s}M${x},${y - s}V${y + s}`);
add("stars", 1.3, [[498, 238, 5], [566, 330, 4], [640, 214, 6], [716, 286, 4], [770, 224, 5], [1048, 268, 5], [1112, 300, 4], [1152, 238, 6], [1640, 232, 5], [1724, 300, 4], [1782, 238, 5], [1612, 320, 4]].map((s) => star(...s)));

// ---------------------------------------------------------------- your workspace, and its disk
const b = container(BX, G), [wx, wy, ww, wh] = BOX.win;
add("box", 2.1, b.main); add("boxd", 1, b.det); add("win", 2, b.win); add("eye", 1.8, b.eye);
add("winfill", 0, [`<rect x="${BX + wx + 5}" y="${G + wy + 5}" width="${ww - 10}" height="${wh - 10}" rx="3" stroke="none" fill="currentColor" class="tint"/>`]);
add("prompt", 1, [mono(BX + wx + 14, G + wy + 42, ">_", { size: 30, ls: 0, weight: 600 })]);
const D = { x: 240, y: 560, rx: 62, ry: 13, h: 80 };
add("disk", 1.9, [
  path_(`M${D.x - 5},${G + 2}V${D.y - D.ry + 1}M${D.x + 5},${G + 2}V${D.y - D.ry + 1}`),
  filled(path_(`M${D.x - D.rx},${D.y}V${D.y + D.h}A${D.rx},${D.ry} 0 0 0 ${D.x + D.rx},${D.y + D.h}V${D.y}`), PAPER),
  filled(`<ellipse cx="${D.x}" cy="${D.y}" rx="${D.rx}" ry="${D.ry}"/>`, PAPER),
]);
add("diskd", 1, [path_(`M${D.x - D.rx},${D.y + D.h / 3}A${D.rx},${D.ry} 0 0 0 ${D.x + D.rx},${D.y + D.h / 3}M${D.x - D.rx},${D.y + (2 * D.h) / 3}A${D.rx},${D.ry} 0 0 0 ${D.x + D.rx},${D.y + (2 * D.h) / 3}`)]);
// where a clock would hang: an empty ring
const R = [BX + 231, G - 82, 25];
let ring = "";
for (let i = 0; i < 12; i++) { const a0 = (i / 12) * Math.PI * 2, a1 = a0 + 0.3; ring += `M${P(R[0] + Math.sin(a0) * R[2], R[1] - Math.cos(a0) * R[2])}A${R[2]},${R[2]} 0 0 1 ${P(R[0] + Math.sin(a1) * R[2], R[1] - Math.cos(a1) * R[2])}`; }
add("ring", 2.6, [filled(circle(R[0], R[1], R[2] + 5), PAPER).replace("<circle", '<circle stroke="none"'), path_(ring)]);
add("lead", 1.6, [path_(`M${R[0] + R[2] + 6},${R[1]}H${R[0] + 118}`)]);

// ---------------------------------------------------------------- the street clock
const { x: cx, y: cy, r } = CLK, d = dial(cx, cy, r);
add("clock", 2.1, [
  path_(`M${cx - 6},${G - 14}V${cy + r + 8}M${cx + 6},${G - 14}V${cy + r + 8}`),
  filled(rect(cx - 22, G - 14, 44, 14, 2), PAPER), path_(`M${cx - 15},${G - 14}L${cx - 6},${G - 34}M${cx + 15},${G - 14}L${cx + 6},${G - 34}`),
  filled(circle(cx, cy, r + 8), PAPER), ...d.ring,
  path_(`M${cx - 16},${cy - r - 8}Q${cx},${cy - r - 24} ${cx + 16},${cy - r - 8}`), path_(`M${cx},${cy - r - 16}V${cy - r - 27}`),
]);
add("clockd", 1.2, [...d.ticks, ...d.minutes]);

// ---------------------------------------------------------------- the wire between you
add("wire0", 1.6, [path_(Array.from({ length: Math.floor((WIRE.x1 - WIRE.x0) / 13) }, (_, i) => `M${WIRE.x0 + i * 13},${WIRE.y}h7`).join(""))]);
add("wire1", 3, [path_(`M${WIRE.x0},${WIRE.y}H${WIRE.x1}`)]);

// ---------------------------------------------------------------- the office
const O = OFFICE, [ox, oy, ow, oh] = O.win, [qx, qy, qw, qh] = O.door;
add("office", 2.1, [
  path_(`M${O.x},${G}V${O.top}H${O.x + O.w}V${G}`), path_(`M${O.x - 10},${O.top}V${O.top - 11}H${O.x + O.w + 10}V${O.top}H${O.x - 10}`),
  rect(ox, oy, ow, oh, 2), path_(`M${ox - 8},${oy + oh + 1}H${ox + ow + 8}V${oy + oh + 8}H${ox - 8}V${oy + oh + 1}`),
  path_(`M${qx},${G}V${qy}H${qx + qw}V${G}`), path_(`M${qx - 9},${G}V${qy - 9}H${qx + qw + 9}V${G}`),
]);
const brick = [];
[[1204, 262], [1300, 256], [1380, 284], [1502, 268], [1204, 446], [1330, 462]].forEach(([x, y]) => brick.push(path_(`M${x},${y}h26M${x - 8},${y + 10}h18M${x + 16},${y + 10}h16`)));
[[1540, 352], [1538, 424]].forEach(([x, y]) => brick.push(path_(`M${x},${y}h16M${x + 4},${y + 10}h12`)));
add("officed", 1, [...brick, path_(`M${O.x},${O.top + 10}H${O.x + O.w}`), path_(`M${ox + ow / 2 + 30},${oy}V${oy + oh}`)]);
// the open door, its light on the pavement
add("doorfill", 0, [`<path d="M${qx},${qy}H${qx + qw}V${G}H${qx}Z" stroke="none" fill="currentColor" class="tint"/>`, `<path d="M${qx},${G + 1}H${qx + qw}L${qx + qw + 120},${G + 13}H${qx + 10}Z" stroke="none" fill="currentColor" class="tint"/>`]);
add("leaf", 1.9, [filled(path_(`M${qx},${qy}L${qx - 30},${qy - 8}V${G + 6}L${qx},${G}Z`), PAPER), circle(qx - 24, qy + 92, 2.6)]);
// you at your desk, in the window
add("room", 0, [`<rect x="${ox}" y="${oy}" width="${ow}" height="${oh}" stroke="none" fill="currentColor" class="tint"/>`]);
const s = sitting(ox + 26, oy + oh, 0.72);
add("desk", 1.7, [...s.main, ...s.desk, ...s.laptop]); add("deskd", 1, s.det);

// ---------------------------------------------------------------- you, going home
const w = space(0, 0, 1);
const body = [
  filled(w.path("M-10 -133C-17 -118 -19 -92 -17 -58H16C18 -92 15 -118 9 -133C5 -137 -6 -137 -10 -133Z")),
  filled(w.circle(2, -151, 14.5)),
  filled(w.path("M6 -70H34V-49H6Z")), w.path("M13 -70V-76H27V-70"),
  filled(w.path("M-5 -126C1 -129 6 -123 7 -116L13 -94L23 -78L16 -73L4 -90L-7 -113C-9 -119 -9 -124 -5 -126Z")),
];
const bodyd = [w.path("M-12 -153C-13 -166 -3 -170 5 -168C14 -167 18 -160 16 -154C10 -156 7 -159 4 -163C-1 -159 -6 -157 -12 -153Z"), w.path("M-17 -66H16"), w.path("M6 -62H34")];
add("legsA", 2, [filled(w.path("M-12 -58L-20 -32L-36 -9L-29 -2L-11 -27L3 -58Z")), filled(w.path("M-2 -58L12 -31L20 -7H33C33 -2 32 0 31 0H13L2 -27L-10 -50Z")), w.path("M-36 -9L-41 -1L-35 3L-29 -2")]);
add("legsB", 2, [filled(w.path("M-6 -58L-9 -34L-25 -24L-21 -15L0 -27L8 -58Z")), filled(w.path("M-8 -58L-5 -30L-5 -7H9C9 -2 8 0 7 0H-12L-13 -30L-15 -50Z")), w.path("M-25 -24L-31 -17L-26 -12L-21 -15")]);
add("you", 2, body); add("youd", 1.2, bodyd);

// ---------------------------------------------------------------- the row, very large
const r0 = ROWY;
add("row", 2.2, [filled(rect(r0.x, r0.top, r0.end - r0.x, r0.h, 8), SHEET), line(r0.a, r0.top, r0.a, r0.top + r0.h), line(r0.b, r0.top, r0.b, r0.top + r0.h)]);
add("rowt", 1, [
  mono(r0.x, r0.top - 40, "workspace_builds", { size: 21, ls: 0.4, weight: 600 }),
  mono(r0.x + 53, r0.top + r0.h / 2 + 14, "1", { size: 40, ls: 0, anchor: "middle" }),
  mono((r0.a + r0.b) / 2, r0.top + r0.h / 2 + 12, "start", { size: 34, ls: 0, anchor: "middle" }),
]);
add("rowh", 1, [mono(r0.x, r0.top - 13, "build", { size: 17, ls: 0 }), mono(r0.a + 2, r0.top - 13, "transition", { size: 17, ls: 0 }), mono(r0.b + 2, r0.top - 13, "deadline", { size: 17, ls: 0 })]);
add("cell", 5, [rect(r0.b, r0.top, r0.end - r0.b, r0.h, 8)]);

// ---------------------------------------------------------------- the day under it
const ru = RUL, rx1 = ru.x + (ru.to - ru.from) * ru.hour;
add("rule", 2, [line(ru.x, ru.y, rx1, ru.y)]);
let tk = "", tk2 = "";
for (let i = 0; i <= (ru.to - ru.from) * 6; i++) { const x = ru.x + (i * ru.hour) / 6; if (i % 6) tk2 += `M${P(x, ru.y)}v6`; else tk += `M${P(x, ru.y - 1)}v12`; }
add("ruled", 1, [path_(tk2)]); add("rulem", 2, [path_(tk)]);
add("rulel", 1, Array.from({ length: ru.to - ru.from + 1 }, (_, i) => mono(ru.x + i * ru.hour, ru.y + 32, `${String(ru.from + i).padStart(2, "0")}:00`, { size: 17, ls: 0, anchor: "middle" })));

writePlate("street", "Half past five: the workspace is lit, you go home, and one cell decides", { con: [], main: [], det: [], acc: [], lbl: [] });
appendKeyed("street", K);
export { WALK };
