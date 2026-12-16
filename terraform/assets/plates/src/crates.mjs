// crates: THIRTY-SIX TO ADD. A plot on the cloud with nothing on it, and thirty-six crates that a
// plan says it would put there, every one of them dashed. And the key for the test: a paper tag on
// a string.
//
//   node assets/plates/src/crates.mjs

import { plate } from "./plate.mjs";
import { box, circ, cloud, crate, lines, pegs, pth } from "./shapes.mjs";
import { COLS, DECK, FIRST, KEY, PITCH, ROWS, SIZE } from "./crates-geo.mjs";

const groups = {
  cloud: cloud(DECK.x, DECK.y, DECK.rx, 40, 84, { seed: 21, back: 8, front: 11, rise: 0.6 }),
  pegs: pegs(DECK.x, DECK.y + 14, PITCH[0] * COLS + 34, 38),
};
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
  const x = FIRST[0] + c * PITCH[0], y = FIRST[1] - r * PITCH[1], [w, h] = SIZE, k = w * 0.24, up = k * 0.55;
  groups[`k${r * COLS + c}`] = [ // a veil of paper, so that the cloud's far edge does not run through it
    pth(`M${x - w / 2} ${y}V${y - h}l${k} ${-up}h${w}v${h}l${-k} ${up}Z`, "ns vf", 0),
    crate(x, y, w, h, 0.24, "a", 2.2, 9, 6.5)];
}

const [kx, ky] = KEY;
groups.key = [
  pth(`M${kx + 30} ${ky - 7}H${kx + 134}L${kx + 142} ${ky}L${kx + 134} ${ky + 7}H${kx + 124}V${ky + 27}H${kx + 112}V${ky + 17}H${kx + 102}V${ky + 27}H${kx + 88}V${ky + 7}H${kx + 30}Z`, "m pf", 2.6),
  lines([[kx + 44, ky - 1, kx + 130, ky - 1]], "d", 1.3),
  box(kx + 30, ky - 12, 9, 24, 2, "m pf", 2.2),
  circ(kx, ky, 33, "m pf", 2.8), circ(kx, ky, 27, "d", 1.2), circ(kx, ky, 14, "m pf", 2.4),
];
plate("crates", "A plot on the cloud, and thirty-six dashed crates", {}, groups);
