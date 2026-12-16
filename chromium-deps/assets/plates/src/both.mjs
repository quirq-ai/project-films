// Plate "both": two machines that share one shelf. Each has the same file above it, the same label
// on its counter, and a jar: the desk's is full, the laptop's is still empty (frame 10).
//
//   node assets/plates/src/both.mjs

import { rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { flat } from "./pen.mjs";
import { desk, jar, laptop, roller } from "./parts.mjs";
import { CARD, COL, FILE, JAR, MACH, PLANK, cardX, jarX } from "./both-geo.mjs";
import { MINE, SH, SHIFT, place } from "./shelf-geo.mjs";

const q = flat(0, 0, 1), group = (p, w = 1.3) => [...p.main, `<g stroke-width="${w}">${p.det.join("")}</g>`];
const file = (x0) => {
  const x = x0 + (COL.w - FILE.w) / 2, y = FILE.y, r = 7, rows = [];
  for (let i = 0; i < 6; i++) if (i !== 3) rows.push(q.poly([[x + 26, y + 20 + i * 12.5], [x + 26 + 120 + 110 * rand(i, 5), y + 20 + i * 12.5]]));
  return [
    q.el(q.box(x + 8, y, FILE.w - 16, FILE.h), { k: "surf" }), ...group(roller(q, x, y, FILE.w, r), 1), ...group(roller(q, x, y + FILE.h, FILE.w, r), 1),
    q.el(rows.join(""), { w: 1.6 }), q.el(q.box(x + 14, y + 20 + 3 * 12.5 - 6, FILE.w - 28, 12, 1), { k: "tint hot" }), q.el(q.poly([[x + 26, y + 57.5], [x + 262, y + 57.5]]), { w: 2.6, k: "hot" }),
  ];
};
const card = (x) => [q.el(q.box(x, CARD.y, CARD.w, CARD.h, 4), { k: "surf" }), q.el(q.box(x + 7, CARD.y + 7, CARD.w - 14, CARD.h - 14, 2), { w: 1.1 })];
const plank = (x) => [q.el(q.box(x - 8, PLANK, COL.w + 16, 12, 2), { k: "surf" }), q.el(Array.from({ length: 8 }, (_, i) => q.poly([[x + 8 + i * 48, PLANK + 5 + 3 * rand(i, 2)], [x + 30 + i * 48, PLANK + 5 + 3 * rand(i, 2)]])).join(""), { w: 1 })];
const ghost = jar(flat(jarX.b, JAR.y, 1), JAR.w, JAR.h, { full: 0, label: false });
// the jar that the laptop takes is the one that stands in PDFium's place: same seed, same filling
const same = (x) => { const j = jar(flat(x, JAR.y, 1), JAR.w, JAR.h, { full: 0.5 + 0.5 * rand(MINE, 21), seed: MINE + 2 }); return [...j.main, `<g stroke-width="1.1">${j.det.join("")}</g>`]; };
const [mx, my] = place(MINE);
writePlate("both", "Two machines, one shelf, the same label", {});
appendKeyed("both", {
  fileA: { w: 2, items: file(COL.a) },
  fileB: { w: 2, items: file(COL.b) },
  plankA: { w: 2.1, items: plank(COL.a) },
  plankB: { w: 2.1, items: plank(COL.b) },
  cardA: { w: 2.2, items: card(cardX.a) },
  cardB: { w: 2.2, items: card(cardX.b) },
  jarA: { w: 2, items: same(jarX.a) },
  ghostB: { w: 2.2, items: ghost.main.map((s) => s.replace('class="surf"', 'class="gone"')) },
  jarB: { w: 2, items: same(jarX.b) },
  desk: { w: 2.3, items: group(desk(flat(MACH.desk.x, MACH.desk.y, MACH.desk.s))) },
  laptop: { w: 2.3, items: group(laptop(flat(MACH.lap.x, MACH.lap.y, MACH.lap.s))) },
  look: { w: 4, items: [q.el(q.box(mx + SHIFT - 10, my - 10, SH.w + 20, SH.h + 14, 4))] },
});
