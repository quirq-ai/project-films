// lens: a magnifying glass, seen from above. The glass itself is empty: the page shows through it
// (src/scenes/_page.mjs puts a part of the real picture behind the ring). One unit is one pixel.
//
//   node assets/plates/src/lens.mjs

import { P, circle, path_ } from "./lib.mjs";
import { LENS } from "./lens-geo.mjs";
import { M, cls, many, write } from "./write.mjs";

const main = [], det = [];
const a = (LENS.turn * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
/** A point along the handle: u outwards from the centre, v across it. */
const q = (u, v) => [u * c - v * s, u * s + v * c];
const poly = (pts) => path_(M(...pts) + "Z");
// the handle: a brass collar, then turned wood
main.push(cls("pf", poly([q(212, -9), q(238, -9), q(238, 9), q(212, 9)])));
main.push(cls("pf", path_(`M${P(...q(238, -12))}L${P(...q(252, -14))}Q${P(...q(318, -21))} ${P(...q(372, -13))}Q${P(...q(390, 0))} ${P(...q(372, 13))}Q${P(...q(318, 21))} ${P(...q(252, 14))}L${P(...q(238, 12))}Z`)));
det.push(many([[q(244, -13), q(244, 13)], [q(249, -13.5), q(249, 13.5)], [q(222, -9), q(222, 9)], [q(229, -9), q(229, 9)]]));
det.push(many([[q(262, 3), q(370, 4)], [q(258, 7), q(364, 8)], [q(270, 11), q(340, 13)], [q(300, 15), q(330, 15.5)], [q(268, -9), q(300, -11)]]));
// the ring
main.push(circle(0, 0, LENS.r + 1), circle(0, 0, LENS.r + 13));
det.push(circle(0, 0, LENS.r + 7));
const shade = [];
for (let i = 0; i < 74; i++) { const t = (20 + i * 1.75) * (Math.PI / 180); shade.push([[Math.cos(t) * (LENS.r + 8), Math.sin(t) * (LENS.r + 8)], [Math.cos(t + 0.018) * (LENS.r + 12), Math.sin(t + 0.018) * (LENS.r + 12)]]); }
det.push(many(shade));
write("lens", "A magnifying glass", LENS.box, { main, det, mainW: 2.6 });
