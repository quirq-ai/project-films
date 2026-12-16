// Plate "makers": the machines that filled the shelf, two desk computers and two laptops, two on
// either side of it (frame 09).
//
//   node assets/plates/src/makers.mjs

import { writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { flat } from "./pen.mjs";
import { desk, laptop } from "./parts.mjs";
import { MAKERS } from "./shelf-geo.mjs";

const group = (p) => [...p.main, `<g stroke-width="1.3">${p.det.join("")}</g>`];
writePlate("makers", "Four machines, two on either side of a shelf", {});
appendKeyed("makers", Object.fromEntries(MAKERS.map((m, i) => [`m${i}`, { w: 2.3, items: group((m.kind === "desk" ? desk : laptop)(flat(m.x, m.y, m.s))) }])));
