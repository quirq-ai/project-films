// wall: THE OFFICE, WHOLE. Every one of its 20,000 drawers, in 20 cabinets on two floors, with a
// gallery, a ladder and one clerk for scale. Keyed groups: open (the same drawers, pulled out: one
// rectangle a cabinet, revealed from the top), line (the frame that makes it one file), counter (the
// program that stands in front of it), slot (the opening the printed list comes out of).
//
//   node assets/plates/src/wall.mjs

import { Sheet, line, poly, rect, rrect, circ, arc, hatch, path_, rand, r1 } from "./ink.mjs";
import { W, C, cab } from "./wall-geo.mjs";

const s = new Sheet("wall", "The office: 20,000 drawers in 20 cabinets");
Object.assign(s.w, { open: 1, line: 3.2, counter: 2.4, counterx: 1.3, clerk: 1.6 });
const X0 = W.x, X1 = W.x + W.w;

// ---------------------------------------------------------------- floor, cornice, plinth
s.add("con", [line(110, W.floor, 1810, W.floor), line(X0 - 6, W.base + 4, X1 + 2, W.base + 4)]);
s.solid("main", rect(X0 - 8, W.top, W.w + 8, 9), { w: 1.8 });
s.add("det", [line(X0 - 4, W.top + 3, X1 - 4, W.top + 3), line(X0 - 4, W.top + 6, X1 - 4, W.top + 6)], { w: 0.8 });
// the gallery between the two floors: its slab, its rail
const gy = W.levels[0] + W.ih + 4;
s.add("main", [line(X0 - 4, gy + 14, X1 - 2, gy + 14), line(X0 - 4, gy + 20, X1 - 2, gy + 20), line(X0 - 4, gy + 2, X1 - 2, gy + 2)], { w: 1.3 });
s.add("det", Array.from({ length: 160 }, (_, i) => line(X0 + i * 8, gy + 2, X0 + i * 8, gy + 14)), { w: 0.8 });
s.add("main", rect(X0 - 6, W.base - 10, W.w + 4, 10), { w: 1.6 });

// ---------------------------------------------------------------- the cabinets
for (let k = 0; k < 20; k++) {
  const [x, y, w, h] = cab(k);
  s.add("main", rect(x - 3, y - 3, w + 6, h + 6), { w: 1.5 });
  s.add("det", Array.from({ length: W.nx - 1 }, (_, i) => line(x + (i + 1) * W.cw, y, x + (i + 1) * W.cw, y + h)), { w: 0.6 });
  s.add("det", Array.from({ length: W.ny - 1 }, (_, i) => line(x, y + (i + 1) * W.ch, x + w, y + (i + 1) * W.ch)), { w: 0.6 });
}
// the knobs, and the same drawers pulled out: one pattern each, laid from every cabinet's own corner
s.put(`<defs><pattern id="pk" patternUnits="userSpaceOnUse" width="${W.cw}" height="${W.ch}"><rect x="2" y="1.6" width="2" height="1.1" fill="var(--ink2)" stroke="none"/></pattern><pattern id="po" patternUnits="userSpaceOnUse" width="${W.cw}" height="${W.ch}"><rect x=".7" y=".6" width="4.6" height="2.8" fill="var(--ink)" stroke="none"/></pattern></defs>`, "knobs");
const all = (cls, pat) => Array.from({ length: 20 }, (_, k) => { const [x, y, w, h] = cab(k); return `<g transform="translate(${x} ${y})"><rect class="${cls}" width="${w}" height="${h}" fill="url(#${pat})" stroke="none"/></g>`; });
s.put(all("kn", "pk"), "knobs");
s.put(all("op", "po"), "open");

// ---------------------------------------------------------------- a ladder, in front of open and shut alike
{
  const a = [1010, W.floor - 2], b = [1052, W.levels[1] + 16], n = 15, wd = 22, P = [];
  const rail = (o) => `M${a[0] + o} ${a[1]}L${b[0] + o} ${b[1]}`;
  for (let i = 1; i < n; i++) { const t = i / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; P.push(`M${r1(x)} ${r1(y)}H${r1(x + wd)}`); }
  s.put(`<path class="bg" d="M${a[0] - 4} ${a[1]}L${b[0] - 4} ${b[1]}H${b[0] + wd + 4}L${a[0] + wd + 4} ${a[1]}Z"/><path stroke-width="1.8" d="${rail(0)}${rail(wd)}${P.join("")}"/>`, "ladder");
}

// ---------------------------------------------------------------- one file: a frame round all of it
s.put(`<path class="fr" d="M${X0 - 12} ${W.top - 4}H${X1 + 8}V${W.floor}H${X0 - 12}Z"/>`, "line");

// ---------------------------------------------------------------- the counter
{
  const c = new Sheet("c", "c"), A = (l, sh, o) => s.add(l, sh, o);
  s.put(`<path class="bg" d="M${C.x} ${C.top}H${C.x + C.w}V${C.face}H${C.x + C.w - 14}V${C.base}H${C.x + 14}V${C.face}H${C.x}Z"/>`, "counter");
  A("counter", rrect(C.x, C.top, C.w, C.face - C.top, 5));
  A("counter", [line(C.x + 14, C.face, C.x + 14, C.base), line(C.x + C.w - 14, C.face, C.x + C.w - 14, C.base), line(C.x + 6, C.base, C.x + C.w - 6, C.base)]);
  A("counterx", [line(C.x + 6, C.top + 6, C.x + C.w - 6, C.top + 6), line(C.x + 6, C.top + 12, C.x + C.w - 6, C.top + 12), line(C.x + 14, C.base - 7, C.x + C.w - 14, C.base - 7)]);
  for (const [x, y, w, h] of [C.name, C.board]) {
    A("counter", rect(x, y, w, h), { w: 1.8 });
    A("counterx", rect(x + 6, y + 6, w - 12, h - 12));
  }
}
s.save();
