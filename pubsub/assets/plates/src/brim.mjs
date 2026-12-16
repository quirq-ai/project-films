// brim: THE FULL PILE. The same tank from the side, filled to the top, with the inlet blocked. The
// lamp, the next sale, waits at the left, and its sale and its announcement are two halves of one
// step. Keyed groups: lamp, two (the two halves), link (what joins them), go (the way in), stop
// (the bar across it).
//
//   node assets/plates/src/brim.mjs

import { Sheet, line, poly, rect, rrect, circ, hatch, mono, disp, r1, rand } from "./ink.mjs";
import { tube, plaque, lamp } from "./parts.mjs";
import { B } from "./brim-geo.mjs";

const s = new Sheet("brim", "A full pile, and a sale that cannot be saved");
Object.assign(s.w, { lamp: 2.4, two: 2.4, link: 3, go: 2.6, stop: 4, pile: 1.5 });
const { x, w, y0, y1 } = B, x1 = x + w;
s.add("con", line(820, y1, 1210, y1));
s.solid("main", rect(x, y0, w, y1 - y0));
const side = poly([[x1, y0], [x1 + 20, y0 - 9], [x1 + 20, y1], [x1, y1]], true);
s.solid("main", side); s.add("det", hatch(side, 7, -62)); s.add("main", poly([[x, y0], [x + 20, y0 - 9], [x1 + 20, y0 - 9]]));
s.solid("main", rect(x - 8, y0, w + 16, 12)); s.add("det", line(x - 4, y0 + 6, x1 + 4, y0 + 6));
plaque(s, x + w / 2, y0 + 46, w - 60, 50);
const pane = rect(x + 16, y0 + 84, w - 32, B.t1 - y0 - 84 + 26);
s.add("main", pane); s.add("det", hatch(pane, 8, 90));
tube(s, x + w / 2, B.t0, B.t1, w - 68, { collar: 14, lip: 8 });
s.add("main", line(x, y1 - 66, x1, y1 - 66));
s.add("det", [0, 1, 2, 3].map((i) => line(x + 40, y1 - 52 + i * 10, x1 - 40, y1 - 52 + i * 10)));
s.solid("main", rect(x - 10, y1 - 14, w + 20, 14));
// the pile, to the brim; the lowest card is the kettle
const n = Math.floor((B.t1 - B.t0 - 6) / 8), cx = x + w / 2, sw = w - 88;
s.put(Array.from({ length: n }, (_, i) => { const dw = rand(i, 9) * 6, dx = (rand(i, 4) - 0.5) * 8; return `<rect class="sl ${i ? "sf" : "kt"}" x="${r1(cx - sw / 2 + dx + dw / 2)}" y="${r1(B.t1 - 4 - (i + 1) * 8 + 0.8)}" width="${r1(sw - dw)}" height="6.4" rx="1.6"/>`; }), "pile");

// ---------------------------------------------------------------- the lamp, and its two halves
lamp(s, 176, 398, 1.28, { m: "lamp", d: "lampx", w: 2.4, dw: 1.3, cover: false });
s.w.lampx = 1.3;
const by = B.in - 56, bh = 112;
for (const [k, bx, a, b] of [["h1", 262, "save", "THE SALE"], ["h2", 546, "announce", "THE SALE"]]) {
  s.put(`<g class="${k}"><rect class="sf" x="${bx}" y="${by}" width="236" height="${bh}" rx="10"/>${disp(bx + 118, by + 62, a, { a: "middle", size: 50 })}${mono(bx + 118, by + 92, b, { a: "middle", size: 16, ls: 3 })}</g>`, "two");
}
s.put(`<rect class="af" x="488" y="${B.in - 17}" width="68" height="34" rx="17"/><path class="a" d="M506 ${B.in}H538" stroke-width="2.6"/>`, "link");
s.put(`<path d="M790 ${B.in}H${x - 18}M${x - 32} ${B.in - 11}L${x - 18} ${B.in}L${x - 32} ${B.in + 11}"/>`, "go");
s.put(`<path class="a" d="M${x - 6} ${B.in - 40}V${B.in + 40}"/>`, "stop");
s.save();
