// What the one-line edit cost in all, as piles of pages, to scale (frame 14): the same ten
// columns as the plate "piles", at 7 pixels a page. Crush's is built from its three letters, so
// that they can land one at a time; two columns have no clean total and stay empty. Keyed parts:
// p<i>/t<i>/f<i>/s<i> as in "piles"; y, a, b, c, d<k> are the same parts of letter k in column 3.
import { P, line, path_, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { PILES as G, colX } from "./piles-geo.mjs";
import { pile } from "./piles.mjs";
import { PAGE, TEN } from "../../../src/scenes/_ten.mjs";

const OX = 160, OY = 40, t = 7;
export const TOTALS = { t };
const con = [], K = {};
const rx = 226 - OX, b = G.base - OY;
con.push(line(rx, b, rx, b - 55 * t), line(rx, b, colX(9) + 80 - OX, b));
for (let i = 0; i <= 55; i += 5) con.push(line(rx, b - i * t, rx - (i % 10 ? 7 : 15), b - i * t));
TEN.forEach((h, i) => {
  if (!h.total) return;
  if (h.name === "Crush") {
    // three letters, a little longer each time: 18.1 + 18.2 + 18.3 = 54.6 pages
    const n = [18.1, 18.2, 18.3];
    let y = G.base;
    n.forEach((v, k) => {
      const q = pile(colX(i) + [-5, 4, -2][k], y, v, { t, seed: 40 + k });
      K[`y${k}`] = { w: 0, items: [q.face] };
      K[`a${k}`] = { w: 1.3, items: q.pages };
      K[`b${k}`] = { w: 2.2, items: q.top };
      K[`c${k}`] = { w: 1.2, items: q.fine };
      K[`d${k}`] = { w: 3.4, items: q.sent };
      y -= v * t;
    });
    return;
  }
  const q = pile(colX(i), G.base, h.total / PAGE, { t, seed: i + 1 });
  K[`z${i}`] = { w: 0, items: [q.face] };
  K[`p${i}`] = { w: 1.3, items: q.pages };
  K[`t${i}`] = { w: 2.2, items: q.top };
  K[`f${i}`] = { w: 1.2, items: q.fine };
  K[`s${i}`] = { w: 3.4, items: q.sent };
});
writePlate("totals", "What one changed line cost in all, in pages", { con });
appendKeyed("totals", K);
