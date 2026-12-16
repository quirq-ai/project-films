// near: THE SMALL COMPUTER FROM CLOSE BY. Frames 10 and 18.
//
//   node assets/plates/src/near.mjs

import { line, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { box, ground, layers, nameplate } from "./parts.mjs";
import { NEAR as N } from "./box-geo.mjs";

writePlate("near", "The small computer from close by", layers(ground(6, 1594, N.g, 5), box(N.box), nameplate(N.box)));
const bd = N.board;
appendKeyed("near", {
  legs: { w: 2.4, items: [line(bd.x + 46, 566, bd.x + 24, N.g), line(bd.x + bd.w - 46, 566, bd.x + bd.w - 24, N.g), line(bd.x + 36, 622, bd.x + bd.w - 36, 622)] },
});
