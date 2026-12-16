// Plate "robot": the file on its rollers, a rail above it, and the robot that rewrites one line: a
// plotter's carriage with two dials and a pen (frame 06).
//
//   node assets/plates/src/robot.mjs

import { writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { flat } from "./pen.mjs";
import { roller } from "./parts.mjs";
import { BOT, BOT_W, DAY, R, RAIL, RW, TOP, X, hour, row } from "./robot-geo.mjs";

const q = flat(0, 0, 1), group = (p, w = 1.4) => [...p.main, `<g stroke-width="${w}">${p.det.join("")}</g>`];
// the robot's own zero is its pen: x 0, so a pen at x is a robot moved by x
const y0 = RAIL.y, b = { x: -BOT_W / 2, y: y0 + 16, w: BOT_W, h: 66 }, tip = row(1);
const dial = (cx, a) => [q.el(q.ring(cx, b.y + 33, 20), { k: "surf" }), q.el(q.ring(cx, b.y + 33, 13), { w: 1.2 }), q.el(q.ring(cx + 5 * Math.cos(a), b.y + 33 + 5 * Math.sin(a), 4.6), { k: "solid" }), q.el(Array.from({ length: 12 }, (_, i) => { const t = (i * Math.PI) / 6; return q.poly([[cx + 15.5 * Math.cos(t), b.y + 33 + 15.5 * Math.sin(t)], [cx + 18 * Math.cos(t), b.y + 33 + 18 * Math.sin(t)]]); }).join(""), { w: 1 })];
const arm = [
  q.el(q.box(-6, b.y + 58, 12, tip - b.y - 106, 2), { k: "surf", w: 2 }), q.el(q.shade(-4, b.y + 62, 8, tip - b.y - 114, 7, 20), { w: 0.9 }),
  q.el(q.poly([[-12, tip - 52], [12, tip - 52], [12, tip - 34], [4, tip - 10], [0, tip], [-4, tip - 10], [-12, tip - 34]], true), { k: "surf", w: 2.2 }), q.el(q.poly([[0, tip - 24], [0, tip - 2]]) + q.poly([[-12, tip - 36], [12, tip - 36]]), { w: 1.2 }),
];
writePlate("robot", "A robot on a rail rewrites one line of the file", {});
appendKeyed("robot", {
  rail: { w: 2.2, items: [q.el(q.poly([[RAIL.x0, y0 - 4], [RAIL.x1, y0 - 4]]) + q.poly([[RAIL.x0, y0 + 4], [RAIL.x1, y0 + 4]])), q.el(q.box(RAIL.x0 - 10, y0 - 12, 14, 24, 2), { k: "surf" }), q.el(q.box(RAIL.x1 - 4, y0 - 12, 14, 24, 2), { k: "surf" }), q.el(Array.from({ length: 84 }, (_, i) => q.poly([[RAIL.x0 + 14 + i * 20, y0 + 4], [RAIL.x0 + 14 + i * 20, y0 + 9]])).join(""), { w: 1.1 })] },
  paper: { w: 2.2, items: [q.el(q.poly([[X + 14, TOP], [X + RW - 14, TOP], [X + RW - 14, BOT], [X + 14, BOT]], true), { k: "surf", x: 'stroke="none"' }), q.el(q.poly([[X + 14, TOP], [X + 14, BOT]]) + q.poly([[X + RW - 14, TOP], [X + RW - 14, BOT]]))] },
  rollers: { w: 2.4, items: [...group(roller(q, X, TOP - R, RW, R)), ...group(roller(q, X, BOT + R, RW, R))] },
  arm: { w: 2.2, items: arm },
  bot: { w: 2.6, items: [q.el(q.ring(-48, y0, 10), { k: "surf" }), q.el(q.ring(48, y0, 10), { k: "surf" }), q.el(q.box(-10, b.y + 50, 20, 60, 3), { k: "surf", w: 2.2 }), q.el(q.poly([[-10, b.y + 100], [10, b.y + 100]]), { w: 1.2 }), q.el(q.ring(-48, y0, 2.6) + q.ring(48, y0, 2.6), { w: 1.4 }), q.el(q.box(b.x, b.y, b.w, b.h, 12), { k: "surf" }), q.el(q.box(b.x + 5, b.y + 5, b.w - 10, b.h - 10, 8), { w: 1.1 }), ...dial(-38, 1.1), ...dial(38, 1.9), q.el([0, 1, 2].map((i) => q.poly([[-8, b.y + 26 + i * 7], [8, b.y + 26 + i * 7]])).join(""), { w: 1.4 })] },
  day: { w: 2.2, items: [q.el(q.poly([[DAY.x, DAY.y], [DAY.x + DAY.w, DAY.y]])), q.el(Array.from({ length: 25 }, (_, i) => q.poly([[hour(i * 60), DAY.y], [hour(i * 60), DAY.y + (i % 6 ? 7 : 14)]])).join(""), { w: 1.4 })] },
});
