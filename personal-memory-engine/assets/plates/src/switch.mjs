// switch: THE ONE SWITCH. A knife switch on its board: the line to the model runs through it.
// The blade is a keyed group that the scene turns about its hinge.
//
//   node assets/plates/src/switch.mjs

import { circle, rect, path_, P } from "./lib.mjs";
import { writeSheet, L, Z, many, solid, thin, shade } from "./sheet.mjs";
import { SW } from "./switch-geo.mjs";

const { x, y, w, h, pivot: [px, py], jaw: [jx, jy] } = SW, G = {};
{
  const a = [solid(rect(x, y, w, h, 4)), L([x + 6, y + h + 6], [x + w + 6, y + h + 6], [x + w + 6, y + 8])], b = [rect(x + 7, y + 7, w - 14, h - 14, 2)];
  for (const [cx, cy] of [[x + 16, y + 16], [x + w - 16, y + 16], [x + 16, y + h - 16], [x + w - 16, y + h - 16]]) b.push(circle(cx, cy, 4), L([cx - 2.6, cy - 2.6], [cx + 2.6, cy + 2.6]));
  a.push(solid(rect(px - 15, py - 11, 30, 22, 2)), solid(rect(jx - 13, jy - 13, 26, 26, 2)));
  b.push(L([jx - 13, jy - 4.5], [jx + 13, jy - 4.5]), L([jx - 13, jy + 4.5], [jx + 13, jy + 4.5]), L([x, py], [px - 15, py]), L([jx + 13, jy], [x + w, jy]));
  G.board = { w: 2.3, items: [a.join(""), thin(1.1, ...b)] };
  G.blade = { w: 2.3, items: [solid(Z([px - 6, py - 4.5], [jx + 18, jy - 4.5], [jx + 18, jy + 4.5], [px - 6, py + 4.5])), solid(circle(px, py, 5.5)), solid(path_(`M${P(jx + 18, jy - 8)}h24q9,8 0,16h-24Z`))] };
}
writeSheet("switch", "The one switch", {}, G);
