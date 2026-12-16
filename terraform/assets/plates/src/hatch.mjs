// hatch: ANOTHER PROGRAM. A workshop behind a roller shutter, with a bell on its counter. Inside
// is what Terraform does not have: the knowledge of what a database is.
//
//   node assets/plates/src/hatch.mjs

import { plate } from "./plate.mjs";
import { bell, bucket, drum, gear, hammer, hatch, spanner, square } from "./shapes.mjs";
import { BELL, G1, G2, OPEN } from "./hatch-geo.mjs";

const h = hatch(...OPEN, { ledge: 150, bricks: [[936, 360, 6, 3], [944, 560, 3, 9], [946, 796, 3, 14]] });
console.log("sign", h.SIGN.map((v) => Math.round(v * 10) / 10).join(","));
plate("hatch", "A workshop behind a roller shutter, with a bell on its counter", {}, {
  room: h.inside,
  tools: [spanner(1500, 396), hammer(1566, 396), square(1622, 396)],
  g1: gear(...G1, 50, 14, 0), g2: gear(...G2, 30, 9, 0.22),
  drum: drum(1404, 688, 168, 196), pail: bucket(1588, 688, 112),
  shutter: h.shutter, wall: h.wall, sign: h.sign, bell: bell(...BELL, 1.5),
});
