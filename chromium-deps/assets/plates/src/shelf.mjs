// Plate "shelf": a pantry shelf of finished pieces, every jar with its label, and one place whose
// jar is missing (frames 09, 10 and 16). Plate "bigjar": one jar up close, its label still to be
// written (frame 09).
//
//   node assets/plates/src/shelf.mjs

import { rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { flat } from "./pen.mjs";
import { jar } from "./parts.mjs";
import { BIG, MINE, SH, SHW, SPARE, TAG, place } from "./shelf-geo.mjs";

const q = flat(0, 0, 1);
const X0 = SH.x - 16, X1 = SH.x + SHW + 16, TOP = SH.y - 12, BOT = SH.y + SH.rows * SH.py;
// the boards, their brackets and the two posts
const boards = [], grain = [];
for (let r = 1; r <= SH.rows; r++) {
  const y = SH.y + r * SH.py - 8;
  boards.push(q.el(q.box(X0 + 8, y, X1 - X0 - 16, 13, 2), { k: "surf" }));
  let s = "";
  for (let i = 0; i < 16; i++) { const u = X0 + 26 + i * 50 + 16 * rand(i, r), l = 18 + 26 * rand(i, r + 9); if (u + l < X1 - 14) s += q.poly([[u, y + 4 + 5 * rand(i, r + 4)], [u + l, y + 4 + 5 * rand(i, r + 4)]]); }
  grain.push(q.el(s));
  if (r < SH.rows) for (const u of [X0 + 12, X1 - 12]) grain.push(q.el(q.d("M", [u, y + 34], "L", [u, y + 13], "L", [u + (u < 500 ? 20 : -20), y + 13], "C", [u + (u < 500 ? 8 : -8), y + 16], [u + (u < 500 ? 4 : -4), y + 22], [u, y + 34]), { k: "surf" }));
}
const frame = [
  q.el(q.box(X0 - 6, TOP, 14, BOT - TOP + 8, 2), { k: "surf" }), q.el(q.box(X1 - 8, TOP, 14, BOT - TOP + 8, 2), { k: "surf" }),
  q.el(q.poly([[X0 - 14, TOP], [X1 + 14, TOP], [X1 + 6, TOP - 12], [X0 - 6, TOP - 12]], true), { k: "surf" }),
  ...boards, `<g stroke-width="1.1">${grain.join("")}${q.el([X0 + 1, X1 - 1].map((u) => q.poly([[u, TOP + 12], [u, BOT]])).join(""))}</g>`,
];
const one = (n) => {
  const [x, y] = place(n), j = jar(flat(x, y, 1), SH.w, SH.h, { full: 0.5 + 0.5 * rand(n, 21), seed: n + 2 });
  return `<g class="j${n === MINE ? " j-mine" : ""}" data-n="${n}">${j.main.join("")}<g stroke-width="1.1">${j.det.join("")}</g></g>`;
};
const jars = Array.from({ length: SH.cols * SH.rows }, (_, n) => n).filter((n) => n !== SPARE);
const [mx, my] = place(MINE), ghost = jar(flat(mx, my, 1), SH.w, SH.h, { full: 0, label: false });
writePlate("shelf", "A shelf of finished pieces, each with its label", {});
appendKeyed("shelf", {
  frame: { w: 2.3, items: frame },
  jars: { w: 1.9, items: jars.filter((n) => n !== MINE).map(one) },
  mine: { w: 2.1, items: [one(MINE)] },
  hole: { w: 2.4, items: ghost.main.map((s) => s.replace('class="surf"', 'class="gone"').replace("<path", '<path data-hole="1"')) },
});

// ---------------------------------------------------------------- one jar, up close
const b = flat(BIG.x, BIG.y, 1), big = jar(b, BIG.w, BIG.h, { label: false, full: 0.9, seed: 5, big: true });
const shine = q.el(q.d("M", [BIG.x + 30, BIG.y + 262], "L", [BIG.x + 30, BIG.y + 520]) + q.poly([[BIG.x + BIG.w - 30, BIG.y + 240], [BIG.x + BIG.w - 30, BIG.y + 400]]), { w: 1.4 });
const { x, y, w, h } = TAG;
const rule = (v) => q.poly([[x + 22, v], [x + w - 22, v]]);
// what goes in, as three small signs: a prompt, a press, sheets of code
const icon = {
  command: [q.el(q.box(x + 26, 412, 46, 36, 4), { k: "surf" }), q.el(q.poly([[x + 35, 422], [x + 44, 430], [x + 35, 438]]) + q.poly([[x + 48, 438], [x + 62, 438]]), { w: 2 })],
  compiler: [q.el(q.box(x + 28, 534, 42, 12, 2), { k: "surf" }), q.el(q.poly([[x + 34, 534], [x + 34, 510]]) + q.poly([[x + 64, 534], [x + 64, 510]])), q.el(q.box(x + 29, 502, 40, 9, 2), { k: "surf" }), q.el(q.poly([[x + 49, 511], [x + 49, 526]]) + q.poly([[x + 40, 526], [x + 58, 526]]), { w: 2.6 })],
  files: [0, 1, 2].map((i) => q.el(q.poly([[x + 44 - i * 8, 576 + i * 6], [x + 62 - i * 8, 576 + i * 6], [x + 70 - i * 8, 584 + i * 6], [x + 70 - i * 8, 606 + i * 6], [x + 44 - i * 8, 606 + i * 6]], true), { k: "surf", w: 1.8 })),
};
writePlate("bigjar", "One jar up close, with its label", {});
appendKeyed("bigjar", {
  glass: { w: 2.8, items: [...big.main, `<g stroke-width="1.3">${big.det[0]}${big.det[1]}</g>`, shine] },
  fill: { w: 1.6, items: [big.det.find((s) => s.includes("stuff")) ?? ""] },
  tag: { w: 2.4, items: [q.el(q.box(x, y, w, h, 4), { k: "surf" }), q.el(q.box(x + 8, y + 8, w - 16, h - 16, 2), { w: 1.1 }), q.el(rule(478) + rule(562) + rule(632), { w: 1.1 })] },
  slot: { w: 2.2, items: [q.el(q.box(x + 148, 660, w - 178, 56, 3), { k: "gone" })] },
  iCommand: { w: 1.8, items: icon.command },
  iCompiler: { w: 1.8, items: icon.compiler },
  iFiles: { w: 1.8, items: icon.files },
});
