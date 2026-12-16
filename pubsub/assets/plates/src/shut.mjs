// shut: SLOW, OR CRASHED? The report's desk twice. Left, it is still writing; right, it has fallen
// over. A roller shutter comes down over both, and the middle between them sees the same thing.
// Keyed groups: q1 q2 (the desks), in1 in2 (what is behind the shutters), t1 t2 (the kettle's
// card on the counter), sh1 sh2 (shutters, each a <g class="sh"> inside a clip), no1 no2 (the
// signs), mid (the middle), pp (the pipes).
//
//   node assets/plates/src/shut.mjs

import { Sheet, line, poly, rect, rrect, circ, hatch, path_, mono, disp, rand, r1 } from "./ink.mjs";
import { pipe, plaque } from "./parts.mjs";
import { booth } from "./booth.mjs";
import { kettleArt } from "./kettle-art.mjs";
import { Q } from "./shut-geo.mjs";

const s = new Sheet("shut", "The same desk twice: one slow, one crashed, both shuttered");
for (const k of ["q1", "q2"]) { s.w[k] = 2.4; s.w[k + "x"] = 1.2; }
Object.assign(s.w, { pp: 2, mid: 2.4, midx: 1.2, in1: 2.2, in2: 2.2, t1: 2.2, t2: 2.2, sh1: 2, sh2: 2, no1: 2.2, no2: 2.2 });
s.add("con", line(110, Q.floor, 1810, Q.floor));
const m = Q.mid, mx = m.x + m.w / 2;
pipe(s, [[mx - 60, Q.floor - 6], [mx - 60, Q.deep], [Q.cx[0] - Q.pipe, Q.deep], [Q.cx[0] - Q.pipe, Q.floor]], 22, { m: "pp", d: "pp", bend: 16, collars: [[700, Q.deep], [420, Q.deep]] });
pipe(s, [[mx + 60, Q.floor - 6], [mx + 60, Q.deep], [Q.cx[1] - Q.pipe, Q.deep], [Q.cx[1] - Q.pipe, Q.floor]], 22, { m: "pp", d: "pp", bend: 16, collars: [[1190, Q.deep]] });
Q.cx.forEach((cx, i) => booth(s, `q${i + 1}`, cx, "THE REPORT", Q));

// ---------------------------------------------------------------- the middle
s.solid("mid", rect(m.x, m.y, m.w, Q.floor - m.y));
const side = poly([[m.x + m.w, m.y], [m.x + m.w + 20, m.y - 10], [m.x + m.w + 20, Q.floor], [m.x + m.w, Q.floor]], true);
s.solid("mid", side); s.add("midx", hatch(side, 7, -62)); s.add("mid", poly([[m.x, m.y], [m.x + 20, m.y - 10], [m.x + m.w + 20, m.y - 10]]));
s.solid("mid", rect(m.x - 8, m.y, m.w + 16, 12)); s.add("midx", line(m.x - 4, m.y + 6, m.x + m.w + 4, m.y + 6));
plaque(s, mx, m.y + 48, m.w - 36, 50, { m: "mid", d: "midx" });
s.put(mono(mx, m.y + 55, "THE MIDDLE", { a: "middle", size: 20, ls: 4, weight: 600 }), "mid");
// its one window on the world: a small panel
s.add("mid", rrect(m.x + 22, m.y + 92, m.w - 44, 132, 8), { w: 2 });
s.add("midx", [line(m.x + 34, m.y + 242, m.x + m.w - 34, m.y + 242), line(m.x + 34, m.y + 252, m.x + m.w - 34, m.y + 252), line(m.x + 34, m.y + 262, m.x + m.w - 34, m.y + 262)]);
s.solid("mid", rect(m.x - 10, Q.floor - 14, m.w + 20, 14));

