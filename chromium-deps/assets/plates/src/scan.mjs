// Plate "scan": a scanned letter under a loupe, two copies of the same rows of dots, and two bars on
// one scale (frame 05).
//
//   node assets/plates/src/scan.mjs

import { writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { flat } from "./pen.mjs";
import { LETTER, code, letter, strip } from "./parts.mjs";
import { BAR, COLS, DOT, LANE, LET, LOUPE, PX, ROWS, STRIP, black } from "./scan-geo.mjs";

const q = flat(0, 0, 1), group = (p, w = 1.4) => [...p.main, `<g stroke-width="${w}">${p.det.join("")}</g>`];
const cells = (ox, oy, d, c0, c1, inset) => {
  let on = "", off = "";
  for (let r = 0; r < ROWS; r++) for (let c = c0; c < c1; c++) {
    const x = ox + (c - c0) * d, y = oy + r * d;
    if (black(r, c)) on += q.box(x + inset, y + inset, d - 2 * inset, d - 2 * inset); else off += q.poly([[x + d / 2 - 0.1, y + d / 2], [x + d / 2 + 0.1, y + d / 2]]);
  }
  return [q.el(off, { w: d * 0.17, k: "faint" }), q.el(on, { k: "solid", w: 0.1 })];
};
const lane = (y) => [q.el(q.box(PX - 6, y - 6, COLS * DOT + 12, ROWS * DOT + 12), { k: "surf", w: 1.6 }), ...cells(PX, y, DOT, 0, COLS, 1.2)];
const { x: lx, y: ly, r } = LOUPE, mini = 8;
const bar = (i, v) => { const w = v * BAR.s, y = BAR.y[i]; return [q.el(q.box(BAR.x, y, w, BAR.h), { k: "surf" }), q.el(q.shade(BAR.x, y, w, BAR.h, 8, -50), { w: 1.3 })]; };
writePlate("scan", "A scanned letter, its dots, and two times on one scale", {});
appendKeyed("scan", {
  letter: { w: 2.4, items: group(letter(flat(LET.x - LETTER.x * LET.s, LET.y - LETTER.y * LET.s, LET.s), { w: 1.6 }), 1.6) },
  cone: { w: 1.2, items: [q.el(q.poly([[lx + r * 0.5, ly - r * 0.87], [PX - 8, LANE[0] - 6]]), { k: "gone" }), q.el(q.poly([[lx + r * 0.62, ly + r * 0.79], [PX - 8, LANE[1] + ROWS * DOT + 6]]), { k: "gone" })] },
  loupe: { w: 2.6, items: [q.el(q.poly([[lx - r * 0.66, ly + r * 0.75], [lx - r * 0.66 - 62, ly + r * 0.75 + 72]]), { w: 13 }), q.el(q.poly([[lx - r * 0.66 - 4, ly + r * 0.75 + 4], [lx - r * 0.66 - 60, ly + r * 0.75 + 70]]), { w: 6, k: "lite" }), q.el(q.ring(lx, ly, r), { k: "surf" }), q.el(q.ring(lx, ly, r - 6), { w: 1.2 }), ...cells(lx - 6.5 * mini, ly - 2.5 * mini, mini, 16, 29, 0.5)] },
  laneA: { w: 1.6, items: lane(LANE[0]) },
  laneB: { w: 1.6, items: lane(LANE[1]) },
  barA: { w: 2.2, items: bar(0, 1.52) },
  barB: { w: 2.2, items: bar(1, 0.73) },
  strip: { w: 2, items: group(strip(q, STRIP.x, STRIP.y, STRIP.w, STRIP.h, 4)) },
  code: { w: 2.2, items: group(code(flat(1232, 188, 0.66)), 1.1) },
});
