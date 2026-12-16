// shelf: A SHELF OF FILM CANS. The film, the same film compressed once more, and the master, each
// can as big as its file (by area, from src/scenes/_numbers.mjs, so draw it again after a new
// measurement). Three keyed groups, one for each can: frame 17 puts them on the shelf one by one.
// Mounted one to one at (160, 40).
//
//   node assets/plates/src/shelf.mjs

import { circle, path_, writePlate, P, rand } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { N } from "../../../src/scenes/_numbers.mjs";

const SHELF = 746; // the board's top edge
const R = { master: 220 };
R.ours = R.master / Math.sqrt(N.master.bytes / N.film.bytes);
R.again = R.master / Math.sqrt(N.master.bytes / N.again.bytes);
export const AT = { master: [180, SHELF - R.master], ours: [640, SHELF - R.ours], again: [1020, SHELF - R.again] };

const arc = ([cx, cy], r, a, b, dx = 0) => { const n = Math.max(6, Math.round(Math.abs(b - a) * r / 9)); return Array.from({ length: n + 1 }, (_, i) => { const t = a + ((b - a) * i) / n; return `${i ? "L" : "M"}${P(cx + dx + r * Math.cos(t), cy + r * Math.sin(t))}`; }).join(""); };
const D = Math.PI / 180;

/** A film can on its edge: the lid, its ridges, its hub, the side, and the light on the metal. */
function can(key) {
  const c = AT[key], r = R[key], big = r > 120, th = big ? 30 : 17, out = [];
  out.push(circle(...c, r), circle(...c, r * 0.94), circle(...c, r * 0.8));
  out.push(path_(`${arc(c, r, -84 * D, 84 * D, th)}`), path_(`M${P(c[0] + r * Math.cos(84 * D), c[1] - r * Math.sin(84 * D))}h${th}M${P(c[0] + r * Math.cos(84 * D), c[1] + r * Math.sin(84 * D))}h${th}`));
  if (!big) out.push(circle(...c, r * 0.3), circle(...c, r * 0.12));
  const thin = (d, w = 1.3) => out.push(`<path stroke-width="${w}" d="${d}"/>`);
  for (let i = 1; i < (big ? 4 : 3); i++) thin(arc(c, r, -70 * D, 70 * D, (th * i) / (big ? 4 : 3)));
  const n = big ? 11 : 4; // the sheen: arcs that thin out toward their ends
  for (let i = 0; i < n; i++) {
    const q = r * (0.36 + (0.4 * (i + 0.5)) / n), s = (12 + 22 * rand(i, 3)) * D;
    thin(arc(c, q, 28 * D - s, 46 * D + s)); thin(arc(c, q, 208 * D - s, 226 * D + s));
  }
  const m = big ? 46 : 16; // shade in the groove of the rim, lower right
  let d = "";
  for (let i = 0; i < m; i++) { const a = (-8 + (118 * i) / (m - 1)) * D; d += `M${P(c[0] + r * 0.945 * Math.cos(a), c[1] + r * 0.945 * Math.sin(a))}L${P(c[0] + r * 0.992 * Math.cos(a), c[1] + r * 0.992 * Math.sin(a))}`; }
  thin(d);
  return out;
}

const main = [], det = [], con = [];
main.push(path_(`M${P(-50, SHELF)}L${P(1650, SHELF)}`), path_(`M${P(-50, SHELF)}V${SHELF + 20}H1650V${SHELF}`));
for (let i = 0; i < 26; i++) { const x = -30 + i * 65 + 24 * rand(i, 1), y = SHELF + 5 + 11 * rand(i, 2), w = 22 + 60 * rand(i, 3); det.push(path_(`M${P(x, y)}q${P(w / 2, -2 + 4 * rand(i, 5))} ${P(Math.min(w, 1640 - x), 0)}`)); }
for (const x of [60, 1540]) main.push(path_(`M${P(x, SHELF + 20)}v58q0,14 14,14h6v-72`)), det.push(path_(`M${P(x + 5, SHELF + 24)}v50M${P(x + 10, SHELF + 24)}v58M${P(x + 15, SHELF + 24)}v62`));
con.push(`<circle stroke-dasharray="none" cx="${AT.master[0]}" cy="${AT.master[1].toFixed(1)}" r="${R.master}"/>`);

writePlate("shelf", "The film, its second copy and the master, as film cans to scale", { con, main, det, acc: [], lbl: [] });
appendKeyed("shelf", { ours: { w: 2.5, items: can("ours") }, again: { w: 2.5, items: can("again") }, master: { w: 2.7, items: can("master") } });
