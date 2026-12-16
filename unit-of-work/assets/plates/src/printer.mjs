// printer: THE BILL, PRINTED. One housing with four paper rolls on top and four slots in front.
// The receipts themselves are the scene's (frame 09): they come out of the slots to the length
// of what each try cost.
//
//   node assets/plates/src/printer.mjs

import { Sheet, writeSheet, view, hatch, ell, arc } from "./engrave.mjs";
import { mono } from "./lib.mjs";

export const SLOT = { y: 340, w: 212, x: [752, 1038, 1324, 1610] }; // where the paper comes out, by its middle
const p = view(606, 346, 1);
const W = 1152, D = 66, H = 72;
const sh = new Sheet();
const A = p(0, 0, 0), B = p(W, 0, 0), C = p(W, 0, H), E = p(0, 0, H), F = p(0, D, H), G = p(W, D, H), I = p(W, D, 0);
const lbl = [];
// the rolls, lying in their cradles behind the front edge
sh.stroke("main", [E, F, G, C]);
sh.add("det", hatch([E, C, G, F], 7, 0), 0.8);
for (const [i, x] of SLOT.x.entries()) {
  const w = 208, r = 31, cy = E[1] - 30, x0 = x - w / 2 + 12, x1 = x + w / 2 + 12;
  const body = [...arc(x0, cy, 1, 0, 0.1).slice(0, 0), [x0, cy - r], [x1, cy - r], ...ell(x1, cy, 12, r, -Math.PI / 2, Math.PI / 2, 3), [x0, cy + r], ...ell(x0, cy, 12, r, Math.PI / 2, Math.PI * 1.5, 3)];
  sh.face(body); sh.stroke("main", body, true, 2);
  sh.stroke("main", ell(x1, cy, 12, r), false, 2); sh.stroke("det", ell(x1, cy, 5, 12), false, 1.4);
  for (const k of [0.45, 0.66, 0.84]) sh.stroke("det", ell(x1, cy, 12 * k, r * k), false, 0.9);
  sh.add("det", [-0.62, -0.2, 0.3, 0.62, 0.8].map((k) => [[x0 - 11 * Math.sqrt(1 - k * k) + 2, cy + r * k], [x1 - 14, cy + r * k]]), 0.9);
  // the cradle's two arms
  for (const ax of [x0 - 17, x1 + 14]) { const a = [[ax, E[1] + 2], [ax + 3, cy - 6], [ax + 10, cy - 6], [ax + 13, E[1] + 2]]; sh.face(a); sh.stroke("main", a, false, 1.8); }
}
// the housing, in front of them
sh.face([A, B, C, E]); sh.stroke("main", [A, B, C, E], true);
sh.face([B, I, G, C]); sh.stroke("main", [B, I, G, C]); sh.add("det", hatch([B, I, G, C], 6, -64), 1);
sh.stroke("det", [p(8, 0, H - 8), p(W - 8, 0, H - 8)], false, 1.2);
for (const [i, x] of SLOT.x.entries()) {
  const plate = [[x - 62, E[1] + 16], [x + 62, E[1] + 16], [x + 62, E[1] + 46], [x - 62, E[1] + 46]];
  sh.stroke("main", plate, true, 1.6);
  lbl.push(mono(x + 1.5, E[1] + 38, `TRY ${i + 1}`, { anchor: "middle", size: 20, ls: 3, weight: 500 }));
  const s = [[x - SLOT.w / 2 - 8, SLOT.y - 10], [x + SLOT.w / 2 + 8, SLOT.y - 10], [x + SLOT.w / 2 + 8, SLOT.y], [x - SLOT.w / 2 - 8, SLOT.y]];
  sh.stroke("main", s, true, 1.6); sh.add("det", hatch(s, 4, 60), 1);
}
for (const x of [40, 323, 609, 895, W - 40]) { const [a, b] = p(x, 0, H / 2 + 2); sh.stroke("det", ell(a, b, 5.5, 5.5), false, 1.3); sh.add("det", [[[a - 3.5, b - 3.5], [a + 3.5, b + 3.5]]], 1.3); }
if (process.argv[1]?.endsWith("printer.mjs")) writeSheet("printer", "A bill printer with four paper rolls and four slots", sh, { lbl });
