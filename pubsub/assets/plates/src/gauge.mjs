// gauge: WHAT THE SHOP PAYS. Left, the shop's speed in sales a second, 0 to 100 thousand. Right, a
// ten-second watch on the line that goes to the report. Keyed groups: needle, trace (the arc the
// needle falls through), watch, hand, line and cutl cutr (the line before and after it is cut).
//
//   node assets/plates/src/gauge.mjs

import { Sheet, line, poly, rect, rrect, circ, arc, hatch, mono, disp, r1 } from "./ink.mjs";
import { plaque } from "./parts.mjs";
import { G, speed } from "./gauge-geo.mjs";

const s = new Sheet("gauge", "The shop's speed, and ten seconds");
Object.assign(s.w, { needle: 3, trace: 9, watch: 2.4, watchx: 1.2, hand: 3, line: 2.2, cutl: 2.2, cutr: 2.2 });
const { cx, cy, r } = G, rad = (d) => (d * Math.PI) / 180, at = (d, q) => [cx + q * Math.cos(rad(d)), cy + q * Math.sin(rad(d))];
s.add("con", [line(110, cy, 1210, cy), line(cx, 204, cx, 880)]);
// the bezel
const bez = circ(cx, cy, r + 22);
s.solid("main", bez); s.add("main", circ(cx, cy, r)); s.add("det", [circ(cx, cy, r + 15), circ(cx, cy, r + 8)]);
for (let i = 0; i < 8; i++) { const [x, y] = at(22.5 + i * 45, r + 11.5); s.add("det", [circ(x, y, 4)]); }
// shade on the bezel's lower right, the engraver's way
for (let i = 0; i < 34; i++) { const a = -20 + i * 3.4, p = at(a, r + 9), q = at(a + 1.5, r + 21); s.add("det", line(...p, ...q)); }
// the scale
for (let v = 0; v <= 100; v++) {
  const a = speed(v), big = v % 20 === 0, mid = v % 10 === 0;
  s.add(big ? "main" : "det", line(...at(a, r - 16), ...at(a, r - (big ? 48 : mid ? 38 : 28))));
  if (big) { const [x, y] = at(a, r - 76); s.put(mono(x, y + 10, String(v), { a: "middle", size: 28, weight: 500 })); }
}
s.add("det", arc(cx, cy, r - 16, r - 16, rad(speed(0)), rad(speed(100))));
// the slow end, in tone
const z = [...arc(cx, cy, r - 18, r - 18, rad(speed(0)), rad(speed(10))).pts, ...arc(cx, cy, r - 30, r - 30, rad(speed(10)), rad(speed(0))).pts];
s.add("det", hatch(z, 5, 60));
s.put(mono(cx, cy - 92, "THE SHOP", { a: "middle", size: 22, ls: 5, weight: 600 }));
s.put(mono(cx, cy - 62, "x 1,000", { a: "middle", size: 17, ls: 2 }));
s.put(mono(cx, cy + 190, "SALES A SECOND", { a: "middle", size: 18, ls: 3 }));

// ---------------------------------------------------------------- the needle, pointing right at 0 degrees
s.put(`<g class="nd"><path class="af" d="M${cx - 46} ${cy - 5}L${cx + r - 54} ${cy - 1.5}L${cx + r - 40} ${cy}L${cx + r - 54} ${cy + 1.5}L${cx - 46} ${cy + 5}Z"/></g><circle class="sf" cx="${cx}" cy="${cy}" r="20"/><circle cx="${cx}" cy="${cy}" r="8" stroke-width="1.6"/>`, "needle");
s.put(`<path class="a" d="M${arc(cx, cy, r - 23, r - 23, rad(speed(98)), rad(speed(4.5))).pts.map((p) => p.map(r1).join(",")).join("L")}"/>`, "trace");

