// days: THIRTY DAYS WITH NOTHING NEW. The notebook today, at the left; the same notebook thirty
// days on, at the right; and a month of moons from the one to the other, from new to full to new.
// Keyed: each moon (its ring, and the part of it that is lit), the notebook at the right, and the
// empty place it leaves.
//
//   node assets/plates/src/days.mjs

import { circle, path_, ticks, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { dashedBox, desk, join, notebook } from "./objects.mjs";
import { DAYS, DESK4, MOON, NOW, THEN } from "./days-geo.mjs";

const con = [ticks(20, DESK4 + 30, 1580, DESK4 + 30, 78, 4, 5, 1)];
// a thin line the moons hang on
con.push(path_(DAYS.map(([x, y], i) => `${i ? "L" : "M"}${P(x, y)}`).join("")));
const opt = { rows: 10, top: 486, pitch: 21, label: 52, mark: false };
writePlate("days", "Thirty days", join({ con }, desk(0, 1600, DESK4), notebook(NOW.x, NOW.y, NOW.w, NOW.h, opt)));

const keyed = {}, rings = [], lit = [];
DAYS.forEach(([x, y], i) => {
  rings.push(circle(x, y, MOON));
  const p = (i + 1) / 31, k = Math.cos(2 * Math.PI * p), r = MOON - 2.2;          // k 1 new, -1 full
  if (p > 0.03 && p < 0.97) {
    const s = p < 0.5 ? 1 : 0, rx = Math.abs(k) * r, sweep = p < 0.5 ? (k > 0 ? 0 : 1) : (k > 0 ? 1 : 0);
    lit.push(`<path class="lit" d="M${P(x, y - r)}A${P(r, r)} 0 0 ${s} ${P(x, y + r)}A${P(rx, r)} 0 0 ${sweep} ${P(x, y - r)}Z"/>`);
  } else lit.push(`<path class="lit" d="M${P(x, y)}L${P(x, y)}"/>`);
});
keyed.rings = { w: 1.8, items: rings };
keyed.lit = { w: 0.6, items: lit };
const then = notebook(THEN.x, THEN.y, THEN.w, THEN.h, opt);
keyed.then = { w: 2.6, items: then.main };
keyed.then2 = { w: 1.3, items: then.det };
keyed.then3 = { w: 1.2, items: then.con };
keyed.gap = { w: 2.4, items: [dashedBox(THEN.x, THEN.y, THEN.w, THEN.h, 15, 11)] };
appendKeyed("days", keyed);
