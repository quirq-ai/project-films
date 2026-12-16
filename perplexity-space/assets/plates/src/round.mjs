// round: THE BOOTH, TWICE. On the left a few addresses are allowed, on the right none. The tries are drawn
// by the scene. Frame 19.
//
//   node assets/plates/src/round.mjs

import { line, path_, rect, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { booth, web, hatchIn, ground } from "./parts.mjs";
import { ROUND as R } from "./box-geo.mjs";

const main = [], det = [], lbl = [], half = [];
for (const h of R.halves) {
  // the right wall of the box, in section, with its slot
  const [wx, wy] = h.wall, w = 34, gap = [R.line - 16, R.line + 16], end = R.g;
  const part = (a, b) => [path_(`M${P(wx, a)}L${P(wx + w, a)}L${P(wx + w, b)}L${P(wx, b)}`)];
  main.push(...part(wy, gap[0]), ...part(gap[1], end), rect(wx + w, gap[0] - 11, 9, 54, 2));
  for (const [a, b] of [[wy, gap[0]], [gap[1], end]]) det.push(...hatchIn((x, y) => x > wx + 1 && x < wx + w - 3 && y > a + 3 && y < b - 3, [wx, a, wx + w, b], { spacing: 8.5, bands: 3 }));
  const b = booth(h.booth, { post: false });
  main.push(...b.main); det.push(...b.det); lbl.push(...b.lbl);
  const g = ground(h.x + 2, h.x + 768, R.g, 3 + h.x);
  main.push(...g.main); det.push(...g.det);
  const o = h.web, gl = web({ ...o, g: R.g, win: [-999, -999, 1, 1] });
  main.push(gl.main[0], gl.main[1], gl.main[2]); det.push(...gl.det.slice(0, 9));
}
writePlate("round", "The booth, twice", { main, det, lbl });