// ---------------------------------------------------------------- the watch
const { wx, wy, wr } = G, wa = (i, q) => [wx + q * Math.cos(rad(i * 36 - 90)), wy + q * Math.sin(rad(i * 36 - 90))];
s.solid("watch", rrect(wx - 13, wy - wr - 44, 26, 24, 4)); s.solid("watch", rect(wx - 8, wy - wr - 22, 16, 12));
s.add("watch", [line(wx + 90, wy - wr + 36, wx + 102, wy - wr + 22), line(wx + 99, wy - wr + 44, wx + 111, wy - wr + 30)], { w: 2 });
s.solid("watch", poly([[wx + 96, wy - wr + 16], [wx + 106, wy - wr + 5], [wx + 127, wy - wr + 24], [wx + 117, wy - wr + 35]], true), { w: 2 });
s.solid("watch", circ(wx, wy, wr)); s.add("watch", circ(wx, wy, wr - 14), { w: 1.6 }); s.add("watchx", circ(wx, wy, wr - 7));
for (let i = 0; i < 50; i++) s.add("watchx", line(...wa(i / 5, wr - 18), ...wa(i / 5, wr - (i % 5 ? 25 : 34))));
for (let i = 1; i <= 10; i++) { const [x, y] = wa(i, wr - 52); s.put(mono(x, y + 8, String(i), { a: "middle", size: 22, weight: i === 10 ? 700 : 400 }), "watch"); }
s.put(mono(wx, wy + 46, "SECONDS", { a: "middle", size: 13, ls: 2 }), "watch");
s.put(`<g class="hh"><path class="af" d="M${wx - 3} ${wy + 18}L${wx - 1.4} ${wy - wr + 42}L${wx} ${wy - wr + 34}L${wx + 1.4} ${wy - wr + 42}L${wx + 3} ${wy + 18}Z"/></g><circle class="sf" cx="${wx}" cy="${wy}" r="8"/>`, "hand");

// ---------------------------------------------------------------- the line to the report
const y = G.cord, x0 = 800, x1 = 1034, c = 912;
s.put(`<path d="M${x0} ${y - 9}H${x1}M${x0} ${y + 9}H${x1}"/><path d="M${x0} ${y - 4}H${x1}" stroke-width="1.2"/>`, "line");
s.put(`<path d="M${x0} ${y - 9}H${c - 4}L${c + 5} ${y - 3}L${c - 6} ${y + 2}L${c + 3} ${y + 9}H${x0}"/><path d="M${x0} ${y - 4}H${c}" stroke-width="1.2"/>`, "cutl");
s.put(`<path d="M${x1} ${y - 9}H${c + 8}L${c + 17} ${y - 3}L${c + 6} ${y + 2}L${c + 15} ${y + 9}H${x1}"/><path d="M${x1} ${y - 4}H${c + 14}" stroke-width="1.2"/>`, "cutr");
// the report's booth, at the end of the line
{
  const bx = 1096, b0 = 690, b1 = 862, w = 112;
  s.w.booth = 2;
  s.solid("booth", poly([[bx - w / 2 - 6, b0 + 30], [bx - w / 2 + 6, b0], [bx + w / 2 - 6, b0], [bx + w / 2 + 6, b0 + 30]], true));
  s.put(mono(bx, b0 + 21, "REPORT", { a: "middle", size: 15, ls: 2, weight: 600 }), "booth");
  s.add("booth", [line(bx - w / 2, b0 + 30, bx - w / 2, b1), line(bx + w / 2, b0 + 30, bx + w / 2, b1), line(bx - w / 2, b1, bx + w / 2, b1)]);
  s.add("booth", rect(bx - w / 2 - 4, 806, w + 8, 8)); 
  s.add("booth", poly([[bx - 14, 806], [bx - 6, 736], [bx + 42, 736], [bx + 34, 806]], true)); 
  s.add("booth", [0, 1, 2, 3].map((r) => line(bx - 1 - r, 748 + r * 12, bx + 33 - r - (r === 3 ? 16 : 0), 748 + r * 12)), { w: 1.2 });
  s.add("booth", hatch(rect(bx - w / 2 + 8, 822, w - 16, 32), 8, -45, { from: 0.45 }), { w: 1.1 });
}
s.save();
