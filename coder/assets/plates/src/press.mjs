// press: the question and the answer of the film on one street. Left a big push button, in the
// middle the program's house with its front shut, right your workspace. Behind the front the
// house is complete, the desk and the three workers, so the last frame can open it.
//
//   node assets/plates/src/press.mjs

import { line, path_, rect, mono, circle, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { space, filled, SHEET, PAPER, house, bell, dial, worker, container, BOX, BAY } from "./parts.mjs";
import { GY, CON, HX, HS, BX, BS, WY, CLK } from "./press-geo.mjs";

const K = {};
const add = (key, w, items) => { K[key] = { w, items }; };

// ---------------------------------------------------------------- the ground and the wires
add("ground", 2, [line(-260, GY, 1960, GY)]);
let t = "";
for (let x = -256; x < 1950; x += 14) t += `M${x + 9},${GY + 2}L${x},${GY + 12}`;
add("groundd", 1, [path_(t)]);
add("wires", 1.8, [path_(`M${CON.x + CON.w},${WY}H${HX}`), path_(`M${P(HX + 900 * HS, WY)}H${BX}`)]);

// ---------------------------------------------------------------- the button
const c = CON, cx = c.cx;
add("cap", 2.2, [filled(path_(`M${cx - 86},${c.top - 4}V${c.top - 32}C${cx - 86},${c.top - 56} ${cx - 52},${c.top - 68} ${cx},${c.top - 68}C${cx + 52},${c.top - 68} ${cx + 86},${c.top - 56} ${cx + 86},${c.top - 32}V${c.top - 4}Z`), SHEET)]);
add("capd", 1.2, [path_(`M${cx - 66},${c.top - 38}C${cx - 60},${c.top - 50} ${cx - 34},${c.top - 57} ${cx - 6},${c.top - 58}`), path_(`M${cx - 86},${c.top - 26}H${cx + 86}`)]);
add("console", 2.2, [
  filled(rect(cx - 98, c.top - 18, 196, 18, 3)),
  filled(rect(c.x - 14, c.top, c.w + 28, 14, 3)),
  filled(rect(c.x, c.top + 14, c.w, GY - c.top - 26, 2)),
  filled(rect(c.x - 10, GY - 12, c.w + 20, 12, 2)),
  filled(rect(cx - 138, c.top + 44, 276, 64, 5), SHEET),
]);
add("consoled", 1, [
  rect(cx - 133, c.top + 49, 266, 54, 3),
  path_(`M${cx - 98},${c.top - 9}H${cx + 98}`),
  ...[[c.x + 10, c.top + 25], [c.x + c.w - 10, c.top + 25], [c.x + 10, GY - 23], [c.x + c.w - 10, GY - 23]].map(([x, y]) => circle(x, y, 3.4)),
]);
add("plaque", 1, [mono(cx, c.top + 85.5, "Create workspace", { size: 26.5, ls: 0, anchor: "middle", weight: 500 })]);

// ---------------------------------------------------------------- the house, complete
const hs = house(HX, GY, HS), H = space(HX, GY, HS), d = dial(CLK.x, CLK.y, CLK.r);
add("house", 1.9, hs.main); add("housed", 0.9, hs.det);
add("bell", 1.8, bell(HX, GY, HS)); add("dial", 1.8, d.ring); add("diald", 1, d.ticks);
add("desk", 1.8, [H.path("M62 -84H158L124 -50V0M96 0V-50L62 -84"), H.path("M42 0V-38H88M132 -38H178V0")]);
BAY.forEach((bx, i) => {
  const w = worker(HX + bx * HS, GY - 52 * HS, HS), n = i + 1;
  add("cone" + n, 0, w.cone);
  add("crew" + n, 1.8, [...w.bench, ...w.body, ...w.lamp]); add("crewd" + n, 0.9, [...w.benchDet, ...w.bodyDet]);
  add("head" + n, 1.8, w.head); add("bulb" + n, 1, w.bulb);
});

// ---------------------------------------------------------------- its front, shut
const under = (x) => -138 - (47 * (x + 20)) / 270 + 1; // the lean-to roof's lower edge
add("front", 1.8, [filled(H.path(`M14 -1V${under(14)}L249 ${under(249)}V-1Z`)), filled(H.path("M112 -1V-100H168V-1Z"), SHEET), H.circle(158, -48, 2.6)]);
let pl = "";
for (let x = 32; x < 249; x += 18) pl += x > 106 && x < 174 ? `M${x} ${under(x) + 2}V-104` : `M${x} ${under(x) + 2}V-3`;
add("frontd", 0.9, [H.path(pl), H.path("M122 -90H158V-60H122Z")]);
[[355, 173], [530, 180], [712, 173]].forEach(([x, w], i) => {
  add("shut" + (i + 1), 1.5, [filled(H.rect(x, -136, w, 135))]);
  add("shutd" + (i + 1), 0.9, [H.path(Array.from({ length: 13 }, (_, j) => `M${x + 5} ${-126 + j * 9.4}L${x + w - 5} ${-126 + j * 9.4}`).join("")), H.rect(x + w / 2 - 12, -17, 24, 6, 2)]);
});

// ---------------------------------------------------------------- your workspace
const b = container(BX, GY, BS), [wx, wy, ww, wh] = BOX.win, X = (v) => BX + v * BS, Y = (v) => GY + v * BS;
add("box", 2.1, b.main); add("boxd", 1, b.det); add("win", 1.9, b.win); add("eye", 1.8, b.eye);
add("winfill", 0, [`<rect x="${P(X(wx + 5), 0).split(",")[0]}" y="${P(0, Y(wy + 5)).split(",")[1]}" width="${(ww - 10) * BS}" height="${(wh - 10) * BS}" rx="3" stroke="none" fill="currentColor" class="tint"/>`]);
add("prompt", 1, [mono(X(wx + 15), Y(wy + 43), ">_", { size: 37, ls: 0, weight: 600 })]);
add("n-box", 1, [mono(BX, GY - 172 * BS - 22, "YOUR WORKSPACE", { size: 17, ls: 4 })]);

writePlate("press", "You press a button and later a computer is ready; the house in between is shut", { con: [], main: [], det: [], acc: [], lbl: [] });
appendKeyed("press", K);
