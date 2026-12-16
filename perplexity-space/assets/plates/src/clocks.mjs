// clocks: THE SAME HALF HOUR, TWICE. On the left the Mac's clock, on the right the clock inside the small
// computer. The hands are drawn by the scene, because they move. Frame 15.
//
//   node assets/plates/src/clocks.mjs

import { line, path_, circle, rect, P, writePlate } from "./lib.mjs";
import { ground } from "./parts.mjs";
import { DIAL as D } from "./box-geo.mjs";

const main = [], det = [];
for (const cx of [D.a, D.b]) {
  main.push(circle(cx, D.y, D.r + 20), circle(cx, D.y, D.r + 4));
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2, r0 = D.r - (i % 5 ? 8 : 22), r1 = D.r - 2;
    (i % 5 ? det : main).push(line(cx + r0 * Math.sin(a), D.y - r0 * Math.cos(a), cx + r1 * Math.sin(a), D.y - r1 * Math.cos(a)));
  }
  // its foot
  const g = 651, b = D.y + D.r + 20;
  main.push(path_(`M${P(cx - 74, b - 24)}L${P(cx - 100, g)}L${P(cx + 100, g)}L${P(cx + 74, b - 24)}`));
  det.push(line(cx - 94, g - 14, cx + 94, g - 14));
}
const gr = ground(6, 1594, 651, 4);
writePlate("clocks", "Two clocks", { main: [...gr.main, ...main], det: [...gr.det, ...det] });
