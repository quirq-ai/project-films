// Plate "quay": the disk. One stone quay across the whole frame, and on it the four files of
// beacon, each a sealed crate. The crates are keyed (K-c1 to K-c4) so that a scene can bring
// them ashore or take them away; nothing about a crate is ever redrawn.
import { P, rand, writePlate, path_ } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { DECK, FILES, crateArt } from "./stage-geo.mjs";

const X0 = 110, X1 = 1810;
const main = [path_(`M${X0},${DECK}H${X1}`), path_(`M${X0},${DECK + 25}H${X1}`)];
const det = [path_(`M${X0},${DECK + 6}H${X1}`)];
let joints = "", chisel = "";
for (let x = X0 + 74, i = 0; x < X1 - 20; x += 96 + rand(i, 9) * 44, i++) joints += `M${P(x, DECK + 6)}V${DECK + 25}`;
for (let i = 0; i < 150; i++) {
  const x = X0 + 8 + rand(i, 21) * (X1 - X0 - 30), y = DECK + 10 + rand(i, 22) * 11;
  chisel += `M${P(x, y)}l${(3 + rand(i, 23) * 6).toFixed(1)},${(rand(i, 24) * 2 - 1).toFixed(1)}`;
}
det.push(path_(joints), path_(chisel));

writePlate("quay", "A quay with four sealed crates: the files of one push", { main, det });
appendKeyed("quay", Object.fromEntries(FILES.map((f) => {
  const a = crateArt(f);
  return [f.key, { w: 1.6, items: [`<g class="body">${a.body}</g>`, `<g class="seal">${a.seal}</g>`, `<g class="tag">${a.tag}</g>`] }];
})));
