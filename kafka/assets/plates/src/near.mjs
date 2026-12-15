// near: THE LIST, FROM CLOSE BY. The same desk and the same roll as `desk`, twice as large: a
// clean start at the left, five cells, and the blank roll. The list begins empty here, so its
// paper has not reached the chest yet.
//
//   node assets/plates/src/near.mjs

import { Sheet, writeSheet, hatch } from "./engrave.mjs";
import { M, NEAR, viewOf, box, paper, light } from "./world.mjs";

const sh = new Sheet(), p = viewOf(NEAR);
box(sh, p, [0, NEAR.W], [0, M.D], [M.H - M.slab, M.H], { side: 11, ang: -64 });
sh.add("det", [[p(6, 0, M.H - M.slab + 8), p(NEAR.W - 6, 0, M.H - M.slab + 8)]]);
// tone at the far corners, and the paper's own shadow on the wood
sh.add("det", hatch([p(0, 292, M.H), p(NEAR.W, 292, M.H), p(NEAR.W, M.D - 2, M.H), p(0, M.D - 2, M.H)], 12, 0));
sh.add("det", hatch([p(M.x0 + 2, M.T0 - 9, M.H), p(NEAR.roll, M.T0 - 9, M.H), p(NEAR.roll, M.T0, M.H), p(M.x0 + 2, M.T0, M.H)], 9, -50));
paper(sh, NEAR, { fed: false, turns: 6 });

const lit = light(NEAR, 760, 60, 150, { X: 330, rx: 330, ry: 150 });
writeSheet("near", "The list from close by: a clean start, five cells, the blank roll", sh, {
  under: { light: { w: 1.3, items: [lit.pool] } },
});
