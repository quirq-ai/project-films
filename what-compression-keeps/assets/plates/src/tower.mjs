// tower: ONE NIGHT'S LOG. The lighthouse cut open, its three things wired to a recorder that
// writes a line a minute for each. The paper itself is the scene's (src/scenes/_paper.mjs).
//
//   node assets/plates/src/tower.mjs

import { Sheet, writeSheet, hatch, circ, arc } from "./engrave.mjs";
import { mono } from "./lib.mjs";
import { tower, rocks, TOWER, REC, WIRES } from "./tower-geo.mjs";

const sh = new Sheet();
// ground
sh.add("con", [[[-130, 852], [1730, 852]]]);
sh.add("det", Array.from({ length: 4 }, (_, i) => [[560 + i * 30, 859 + i * 6], [1190 - i * 44, 859 + i * 6]]));
tower(sh, TOWER);
rocks(sh, 24, 236, 852, 66, 4);
rocks(sh, 420, 560, 852, 44, 7);

// the recorder
const { x, y, w, h } = REC, r = 12;
const body = [...arc(x + r, y + r, r, Math.PI, Math.PI * 1.5, 3), ...arc(x + w - r, y + r, r, -Math.PI / 2, 0, 3), [x + w, y + h], [x, y + h]];
sh.face(body); sh.stroke("main", body, true);
sh.add("det", [[[x + 10, y + h - 9], [x + w - 10, y + h - 9]]]);
for (const X of [x + 26, x + w - 66]) { const q = [[X, y + h], [X + 40, y + h], [X + 36, 852], [X + 4, 852]]; sh.face(q); sh.stroke("main", q, true, 1.9); }
const lip = [[744, REC.slot], [1106, REC.slot], [1106, y], [744, y]];
sh.face(lip); sh.stroke("main", lip, true, 1.9);
sh.add("det", hatch([[746, REC.slot + 5], [1104, REC.slot + 5], [1104, y], [746, y]], 5, -60));
sh.add("det", hatch([[x + w - 22, y + 10], [x + w - 3, y + 10], [x + w - 3, y + h - 12], [x + w - 22, y + h - 12]], 5, -60));
for (const [a, b] of REC.keys) { sh.stroke("main", circ(a, b, 11, 2), false, 1.9); sh.stroke("det", circ(a, b, 6.5, 2)); }
const [cx, cy, cr] = REC.clock;
sh.stroke("main", circ(cx, cy, cr, 3), false, 1.9);
sh.add("det", Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return [[cx + (cr - 4) * Math.cos(a), cy + (cr - 4) * Math.sin(a)], [cx + (cr - (i % 3 ? 7 : 10)) * Math.cos(a), cy + (cr - (i % 3 ? 7 : 10)) * Math.sin(a)]]; }));
for (const [a, b] of REC.plugs) { const q = [[a - 12, b - 6], [a, b - 6], [a, b + 6], [a - 12, b + 6]]; sh.face(q); sh.stroke("main", q, true, 1.9); }

// the three wires, thin until the voice names what they come from
const thin = (d) => ({ w: 1.5, items: [`<path d="${d}"/>`] });
writeSheet("tower", "A lighthouse cut open, with a recorder that writes its log", sh, {
  under: { "wire-wind": thin(WIRES.wind), "wire-lamp": thin(WIRES.lamp) },
  over: { "wire-door": thin(WIRES.door) },
  lbl: REC.keys.map(([a], i) => mono(a, 831, ["LAMP", "WIND", "DOOR"][i], { anchor: "middle", size: 19, ls: 2, weight: 500 })),
});
