// bus: SHE TAKES THE BUS NOW. A small school bus, seen from the side the child gets in, drawn
// with its wheels on the ground at the origin, so the scene can drive it. The child is the one
// of the street plate, at the second window.
//
//   node assets/plates/src/bus.mjs

import { circle, rect, path_, P } from "./lib.mjs";
import { writeSheet, L, Z, many, solid, thin, shade } from "./sheet.mjs";

const G = {};
{
  const a = [], b = [];
  a.push(solid(rect(-40, -113, 76, 10, 2)), solid(path_("M-118,-15V-91Q-118,-104 -105,-104H82Q97,-104 103,-91L115,-54Q118,-46 118,-38V-15Z")));
  for (const x of [-105, -70, -35]) a.push(rect(x, -87, 28, 29, 4));
  a.push(path_("M42,-87H78Q84,-87 87,-81L98,-57H42Z"), rect(1, -89, 33, 73, 3)); // the driver's window and the door
  b.push(L([17.5, -87], [17.5, -18]), rect(5, -84, 9, 40, 2), rect(21, -84, 9, 40, 2), L([-117, -98], [98, -98]));
  b.push(many([[-117, -47, -2, -47], [-117, -41, -2, -41], [37, -47, 116, -47], [37, -41, 117, -41]]), shade([[-116, -40], [-4, -40], [-4, -17], [-116, -17]], 9, 90));
  b.push(rect(109, -35, 7, 10, 2), L([118, -20], [123, -20], [123, -14], [100, -14]), many([[-30, -108, 26, -108]]));
  const arch = [-72, 76].map((x) => solid(path_(`M${P(x - 22, -15)}A22,22 0 0 1 ${P(x + 22, -15)}Z`)));
  G.bus = { w: 2.3, items: [a.join(""), thin(1.1, ...b), ...arch] };
}
for (const [n, x] of [["w1", -72], ["w2", 76]]) {
  const t = [];
  for (let i = 0; i < 5; i++) { const q = (i / 5) * Math.PI * 2 + 0.3; t.push([x + Math.cos(q) * 5, -16 + Math.sin(q) * 5, x + Math.cos(q) * 11, -16 + Math.sin(q) * 11]); }
  G[n] = { w: 2.3, items: [solid(circle(x, -16, 16)), circle(x, -16, 5), thin(1.1, circle(x, -16, 11), many(t))] };
}
G.kid = { w: 2.1, items: [path_("M-66,-58Q-64,-64 -56,-64Q-48,-64 -46,-58"), solid(circle(-55.5, -71, 7)), path_("M-50,-75q-6,-6 -13,-1l-3,7")] };
writeSheet("bus", "She takes the bus now", {}, G);
