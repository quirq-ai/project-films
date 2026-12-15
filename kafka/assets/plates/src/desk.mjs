// desk: ONE MACHINE. The drawing the whole film hangs on. A lamp lights a desk (the computer's
// memory: what lies on it lasts as long as the light), a paper roll runs along it (the list), and
// the paper's other end goes down into an iron chest (the disk), where one crank winds a reel.
// Messages, the stamp and the crank are the scenes' own, from src/scenes/_world.mjs.
//
//   node assets/plates/src/desk.mjs

import { Sheet, writeSheet, hatch } from "./engrave.mjs";
import { mono } from "./lib.mjs";
import { DESK, M, viewOf, chest, desk, paper, lamp, light, floor, nameAt } from "./world.mjs";

export const LAMP = { x: 980, y: 204, w: 112 };

const sh = new Sheet(), p = viewOf(DESK);
floor(sh, DESK.oy, 60, 1580, [[96, 470], [540, 1500]]);
chest(sh, DESK);
desk(sh, DESK);
// a little tone on the far corners of the desk, where the light thins out
sh.add("det", hatch([p(700, 262, M.H), p(1000, 262, M.H), p(1000, 326, M.H), p(700, 326, M.H)], 13, 0));
paper(sh, DESK);
lamp(sh, LAMP.x, LAMP.y, LAMP.w, 100, 58);

const n = nameAt(DESK), lit = light(DESK, LAMP.x, LAMP.y, LAMP.w);
writeSheet("desk", "One machine: a lit desk, a paper roll, and an iron chest", sh, {
  under: { light: { w: 1.3, items: [lit.pool, lit.cone, ...lit.rays] } },
  lbl: [
    mono(n.memory[0] + 2, n.memory[1] + 8, "MEMORY", { anchor: "middle", size: 24, ls: 6, weight: 600 }),
    mono(n.disk[0] + 2, n.disk[1] + 7, "DISK", { anchor: "middle", size: 21, ls: 6, weight: 600 }),
  ],
});
