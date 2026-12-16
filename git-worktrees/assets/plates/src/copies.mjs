// copies: FIVE HISTORIES. A small cabinet under each of the five desks, with the same 16 x 16
// drawers as the one cabinet, so that it can grow into it: the first commit is lit in all of
// them, each copy's own commit (class own) only in its own.
//
//   node assets/plates/src/copies.mjs

import { COPY, CX, FIVE, FLOOR, JOBS, SHOP } from "./stage-geo.mjs";
import { P, cls, part, path_, rect, writeStage } from "./stage.mjs";

const { cell: c, w, y, e, cap } = COPY, HEX = "0123456789abcdef";
const all = {};
JOBS.forEach((j, i) => {
  const x = CX[i] - w / 2, L = x - e, W = w + 2 * e;
  const at = (id) => rect(x + HEX.indexOf(id[1]) * c + 0.4, y + HEX.indexOf(id[0]) * c + 0.4, c - 0.8, c - 0.8, 0.6);
  let lines = "";
  for (let n = 0; n <= 16; n++) lines += `M${P(x + n * c, y)}V${y + w}M${P(x, y + n * c)}H${x + w}`;
  all["c-" + j] = [
    part({ m: [cls("f", rect(L + 4, y + w + e, 11, FLOOR - y - w - e, 1), rect(L + W - 15, y + w + e, 11, FLOOR - y - w - e, 1)), cls("f", rect(L, y - e, W, w + 2 * e, 1)), cls("f", rect(L - 2, y - e - cap, W + 4, cap, 1))], w: 1.8 }),
    `<g class="d" stroke-width="0.7">${path_(lines)}</g>`,
    `<g class="a" stroke-width="1.2">${cls("lit", at(SHOP))}</g><g class="a own" stroke-width="1.2">${cls("lit", at(FIVE[j]))}</g>`,
  ];
});
writeStage("copies", "Five copies, each with a history of its own", all);
