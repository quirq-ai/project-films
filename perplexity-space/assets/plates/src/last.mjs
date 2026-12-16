// last: THE SMALL COMPUTER IN THE MIDDLE, ABOVE THE CLOSING ROW. Frame 21. It is keyed, because it goes.
//
//   node assets/plates/src/last.mjs

import { writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { box, dashed, ground, nameplate, thin } from "./parts.mjs";
import { B, LAST as Z } from "./box-geo.mjs";

const b = box(Z.box), n = nameplate(Z.box), { x, y, s } = Z.box;
writePlate("last", "The small computer, once more", {});
const g = ground(250, 1350, Z.g, 2);
appendKeyed("last", {
  ground: { w: 2.6, items: [...g.main, ...thin(g.det)] },
  place: { w: 2, items: [dashed([x, y, B.W * s, B.H * s])] },
  box: { w: 2.6, items: [...b.wall.main, ...b.main, ...thin(b.wall.det), ...thin(b.det), ...b.lbl, ...n.main, ...n.lbl] },
});
