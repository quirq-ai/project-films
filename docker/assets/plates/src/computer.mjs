// computer: WHAT IT SEEMS TO BE. A desk computer: a screen on its stand, the case under it, a
// keyboard in front. Nothing like it was started, so the plate is all dashes; a scene puts a
// real terminal in its screen. `separate` is the same computer drawn solid, with walls you
// cannot see through: what frame 18 sets beside the hall.
//
//   node assets/plates/src/computer.mjs

import { line, circle, rect, path_, hatch, writePlate, P, r1 } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { dashed, roundRect } from "./dashes.mjs";
import { pawn } from "./figures.mjs";

// the parts, as polylines: [points, weight]  (1 outline, 0 detail)
export const SCREEN = { x: 289, y: 136, w: 1022, h: 444 };
const OX = 50, OY = -38; // the depth, drawn to the upper right
const parts = [];
const add = (pts, w = 1) => parts.push([pts, w]);
const quad = (a, b, c, d) => [a, b, c, d, a];
// the screen on its stand
add(roundRect(236, 92, 1128, 566, 26));
add([[262, 92], [262 + OX - 4, 92 + OY], [1364 + OX - 22, 92 + OY], [1364 + OX, 92 + OY + 22], [1364 + OX, 658 + OY - 24], [1364, 640]]);
add([[1356, 98], [1364 + OX - 11, 92 + OY + 11]]);
add(roundRect(SCREEN.x - 15, SCREEN.y - 15, SCREEN.w + 30, SCREEN.h + 30, 22), 0);
const chin = parts.length;
for (let i = 0; i < 9; i++) add([[1060 + i * 15, 612], [1060 + i * 15, 640]], 0);
add(roundRect(292, 612, 150, 26, 6, 3), 0);
const chinEnd = parts.length;
add([[640, 658], [616, 692]]); add([[960, 658], [984, 692]]);
// the case
add(roundRect(212, 692, 1176, 92, 8, 4));
add([[1388, 692], [1388 + OX, 692 + OY], [1388 + OX, 784 + OY], [1388, 784]]);
add(roundRect(250, 716, 250, 18, 4, 3), 0); add(roundRect(250, 746, 250, 18, 4, 3), 0);
add(roundRect(540, 716, 190, 48, 5, 3), 0);
for (let i = 0; i < 12; i++) add([[1000 + i * 17, 716], [1000 + i * 17, 764]], 0);
add(roundRect(1252, 724, 44, 32, 6, 3), 0);
// the keyboard
add(quad([396, 806], [1204, 806], [1244, 852], [356, 852]));
for (let r = 0; r < 3; r++) {
  const y = 815 + r * 11, k = (y - 806) / 46, l = 396 - 40 * k + 16, rr = 1204 + 40 * k - 16;
  for (let i = 0; i < 22; i++) { const x0 = l + ((rr - l) * i) / 22, x1 = l + ((rr - l) * (i + 0.72)) / 22; add([[x0, y], [x1, y]], 0); }
}

if (process.argv[1]?.endsWith("computer.mjs")) {
  const main = [], det = [];
  for (const [pts, w] of parts) {
    if (w) main.push(...dashed(pts, 15, 10));
    else if (pts.length === 2 && Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]) < 60) det.push(line(...pts[0], ...pts[1]));
    else det.push(...dashed(pts, 8, 6));
  }
  writePlate("computer", "What it seems to be: a new computer", { main, det });

  // ---------------------------------------------------------------- the separate computer, solid
  const M = [], D = [];
  parts.forEach(([pts, w], i) => { if (i < chin || i >= chinEnd) (w ? M : D).push(path_(`M${pts.map((p) => P(...p)).join("L")}`)); });
  // its walls: thick, and hatched all the way round the screen
  const wall = (a) => { let d = ""; for (const [x, y, w2, h2] of a) d += hatch(x, y, w2, h2, 11, -45).replace(/^<path d="|"\/>$/g, ""); return path_(d); };
  D.push(wall([[248, 100, 1104, 21]]), wall([[248, 595, 1104, 55]]), wall([[244, 121, 30, 474]]), wall([[1326, 121, 30, 474]]));
  // one process in it, and its own Linux under its feet
  const f = pawn(800, 552, 340);
  writePlate("separate", "A separate computer: its own Linux, its own walls", { main: M, det: D });
  appendKeyed("separate", { fig: { w: 4, items: [f.body.replace("<path", '<path class="solid"'), ...f.main, `<g stroke-width="2">${f.sh.join("")}${f.shade.join("")}</g>`] } });
}
