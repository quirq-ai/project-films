// site: THE PLOT, WITH NOTHING ON IT. The cloud as land, three plots staked out, and the
// surveyor's instrument that is Terraform in this film: it measures, it never builds. The three
// dashed crates are what it says it would add.
//
//   node assets/plates/src/site.mjs

import { centreLine } from "./lib.mjs";
import { plate } from "./plate.mjs";
import { box, cloud, crate, eye, lines, pegs, seg, theodolite } from "./shapes.mjs";

const Y = 352, INSTR = [330, 350, 138], STAFF = 1640;
export const PLOTS = [700, 1040, 1380];
const [ex, ey] = eye(...INSTR);

const staff = [box(STAFF - 7, ey - 14, 14, Y - ey + 10, 2, "m pf", 2), lines(Array.from({ length: 11 }, (_, i) => [STAFF - 7, ey - 4 + i * 12, STAFF + (i % 2 ? 0 : 5), ey - 4 + i * 12]), "d", 1.6)];

plate("site", "A plot on a cloud, with nothing on it", {}, {
  cloud: cloud(960, Y, 730, 34, 96, { seed: 8, back: 9, front: 12, rise: 0.7 }),
  instr: theodolite(...INSTR),
  sight: [centreLine(ex + 6, ey, STAFF - 12, ey).replace("<path ", '<path class="c" stroke-width="1.4" ')],
  staff,
  p0: pegs(PLOTS[0], Y + 4, 224, 34), p1: pegs(PLOTS[1], Y + 4, 224, 34), p2: pegs(PLOTS[2], Y + 4, 224, 34),
  c0: crate(PLOTS[0] - 14, Y + 8, 124, 84), c1: crate(PLOTS[1] - 14, Y + 8, 124, 84), c2: crate(PLOTS[2] - 14, Y + 8, 124, 84),
});
