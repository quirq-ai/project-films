// empty: THE SAME VIEW AS world, WITH THE SMALL COMPUTER STILL IN PARTS. The wall, the screen, the system,
// the memory and the disk are keyed, because frame 06 draws each on its own word.
//
//   node assets/plates/src/empty.mjs

import { line, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { box, dashed, ground, nameplate, thin } from "./parts.mjs";
import { B, WORLD as W } from "./box-geo.mjs";

const g = ground(6, 1594, W.g, 2), bd = W.board, { x, y, s } = W.box;
writePlate("empty", "A place for a small computer", { main: [...g.main, line(bd.x + 46, 566, bd.x + 30, W.g), line(bd.x + bd.w - 46, 566, bd.x + bd.w - 30, W.g), line(bd.x + 40, 606, bd.x + bd.w - 40, 606)], det: g.det });
const b = box(W.box), n = nameplate(W.box);
appendKeyed("empty", {
  place: { w: 2, items: [dashed([x, y, B.W * s, B.H * s])] },
  wall: { w: 2.6, items: [...b.wall.main, ...thin(b.wall.det)] },
  ...Object.fromEntries(Object.entries(b.parts).map(([k, [m, d, l]]) => [k, { w: 2.6, items: [...m, ...thin(d), ...l] }])),
  name: { w: 2.6, items: [...n.main, ...n.lbl] },
});
