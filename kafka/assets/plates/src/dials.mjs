// dials: THE TWO NUMBERS YOU CHOOSE. One panel, two dials, each from 1 to 5: how many copies to
// keep, and the fewest that will do. The knobs are keyed (knob0, knob1) and drawn pointing at 1,
// so that a scene turns each one to its number: 48 degrees a step.
//
//   node assets/plates/src/dials.mjs

import { Sheet, writeSheet, circ, hatch, arc } from "./engrave.mjs";
import { mono } from "./lib.mjs";
import { DIALS, PANEL, angleOf } from "./dials-geo.mjs";

const sh = new Sheet(), lbl = [];
const { x, y, w, h } = PANEL, D = 26;
// the panel: a plate with a little depth, screwed down at its corners
const front = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
sh.stroke("main", front, true);
sh.stroke("main", [[x, y], [x + D * 0.6, y - D], [x + w + D * 0.6, y - D], [x + w, y]]);
sh.stroke("main", [[x + w + D * 0.6, y - D], [x + w + D * 0.6, y + h - D], [x + w, y + h]]);
sh.add("det", hatch([[x + w, y], [x + w + D * 0.6, y - D], [x + w + D * 0.6, y + h - D], [x + w, y + h]], 8, -64));
sh.stroke("det", [[x + 14, y + 14], [x + w - 14, y + 14], [x + w - 14, y + h - 14], [x + 14, y + h - 14]], true);
for (const [a, b] of [[34, 34], [w - 34, 34], [34, h - 34], [w - 34, h - 34]]) {
  sh.stroke("main", circ(x + a, y + b, 9, 2), false, 1.9);
  sh.add("det", [[[x + a - 5, y + b - 5], [x + a + 5, y + b + 5]]]);
}
for (const d of DIALS) {
  const { cx, cy, r } = d;
  sh.stroke("main", circ(cx, cy, r));
  sh.stroke("main", circ(cx, cy, r - 13), false, 1.9);
  // the scale: fine ticks, and a long one at each number
  const at = (a, q) => [cx + q * Math.sin(a), cy - q * Math.cos(a)];
  sh.add("det", Array.from({ length: 49 }, (_, i) => { const a = ((-96 + i * 4) * Math.PI) / 180; return [at(a, r - 13), at(a, r - 22)]; }));
  for (let n = 1; n <= 5; n++) {
    const a = (angleOf(n) * Math.PI) / 180;
    sh.add("main", [[at(a, r - 13), at(a, r - 32)]], 2.4);
    const [tx, ty] = at(a, r - 56);
    lbl.push(mono(tx, ty + 12, String(n), { anchor: "middle", size: 34, ls: 0, weight: 600 }));
  }
  // the well the knob sits in
  sh.add("det", hatch([...arc(cx, cy, 78, Math.PI * 0.02, Math.PI * 0.98), ...arc(cx, cy, 64, Math.PI * 0.98, Math.PI * 0.02)], 6, -45));
  sh.stroke("det", circ(cx, cy, 78));
}
// the knobs, pointing at 1
DIALS.forEach(({ cx, cy, r }, i) => {
  const key = "knob" + i, a = (angleOf(1) * Math.PI) / 180, at = (b, q) => [cx + q * Math.sin(a + b), cy - q * Math.cos(a + b)];
  sh.stroke(key, circ(cx, cy, 62));
  sh.add(key, Array.from({ length: 30 }, (_, j) => [at((j * Math.PI) / 15, 55), at((j * Math.PI) / 15, 62)]), 1.6);
  sh.stroke(key, circ(cx, cy, 40), false, 1.9);
  sh.stroke(key, [at(-0.2, 40), at(0, r - 76), at(0.2, 40)], false, 4);
  sh.stroke(key, circ(cx, cy, 7, 2), false, 1.9);
});
writeSheet("dials", "The two numbers you choose", sh, { lbl, weights: { knob0: 2.6, knob1: 2.6 } });
