// landing: THE ORDER, WRITTEN LAST. A jetty that forks after the test: one arm for yes, one for
// no. Its places are numbered and empty; the barrels come ashore to them. The stem has room
// before the test too, where a step could stand and doesn't. Drawn in screen pixels (parts.mjs).
//
//   node assets/plates/src/landing.mjs

import { writePlate, rand, r1 as n } from "./lib.mjs";
import { LAND as L, screen } from "./parts.mjs";

const con = [], main = [], det = [];
const p = (d, c = "") => `<path${c ? ` class="${c}"` : ""} d="${d}"/>`;

/** A deck seen from a little above: its planks, its front beam, its piles and the water. */
function deck({ x0, x1, top, foot, at }, piles, sc) {
  const back = top - 22 * sc, beam = top + 22 * sc, lean = 0.013;
  main.push(p(`M${x0} ${beam}V${top}L${n(x0 - (x0 - 960) * lean)} ${n(back)}H${n(x1 - (x1 - 960) * lean)}L${x1} ${top}V${beam}Z`, "tim"));
  main.push(p(`M${x0} ${top}H${x1}`));
  for (let x = x0 + 30; x < x1 - 6; x += 30) det.push(p(`M${n(x)} ${top}L${n(x - (x - 960) * lean)} ${n(back)}`));
  for (let i = 0; i < 3; i++) {
    let d = "", x = x0 + 8 + rand(i, top) * 50;
    while (x < x1 - 60) { const w = 70 + rand(x, i) * 200; d += `M${n(x)} ${n(top + (5.5 + i * 5.5) * sc)}H${n(Math.min(x1 - 8, x + w))}`; x += w + 12 + rand(x, i + 9) * 34; }
    det.push(p(d));
  }
  for (const x of piles) {
    const w = 11 * sc;
    main.push(p(`M${n(x - w)} ${beam}H${n(x + w)}V${foot}H${n(x - w)}Z`, "tim"));
    det.push(p(`M${n(x - w)} ${beam + 9}H${n(x + w)}M${n(x - 4)} ${beam + 20}V${foot - 8}M${n(x + 4)} ${beam + 16}V${foot - 16}`));
    det.push(p(`M${n(x - 32)} ${foot + 1}q8 -6 18 -5M${n(x + 32)} ${foot + 1}q-8 -6 -18 -5M${n(x - 24)} ${foot + 7}q24 7 48 0`));
  }
  for (const x of at) {
    const { w, h, drop } = L.board, y = top + drop;
    main.push(`<rect class="tim" x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="5"/>`);
    det.push(`<rect x="${x - w / 2 + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" rx="2.5"/>`);
    det.push(p(`M${x - w / 2 + 28} ${beam}V${y}M${x + w / 2 - 28} ${beam}V${y}`));
  }
}

/** A ramp from the stem to an arm. */
function ramp(a, b) {
  const [x0, y0] = a, [x1, y1] = b, m = 9;
  main.push(p(`M${x0} ${y0 - 20}L${x1} ${y1 - 20}V${y1 + 20}L${x0} ${y0 + 20}Z`, "tim"), p(`M${x0} ${y0}L${x1} ${y1}`));
  for (let i = 1; i < m; i++) { const t = i / m, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; det.push(p(`M${n(x)} ${n(y)}V${n(y - 20)}`)); }
  det.push(p(`M${x0 + 10} ${n(y0 + 8 + ((y1 - y0) * 10) / (x1 - x0))}L${x1 - 14} ${n(y1 + 8 - ((y1 - y0) * 14) / (x1 - x0))}`));
}

deck(L.yes, [802, 1155, 1475, 1784], 1);
ramp([L.stem.x1 - 2, L.stem.top], [L.yes.x0 + 2, L.yes.top]);
ramp([L.stem.x1 - 2, L.stem.top], [L.no.x0 + 2, L.no.top]);
deck(L.stem, [138, 322, 584], 1);
deck(L.no, [802, 1226], 1);
writePlate("landing", "The order, written last: a jetty that forks after the test", { con: screen(con), main: screen(main), det: screen(det) });
