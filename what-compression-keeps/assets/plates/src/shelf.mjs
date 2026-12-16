// shelf: PUT AWAY. A cabinet of pigeonholes with a folded night in each, and one hole still empty,
// for the pack that frame 19 puts there. The packs have the strip's own fold.
//
//   node assets/plates/src/shelf.mjs

import { Sheet, writeSheet, hatch } from "./engrave.mjs";
import { rand } from "./lib.mjs";
import { SHELF, hole } from "./tower-geo.mjs";

const sh = new Sheet(), { x, y, cols, rows, w, h, d, empty } = SHELF;
const W = d + cols * (w + d), H = d + rows * (h + d), x1 = x + W, y1 = y + H;
const rect = (a, b, c, e) => [[a, b], [c, b], [c, e], [a, e]];
const face = (poly, layer = "main", wd) => { sh.face(poly); sh.stroke(layer, poly, true, wd); };

// the floor, the feet, the case, its cornice
sh.add("con", [[[x - 60, y1 + 38], [1744, y1 + 38]]], 1.6);
for (const a of [x + 10, x1 - 58]) { face([[a, y1], [a + 48, y1], [a + 40, y1 + 38], [a + 8, y1 + 38]]); sh.add("det", hatch([[a + 26, y1], [a + 48, y1], [a + 40, y1 + 38], [a + 26, y1 + 38]], 5, -55)); }
face(rect(x, y, x1, y1));
face(rect(x - 14, y - 16, x1 + 14, y)); face(rect(x - 26, y - 34, x1 + 26, y - 16));
sh.add("det", hatch(rect(x - 24, y - 24, x1 + 24, y - 17), 6, -60));

/** A folded pack standing at (a, b), as the strip folds: wide leaves and thin ones in turn. */
function pack(a, b, pw, ph) {
  const n = Math.max(2, Math.round(ph / 15)), u = ph / n, lean = pw * 0.087;
  let Y = b - ph;
  for (let i = 0; i < n; i++) {
    const m = Y + u * 0.81, e = Y + u;
    face([[a, Y], [a + lean, m], [a + lean + pw, m], [a + pw, Y]], "main", 1.7);
    face([[a + lean, m], [a, e], [a + pw, e], [a + lean + pw, m]], "main", 1.7);
    Y = e;
  }
}

for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
  const { x: a, y: b } = hole(c, r), X = a + w, Y = b + h, i = r * cols + c, ours = c === empty[0] && r === empty[1];
  const [ia, ib, iX, iY] = [a + 24, b + 18, X - 24, Y - 26];
  sh.stroke("main", rect(a, b, X, Y), true, ours ? 3 : 2.2);
  sh.stroke("det", rect(ia, ib, iX, iY), true);
  sh.add("det", [[[a, b], [ia, ib]], [[X, b], [iX, ib]], [[X, Y], [iX, iY]], [[a, Y], [ia, iY]]]);
  sh.add("det", hatch([[a, b], [X, b], [iX, ib], [ia, ib]], 6, 0));
  sh.add("det", hatch([[a, b], [ia, ib], [ia, iY], [a, Y]], 7, 90));
  if (!ours) pack(a + 34, Y - 12, 132 - 10 * rand(i, 3), 46 + 62 * rand(i, 7));
}
// a card holder under every hole, on the shelf's edge
for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
  const { x: a, y: b } = hole(c, r);
  sh.add("main", [[[a + w / 2 - 34, b + h + d / 2], [a + w / 2 + 34, b + h + d / 2]]], 4);
}

writeSheet("shelf", "A cabinet of pigeonholes, a folded log in each but one", sh);
