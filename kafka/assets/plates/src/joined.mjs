// joined: TWO PAPERS, ONE CLIP. The saved places are a paper of their own, so a result and the
// place that goes with it can be held together. The scene puts the clip on (joined-geo.mjs).
//
//   node assets/plates/src/joined.mjs

import { Sheet, writeSheet, view, hatch, spiral, circ } from "./engrave.mjs";
import { barrel, box } from "./world.mjs";
import { J, ROWS } from "./joined-geo.mjs";

const sh = new Sheet(), p = view(J.ox, J.oy, J.s);
box(sh, p, [0, J.W], [0, J.D], [-J.T, 0], { side: 10, ang: -64 });
sh.add("det", [[p(6, 0, -J.T + 8), p(J.W - 6, 0, -J.T + 8)]]);
sh.add("det", hatch([p(0, J.D - 26, 0), p(J.W, J.D - 26, 0), p(J.W, J.D - 2, 0), p(0, J.D - 2, 0)], 9, 0));
for (const row of ["results", "places"]) {
  const [a, b] = ROWS[row], r = 44, X = J.W - 92, x0 = 26;
  sh.add("det", hatch([p(x0 + 2, a - 7, 0), p(X, a - 7, 0), p(X, a, 0), p(x0 + 2, a, 0)], 8, -50));
  // its left end runs on: a torn edge
  const tear = Array.from({ length: 13 }, (_, i) => { const t = i / 12, [x, y] = p(x0, a + (b - a) * t, 0); return [x + (i === 0 || i === 12 ? 0 : i % 2 ? 7 : -7), y]; });
  sh.face([...tear, p(X, b, 0), p(X, a, 0)]);
  sh.stroke("main", tear, false, 1.9);
  sh.stroke("main", [p(x0, a, 0), p(X, a, 0)]);
  sh.stroke("main", [p(x0, b, 0), p(X, b, 0)]);
  const f = barrel(sh, p, X, r, r, a, b, { tone: 4 });
  sh.stroke("det", spiral(f.front[0], f.front[1], 15 * J.s, 40 * J.s, 5, 1, 4));
  sh.stroke("main", circ(f.front[0], f.front[1], 12 * J.s, 3), false, 1.9);
}
writeSheet("joined", "Two papers, side by side", sh);