// ---------------------------------------------------------------- behind the shutters
const page = (x, y, w, h, rows, half) => `<path class="sf" d="M${x} ${y}H${x + w}V${y + h}H${x}Z"/>${disp(x + w / 2, y + 38, "Daily report", { a: "middle", size: 30 })}<path stroke-width="1.5" d="M${x + 18} ${y + 52}H${x + w - 18}${Array.from({ length: rows }, (_, r) => `M${x + 20} ${y + 80 + r * 28}H${r1(x + 20 + (r === rows - 1 ? half : 96 + rand(r, 5) * 24))}`).join("")}"/>`;
const lampUp = (lx, y) => `<path class="sf" d="M${lx - 28} ${y}C${lx - 28} ${y - 13} ${lx + 28} ${y - 13} ${lx + 28} ${y}Z"/><path d="M${lx - 3} ${y - 11}L${lx + 10} ${y - 168}M${lx + 4} ${y - 11}L${lx + 17} ${y - 168}M${lx + 10} ${y - 174}L${lx - 56} ${y - 330}M${lx + 18} ${y - 178}L${lx - 48} ${y - 333}"/><circle class="sf" cx="${lx + 14}" cy="${y - 172}" r="8"/><path class="sf" d="M${lx - 66} ${y - 340}L${lx - 38} ${y - 352}L${lx - 32} ${y - 327}L${lx - 56} ${y - 295}L${lx - 105} ${y - 319}L${lx - 81} ${y - 346}Z"/>`;
{
  const cx = Q.cx[0], y = Q.top, X = cx - 50, Y = y - 260;
  s.put(page(X, Y, 200, 252, 5, 52) + `<path class="sf" d="M${X - 10} ${y - 8}H${X + 210}V${y}H${X - 10}Z"/>` + lampUp(X + 232, y), "in1");
  const a = [1.5, 1.78, 2.06, 2.34, 2.62, 2.9], lx = X + 232 - 83, ly = y - 303;
  s.put(`<path class="a" d="${a.map((t, i) => `M${r1(lx + 13 * Math.cos(t))} ${r1(ly + 13 * Math.sin(t))}L${r1(lx + [34, 40, 46, 58, 66, 76][i] * Math.cos(t))} ${r1(ly + [34, 40, 46, 58, 66, 76][i] * Math.sin(t))}`).join("")}"/>`, "in1");
  s.put(`<g class="pen"><path class="sf" d="M${X + 70} ${Y + 196}L${X + 77} ${Y + 176}L${X + 138} ${Y + 118}L${X + 152} ${Y + 132}L${X + 90} ${Y + 189}Z"/><path stroke-width="1.5" d="M${X + 77} ${Y + 176}L${X + 90} ${Y + 189}"/></g>`, "in1");
}
{
  const cx = Q.cx[1], y = Q.top, X = cx - 34, Y = y - 268;
  // the lamp has gone out and hangs its head; the page has slid off its stand
  const lx = X + 216, inner = `clip-path="url(#sh2-clip)"`;
  s.put(`<g ${inner}><g transform="rotate(17 ${X + 100} ${y - 8})">${page(X - 14, Y, 200, 262, 2, 58)}<path stroke-width="1.8" d="M${X + 186} ${Y + 150}L${X + 138} ${Y + 164}L${X + 150} ${Y + 188}L${X + 96} ${Y + 196}L${X + 108} ${Y + 222}L${X + 52} ${Y + 232}"/></g></g>`, "in2");
  s.put(`<path class="sf" d="M${lx - 28} ${y}C${lx - 28} ${y - 13} ${lx + 28} ${y - 13} ${lx + 28} ${y}Z"/><path d="M${lx - 3} ${y - 11}L${lx - 8} ${y - 168}M${lx + 4} ${y - 11}L${lx - 1} ${y - 168}M${lx - 12} ${y - 176}L${lx - 92} ${y - 96}M${lx - 6} ${y - 168}L${lx - 86} ${y - 90}"/><circle class="sf" cx="${lx - 5}" cy="${y - 172}" r="8"/><path class="sf" d="M${lx - 84} ${y - 104}L${lx - 78} ${y - 80}L${lx - 92} ${y - 30}L${lx - 136} ${y - 62}L${lx - 106} ${y - 100}Z"/>`, "in2");
  s.put(`<path class="sf" d="M${X - 96} ${y - 2}L${X - 78} ${y - 14}L${X - 2} ${y - 14}L${X - 2} ${y - 2}L${X - 78} ${y - 2}Z"/><path stroke-width="1.5" d="M${X - 78} ${y - 14}V${y - 2}"/>`, "in2");
}
// the kettle's card, taken from the pipe
Q.cx.forEach((cx, i) => {
  const x = cx - 190, y = Q.top - 138;
  s.put(`<g class="tk"><path class="sf" d="M${x} ${y}H${x + 104}V${y + 92}H${x}Z"/>${kettleArt(x + 46, y + 79, 0.5, { w: 2.2, dw: 1 })}</g>`, `t${i + 1}`);
});

// ---------------------------------------------------------------- the shutters
Q.cx.forEach((cx, i) => {
  const K = `sh${i + 1}`, x0 = cx - Q.w / 2 + 18, w = Q.w - 36, y0 = Q.hood1, h = Q.top - y0, n = Math.round(h / 17), g = h / n;
  const slats = Array.from({ length: n }, (_, r) => `M${x0} ${r1(y0 + (r + 1) * g)}H${x0 + w}`).join("");
  const shade = Array.from({ length: n }, (_, r) => `M${x0 + 6} ${r1(y0 + r * g + 5)}H${x0 + w - 6}`).join("");
  s.put(`<defs><clipPath id="${K}-clip"><path d="M${x0} ${y0}H${x0 + w}V${Q.top}H${x0}Z"/></clipPath></defs><g clip-path="url(#${K}-clip)"><g class="sh"><path class="sf bk" stroke="none" d="M${x0} ${y0 - h}H${x0 + w}V${Q.top}H${x0}Z"/><path stroke-width="1.8" d="${slats}"/><path class="d2" stroke-width="1" d="${shade}"/><path class="sf" d="M${x0} ${Q.top - 22}H${x0 + w}V${Q.top - 2}H${x0}Z"/><path d="M${cx - 26} ${Q.top - 12}H${cx + 26}" stroke-width="5"/></g></g>`, K);
  s.put(`<g class="sg"><path stroke-width="1.6" d="M${cx - 92} ${y0 + 150}L${cx} ${y0 + 100}L${cx + 92} ${y0 + 150}"/><circle class="sf" cx="${cx}" cy="${y0 + 100}" r="5"/><path class="sf" d="M${cx - 140} ${y0 + 150}H${cx + 140}V${y0 + 226}H${cx - 140}Z"/>${disp(cx, y0 + 202, "no answer", { a: "middle", size: 48 })}</g>`, `no${i + 1}`);
});
s.save();
