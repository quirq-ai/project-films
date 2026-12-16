// ledger: THE STATE FILE, READ CLOSELY. One bound page under its light, with room for two entries,
// and under each password a rule that counts its sixteen places.
//
//   node assets/plates/src/ledger.mjs

import { plate } from "./plate.mjs";
import { STRIP, bulb, lamp, lines, page, pth } from "./shapes.mjs";
import { CW, ENTRY, HEAD, PAGE, SX, stripY } from "./ledger-geo.mjs";

const [x, y, w, h] = PAGE, mid = x + w / 2 + 10;
const rule = (i) => {
  const x0 = SX + STRIP(CW).cap, y0 = stripY(i) + STRIP(CW).ch + 15, c = x0 + CW * 8;
  return [pth(`M${x0} ${y0}V${y0 + 11}H${c - 12}L${c} ${y0 + 22}L${c + 12} ${y0 + 11}H${x0 + CW * 16}V${y0}`, "a", 3), lines(Array.from({ length: 15 }, (_, k) => [x0 + CW * (k + 1), y0 + 3, x0 + CW * (k + 1), y0 + 11]), "a", 1.6)];
};
plate("ledger", "One page of the state file, with two entries", {}, {
  page: page(x, y, w, h, [[ENTRY[1] - 6, 1538]], { head: HEAD, spine: 38 }),
  lamp: lamp(mid, 206, 430, y), bulb: bulb(mid, 206, 430),
  r0: rule(0),
  // both places, held together
  two: [pth(`M1560 ${stripY(0) + 34}H1580V${(stripY(0) + stripY(1)) / 2 + 22}L1594 ${(stripY(0) + stripY(1)) / 2 + 34}L1580 ${(stripY(0) + stripY(1)) / 2 + 46}V${stripY(1) + 34}H1560`, "a", 3.4)],
});
