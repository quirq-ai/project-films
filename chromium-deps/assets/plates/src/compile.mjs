// Plate "compile": what compiling is, in one strip: code, and the piece made from it; beside it a
// laptop with a working day to fill (frame 08).
//
//   node assets/plates/src/compile.mjs

import { arrowHead, path_, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { flat } from "./pen.mjs";
import { code, laptop } from "./parts.mjs";
import { CARD, DAY8, LAP8 } from "./compile-geo.mjs";

const q = flat(0, 0, 1), group = (p, w = 1.4) => [...p.main, `<g stroke-width="${w}">${p.det.join("")}</g>`];
const { a, b, y, h } = CARD, f = 18;
const seg = DAY8.w / 8;
writePlate("compile", "Code becomes a piece a computer can run; a laptop needs a working day for all of them", {});
appendKeyed("compile", {
  new: { w: 2.4, items: group(code(flat(1172, 198, 1)), 1.4) },
  cardA: { w: 2.2, items: [q.el(q.poly([[a.x, y], [a.x + a.w - f, y], [a.x + a.w, y + f], [a.x + a.w, y + h], [a.x, y + h]], true), { k: "surf" }), q.el(q.poly([[a.x + a.w - f, y], [a.x + a.w - f, y + f], [a.x + a.w, y + f]]), { w: 1.4 })] },
  arrow: { w: 2.4, items: [path_(`M${a.x + a.w + 12} ${y + h / 2}H${b.x - 14}` + arrowHead(b.x - 14, y + h / 2, 0, 12))] },
  cardB: { w: 2.2, items: [q.el(q.box(b.x, y, b.w, h, 3), { k: "surf" }), q.el(q.box(b.x + 5, y + 5, b.w - 10, h - 10, 2), { w: 1.1 }), ...[[14, 14], [b.w - 14, 14], [14, h - 14], [b.w - 14, h - 14]].map(([u, v]) => q.el(q.ring(b.x + u, y + v, 2.6), { w: 1.2 }))] },
  laptop: { w: 2.2, items: group(laptop(flat(LAP8.x, LAP8.y, LAP8.s)), 1) },
  day: { w: 1.8, items: [q.el(q.box(DAY8.x, DAY8.y, DAY8.w, DAY8.h), { k: "surf" }), q.el(Array.from({ length: 7 }, (_, i) => q.poly([[DAY8.x + seg * (i + 1), DAY8.y], [DAY8.x + seg * (i + 1), DAY8.y + DAY8.h]])).join(""), { w: 1.1 })] },
  hours: { w: 1.4, items: [q.el(q.shade(DAY8.x, DAY8.y, seg * 7, DAY8.h, 6.5, -50)), q.el(q.shade(DAY8.x + seg * 7, DAY8.y, seg, DAY8.h, 13, -50), { w: 1 })] },
});
