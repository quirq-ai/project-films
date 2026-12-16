// tank: POSTGRES, ONE PILE FOR EVERYONE. The same machine, but the glass between the tubes is gone
// and all three listeners read from one pile. Keyed groups: walls (what divided it, at first), s8
// (the scale to 8 GB), pile (the kettle is the lowest card: the first one the report has not read),
// r12 (where the receipt and the box have got to, at the top) and r3 (the report, at the bottom).
//
//   node assets/plates/src/tank.mjs

import { Sheet, line, poly, rect, rrect, hatch, mono, circ } from "./ink.mjs";
import { tube } from "./parts.mjs";
import { T, level } from "./tubes-geo.mjs";
import { machine, slabs } from "./machine.mjs";

const s = new Sheet("tank", "One pile on disk, shared by all three listeners");
Object.assign(s.w, { up: 2.4, o1: 2, o2: 2, o3: 2, s8: 1.8, pile: 1.5, r12: 2.4, r3: 2.8 });
machine(s);
const x0 = T.cx[0] - T.tw / 2, x1 = T.cx[2] + T.tw / 2;
tube(s, (x0 + x1) / 2, T.t0, T.t1, x1 - x0, { collar: 18, lip: 10 });

s.put(slabs((x0 + x1) / 2, x1 - x0 - 22, T.rows, { kettle: 0, seed: 5 }), "pile");
// what divided it: two strips of the dark panel with the glass edges on either side
for (const [a, b] of [[T.cx[0] + T.tw / 2, T.cx[1] - T.tw / 2], [T.cx[1] + T.tw / 2, T.cx[2] - T.tw / 2]]) {
  s.put(`<path class="bf" stroke="none" d="M${a} ${T.t0}H${b}V${T.t1}H${a}Z"/>`, "walls");
  s.add("walls", hatch(rect(a, T.t0, b - a, T.t1 - T.t0), 8, 90), { w: 1.3 });
  s.add("walls", [line(a, T.t0, a, T.t1), line(b, T.t0, b, T.t1)]);
}
const sx = x1 + 12;
s.put(`<rect class="bf" x="${sx}" y="${T.t0 - 4}" width="20" height="${T.t1 - T.t0 + 6}" stroke-width="1.6"/>`, "s8");
for (let m = 0; m <= 32; m++) { const y = level(m / 32), big = m % 8 === 0; s.add("s8", line(sx, y, sx + (big ? 20 : m % 4 === 0 ? 13 : 7), y), { w: big ? 2 : 1.1 }); }

// the readers' places: a clamp on the scale and a rod out to a name
for (const [key, names, cls] of [["r12", "RECEIPT, BOX", ""], ["r3", "REPORT", "a"]]) {
  const y = level(key === "r12" ? 1 : 0) - (key === "r3" ? 0 : 0), w = key === "r12" ? 196 : 124;
  s.put(`<g class="rd"><path class="${cls ? "af" : "sf"}" d="M${sx - 10} ${y}L${sx + 4} ${y - 9}H${sx + 26}V${y + 9}H${sx + 4}Z"/><path class="${cls}" d="M${sx + 26} ${y}H${T.right}"/><rect class="${cls ? "af" : "sf"}" x="${T.right}" y="${y - 22}" width="${w}" height="44" rx="6"/>${mono(T.right + w / 2, y + 7, names, { a: "middle", size: 20, ls: 2, weight: 600, cls: cls ? "ta" : "" })}</g>`, key);
}
s.save();
