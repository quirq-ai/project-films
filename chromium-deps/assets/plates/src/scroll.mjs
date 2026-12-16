// Plate "scroll": the file as one long roll of paper, the exact copy one of its lines stands for,
// and two machines that follow it (frame 04).
//
//   node assets/plates/src/scroll.mjs

import { writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { flat } from "./pen.mjs";
import { code, desk, laptop, roller } from "./parts.mjs";
import { BOT, CODE, DESK, LAP, MID, R, RW, TOP, X } from "./scroll-geo.mjs";

const q = flat(0, 0, 1), group = (p, w = 1.4) => [...p.main, `<g stroke-width="${w}">${p.det.join("")}</g>`];
const screen = (m, u, v) => [m.x + u * m.s, m.y + v * m.s];
writePlate("scroll", "The file, the copy its line stands for, and two machines", {});
const [dx, dy] = screen(DESK, 112, 74), [lx, ly] = screen(LAP, 150, 81);
appendKeyed("scroll", {
  paper: { w: 2.2, items: [q.el(q.poly([[X + 14, TOP], [X + RW - 14, TOP], [X + RW - 14, BOT], [X + 14, BOT]], true), { k: "surf", x: 'stroke="none"' }), q.el(q.poly([[X + 14, TOP], [X + 14, BOT]]) + q.poly([[X + RW - 14, TOP], [X + RW - 14, BOT]]))] },
  rollA: { w: 2.4, items: group(roller(q, X, TOP - R, RW, R)) },
  rollB: { w: 2.4, items: group(roller(q, X, BOT + R, RW, R)) },
  desk: { w: 2.4, items: group(desk(flat(DESK.x, DESK.y, DESK.s))) },
  laptop: { w: 2.4, items: group(laptop(flat(LAP.x, LAP.y, LAP.s))) },
  code: { w: 2.4, items: group(code(flat(CODE.x, CODE.y, 0.92))) },
  thread: { w: 2.8, items: [q.el(q.poly([[X + RW + 4, MID], [CODE.x - 12, MID]]))] },
  threads: { w: 2.8, items: [q.el(q.d("M", [CODE.x + 88, MID - 12], "C", [CODE.x + 140, MID - 12], [CODE.x + 100, DESK.y + 74 * DESK.s], [DESK.x - 10, DESK.y + 74 * DESK.s])), q.el(q.d("M", [CODE.x + 88, MID + 16], "C", [CODE.x + 140, MID + 16], [CODE.x + 100, LAP.y + 81 * LAP.s], [LAP.x + 12, LAP.y + 81 * LAP.s]))] },
  inDesk: { w: 2, items: group(code(flat(dx - 88, dy - 38, 0.78)), 1.1) },
  inLap: { w: 2, items: group(code(flat(lx - 88, ly - 38, 0.78)), 1.1) },
});
