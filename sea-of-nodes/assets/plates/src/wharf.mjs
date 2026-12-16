// wharf: THE LIST. A timber wharf with five numbered places in a row, seen from the water: the
// steps of the typed program stand on it in the order they were typed. The boards under the
// places wait empty; the scenes write the number, the name and the code on them.
// Drawn in screen pixels (parts.mjs, STAGE).
//
//   node assets/plates/src/wharf.mjs

import { writePlate, rand, r1 as n } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { screen, waves, WHARF as G } from "./parts.mjs";

const p = (d) => `<path d="${d}"/>`;
const con = [], main = [], det = [], lbl = [];
const { x0, x1, back, top, beam, foot, at, board: B } = G;

// ---------------------------------------------------------------- the water behind and below
con.push(p(`M${x0} ${G.hy}H${x1}`));
con.push(...waves(x0, x1, G.hy + 14, back - 8, { seed: 4, hy: G.hy - 150, dense: 0.8 }));

// ---------------------------------------------------------------- the deck, seen from a little above
main.push(p(`M${x0 + 16} ${back}H${x1 - 16}`), p(`M${x0} ${top}H${x1}`), p(`M${x0} ${top}V${beam}`), p(`M${x1} ${top}V${beam}`), p(`M${x0} ${beam}H${x1}`));
for (let x = x0 + 34; x < x1; x += 34) det.push(p(`M${n(x)} ${top}L${n(x - (x - 960) * 0.019)} ${back}`));
// the front beam: its grain, and a bolt over every pile
for (let i = 0; i < 4; i++) {
  let d = "", x = x0 + 8 + rand(i, 2) * 60;
  while (x < x1 - 80) { const w = 90 + rand(x, i) * 260; d += `M${n(x)} ${n(top + 6 + i * 5)}H${n(Math.min(x1 - 8, x + w))}`; x += w + 14 + rand(x, i + 9) * 40; }
  det.push(p(d));
}

// ---------------------------------------------------------------- the piles, and the water at their feet
const piles = [x0 + 25, ...at.slice(1).map((x, i) => (x + at[i]) / 2), x1 - 25];
for (const [i, x] of piles.entries()) {
  const w = 15;
  main.push(p(`M${x - w} ${beam}V${foot}`), p(`M${x + w} ${beam}V${foot}`));
  det.push(p(`M${x - w} ${beam + 12}H${x + w}M${x - w} ${beam + 19}H${x + w}`));
  let g = "";
  for (let k = 0; k < 4; k++) { const gx = x - w + 6 + k * 6, y = beam + 26 + rand(i * 7 + k, 3) * 14; g += `M${n(gx)} ${n(y)}V${n(y + 20 + rand(k + i, 5) * 26)}M${n(gx)} ${n(y + 60)}V${n(foot - 4)}`; }
  det.push(p(g), `<circle cx="${x}" cy="${top + 14}" r="4"/>`);
  det.push(p(`M${x - 34} ${foot}q8 -6 17 -6M${x + 34} ${foot}q-8 -6 -17 -6M${x - 24} ${foot + 8}q24 8 48 0`));
}
for (const y of [foot + 2, foot + 14]) {
  let d = "";
  for (let i = 0; i + 1 < piles.length; i++) { let x = piles[i] + 52 + rand(i, y) * 40; while (x < piles[i + 1] - 80) { const l = 34 + rand(x, 3) * 26; d += `M${n(x)} ${y}q${n(l / 2)} -6 ${n(l)} 0`; x += l + 30 + rand(x, y) * 70; } }
  det.push(p(d));
}

// ---------------------------------------------------------------- a board under every place
for (const x of at) {
  main.push(`<rect x="${x - B.w / 2}" y="${B.y}" width="${B.w}" height="${B.h}" rx="6"/>`);
  det.push(`<rect x="${x - B.w / 2 + 6}" y="${B.y + 6}" width="${B.w - 12}" height="${B.h - 12}" rx="3"/>`);
  det.push(p(`M${x - B.w / 2 + 34} ${beam}V${B.y}M${x - B.w / 2 + 40} ${beam}V${B.y}`), p(`M${x + B.w / 2 - 34} ${beam}V${B.y}M${x + B.w / 2 - 40} ${beam}V${B.y}`));
}

writePlate("wharf", "The list: a timber wharf with five numbered places", { con: screen(con), main: screen(main), det: screen(det), lbl });

// ---------------------------------------------------------------- the boxes compilers cut the list into
// Three open crates around the places. Each is a keyed group, so it can close on its word.
const crate = ([a, b], i) => {
  const t = G.box.top, f = top + 4, w = 15, items = [];
  const X0 = a, X1 = b;
  const bar = (x, y, ww, h) => `<rect class="tim" x="${n(x)}" y="${n(y)}" width="${n(ww)}" height="${n(h)}" rx="2"/>`;
  items.push(bar(X0, t, X1 - X0, w + 5), bar(X0, t + w + 5, w, f - t - w - 5), bar(X1 - w, t + w + 5, w, f - t - w - 5), bar(X0, f - 24, X1 - X0, 24));
  let g = "";
  for (const y of [t + 7, t + 13, f - 17, f - 10, f - 5]) { let x = X0 + 10; while (x < X1 - 30) { const l = 40 + rand(x, y) * 130; g += `M${n(x)} ${y}H${n(Math.min(X1 - 10, x + l))}`; x += l + 18; } }
  items.push(`<path class="gr" d="${g}" stroke-width="1"/>`);
  for (const x of [X0 + w / 2, X1 - w / 2]) for (const y of [t + 10, f - 12]) items.push(`<circle class="na" cx="${x}" cy="${y}" r="2.6" stroke-width="1.4"/>`);
  return [`box${i + 1}`, { w: 2.4, items: screen(items) }];
};
appendKeyed("wharf", Object.fromEntries(G.box.at.map(crate)));
