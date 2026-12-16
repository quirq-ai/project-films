// core: THE CORE. A cabinet on a stand with 489 drawers, one for each Python file of XO Space's
// core (v2.3.0, lab/count.py). 458 are small. 31 are large: they hold the 54 places where the core
// needs something that differs from agent to agent. The boxes themselves are drawn by the scenes
// (src/scenes/_core.mjs), because frame 03 fills them with names and frame 14 finds them empty.
//
//   node assets/plates/src/core.mjs
//
// Keys: carc (the outside, frame 03 needs no more), small, knob, large, lock, stand.

import { Sheet, writeSheet, circ, hatch } from "./engrave.mjs";
import { rr } from "./figures.mjs";
import { CORE, SMALL, LARGE, DRAWERS, GROUND } from "./geo.mjs";

const S = new Sheet(), rc = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const { x, y, w, b } = CORE;

// the ground, and the stand it waits on
S.stroke("stand", [[90, GROUND], [FRONTX(), GROUND]]);
function FRONTX() { return 624; }
S.add("standd", Array.from({ length: 39 }, (_, i) => [[112 + i * 13, GROUND + 3], [102 + i * 13, GROUND + 14 - (i % 3) * 2]]), 1.1);
for (const lx of [x + 6, x + w - 20]) {
  S.stroke("stand", rc(lx, b + 14, 14, GROUND - b - 14), true);
  S.add("standd", hatch(rc(lx + 8, b + 14, 6, GROUND - b - 14), 4.4, -38), 0.9);
}
S.stroke("stand", rc(x - 4, b, w + 8, 14), true);
S.add("standd", [[[x + 2, b + 5], [x + w - 2, b + 5]], [[x + 2, b + 9], [x + w - 2, b + 9]]], 1);

// the outside: a cornice, two sides
S.stroke("carc", rc(x, y + 8, w, b - y - 8), true);
S.stroke("carc", [[x - 8, y - 7], [x + w + 8, y - 7], [x + w + 8, y - 1], [x + w + 2, y + 8], [x - 2, y + 8], [x - 8, y - 1]], true);
S.add("carcd", [[[x - 8, y - 1], [x + w + 8, y - 1]], [[x - 4, y + 4], [x + w + 4, y + 4]]], 1);
S.add("carcd", hatch(rc(x + w - 8, y + 10, 7, b - y - 12), 4.6, -38), 0.9);

// 458 small drawers and a lock
const { x: sx, y: sy, cw, ch, cols, rows, lock } = SMALL;
for (let r = 0; r < rows; r++) {
  const d = [], k = [];
  for (let c = 0; c < cols; c++) {
    const a = sx + c * cw, t = sy + r * ch;
    if (r * cols + c === lock) { S.stroke("lock", circ(a + cw / 2, t + 4.8, 2.4, 1), true, 1.4); S.add("lock", [[[a + cw / 2 - 1, t + 7], [a + cw / 2 - 2, t + 11]], [[a + cw / 2 + 1, t + 7], [a + cw / 2 + 2, t + 11]], [[a + cw / 2 - 2, t + 11], [a + cw / 2 + 2, t + 11]]], 1.2); continue; }
    d.push([...rc(a + 1.1, t + 1.1, cw - 2.2, ch - 2.2), [a + 1.1, t + 1.1]]);
    k.push([[a + cw / 2 - 2.6, t + ch / 2], [a + cw / 2 + 2.6, t + ch / 2]]);
  }
  S.add("small", d, 1.15); S.add("knob", k, 1.9);
}

// the rail between them, and 31 large drawers
const ry = sy + rows * ch + 4;
S.stroke("carc", rc(sx, ry, cols * cw, LARGE.y - ry - 5), true, 1.8);
for (const [r, c, n] of DRAWERS) {
  const a = LARGE.x + c * LARGE.cw, t = LARGE.y + r * LARGE.ch;
  S.stroke("large", rr(a + 1.2, t + 1.2, n * LARGE.cw - 2.4, LARGE.ch - 2.4, 2.5), true, 1.9);
}
export const RAIL = { y: ry, h: LARGE.y - ry - 5 };
if (process.argv[1]?.endsWith("core.mjs")) writeSheet("core", "The core: a cabinet of 489 drawers", S, { weights: { carc: 2.4, stand: 2.4, carcd: 1, standd: 1, small: 1.15, knob: 1.9, large: 1.9, lock: 1.4 } });
