// Plate "morning": half an hour of 3 December 2026, to scale. The changed line at one end, the
// browser at the other, the build between them (frame 13; times from lab/records.txt).
//
//   node assets/plates/src/morning.mjs

import { writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { flat } from "./pen.mjs";
import { LETTER, letter, strip, win } from "./parts.mjs";
import { BAR, PER, SPAN, STRIP, T, WIN13, X0, Y } from "./morning-geo.mjs";

const q = flat(0, 0, 1), v = flat(WIN13.x, WIN13.y, WIN13.s), group = (p, w) => [...p.main, `<g stroke-width="${w}">${p.det.join("")}</g>`];
let ticks = "";
for (let m = 0; m <= 40; m++) ticks += q.poly([[X0 + m * PER, Y], [X0 + m * PER, Y + ((m + 12) % 5 ? 8 : 16)]]);
const turn = (x, dir) => q.d("M", [x, Y], "L", [x, SPAN + 14], "C", [x, SPAN + 4], [x + dir * 4, SPAN], [x + dir * 14, SPAN]);

writePlate("morning", "Half an hour of 3 December, to scale", {});
appendKeyed("morning", {
  ruler: { w: 2, items: [q.el(q.poly([[X0 - 13, Y], [T.end + 13, Y]])), q.el(ticks, { w: 1.4 })] },
  strip: { w: 2, items: strip(q, STRIP.x, STRIP.y, STRIP.w, STRIP.h, 4).main },
  from: { w: 2.2, items: [q.el(q.poly([[T.line, STRIP.y + STRIP.h], [T.line, Y]])), q.el(q.ring(T.line, Y, 6), { k: "surf" })] },
  build: { w: 2.2, items: [q.el(q.box(T.begin, BAR.y, T.built - T.begin, BAR.h), { k: "surf" }), q.el(q.shade(T.begin, BAR.y, T.built - T.begin, BAR.h, 9, -50), { w: 1.3 })] },
  tests: { w: 1.6, items: [q.el(q.box(T.built, BAR.y, T.done - T.built, BAR.h), { k: "surf" })] },
  span: { w: 3.2, items: [q.el(q.d("M", [T.line + 14, SPAN], "L", [T.done - 14, SPAN])), q.el(turn(T.line, 1)), q.el(turn(T.done, -1))] },
  win: { w: 2.4, items: group(win(v), 1.3) },
  hole: { w: 1.8, items: [v.el(v.box(LETTER.x, LETTER.y, LETTER.w, LETTER.h), { k: "gone" })] },
  letter: { w: 2.2, items: group(letter(v, { w: 1 }), 1) },
  to: { w: 2.2, items: [q.el(q.poly([[T.done, WIN13.y + 490 * WIN13.s], [T.done, SPAN]])), q.el(q.ring(T.done, Y, 6), { k: "surf" })] },
  tie: { w: 1.6, items: [q.el(q.poly([[(T.begin + T.built) / 2, Y], [(T.begin + T.built) / 2, 768]]))] },
});
