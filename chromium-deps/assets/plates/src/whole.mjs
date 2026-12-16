// Plate "whole": the file and the shelf, the two halves of the answer, on either side of the browser
// (frame 17).
//
//   node assets/plates/src/whole.mjs

import { rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { flat } from "./pen.mjs";
import { jar, list } from "./parts.mjs";
import { FILE17, MID, SHELF17, WHOLE } from "./whole-geo.mjs";

const q = flat(0, 0, 1), s = SHELF17, boards = [], jars = [], mine = [];
for (let r = 0; r < s.rows; r++) {
  const y = s.y + (r + 1) * s.py;
  boards.push(q.el(q.box(s.x - 10, y, s.cols * s.px + 20, 12, 2), { k: "surf" }));
  for (const u of [s.x + 22, s.x + s.cols * s.px - 22]) boards.push(q.el(q.d("M", [u - 8, y + 12], "L", [u + 8, y + 12], "L", [u, y + 28], "Z"), { k: "surf", w: 1.5 }));
  for (let c = 0; c < s.cols; c++) {
    const n = r * s.cols + c, j = jar(flat(s.x + c * s.px + (s.px - s.w) / 2, y - s.h, 1), s.w, s.h, { full: 0.5 + 0.5 * rand(n, 21), seed: n + 5 });
    (n === 5 ? mine : jars).push(`<g class="j">${j.main.join("")}<g stroke-width="1.1">${j.det.join("")}</g></g>`);
  }
}
const f = list(q, FILE17, 15, 10);
const arrow = (x0, x1) => { const d = Math.sign(x1 - x0); return [q.el(q.poly([[x0, MID.y], [x1, MID.y]])), q.el(q.poly([[x1 - d * 15, MID.y - 9], [x1, MID.y], [x1 - d * 15, MID.y + 9]]))]; };
writePlate("whole", "The file, the browser, the shelf", {});
appendKeyed("whole", {
  list: { w: 2.2, items: [...f.main, `<g stroke-width="1.2">${f.det.join("")}</g>`] },
  boards: { w: 2.1, items: boards },
  jars: { w: 1.9, items: jars },
  mine: { w: 1.9, items: mine },
  a1: { w: 2.4, items: arrow(FILE17.x + FILE17.w + 40, WHOLE.x - 20) },
  a2: { w: 2.4, items: arrow(s.x - 34, WHOLE.x + 640 * WHOLE.s + 20) },
});
