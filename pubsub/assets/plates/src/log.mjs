// log: ONE MORE LISTENER, WHOSE ONLY JOB IS TO WRITE. The same three listeners, small, on the pipe
// from the middle, and a fourth: a machine that writes every sale on a strip of paper, once, in
// order. Keyed groups: p0 (the pipe), l1 l2 l3 (the listeners), p4 (the new branch), head (the
// machine), roll, strip (the cells, one <g class="c" data-n> each, in a moving <g class="run">),
// pen.
//
//   node assets/plates/src/log.mjs

import { Sheet, line, poly, rect, rrect, circ, arc, hatch, path_, writing, mono, disp, ital, r1 } from "./ink.mjs";
import { pipe, plaque } from "./parts.mjs";
import { kettleArt } from "./kettle-art.mjs";
import { L, item, num } from "./strip-geo.mjs";

const s = new Sheet("log", "A fourth listener writes every sale on one strip of paper");
Object.assign(s.w, { p0: 2.2, p4: 2.4, l1: 2, l2: 2, l3: 2, head: 2.4, headx: 1.2, roll: 2.4, rollx: 1.2, strip: 2, pen: 2.4 });
s.add("con", line(110, L.floor, 1810, L.floor));

// ---------------------------------------------------------------- the table the strip runs on
s.add("main", rect(112, L.table, 1690, 14)); s.add("det", line(118, L.table + 8, 1796, L.table + 8));
for (const x of [170, 690, 1210, 1730]) { s.add("main", [line(x, L.table + 14, x - 4, L.floor), line(x + 26, L.table + 14, x + 22, L.floor), line(x - 4, L.floor, x + 22, L.floor)], { w: 2 }); s.add("det", [line(x + 9, L.table + 16, x + 6, L.floor - 2), line(x + 17, L.table + 16, x + 14, L.floor - 2)]); }

// ---------------------------------------------------------------- the pipe from the middle, and three small listeners
const py = 238;
pipe(s, [[110, py], [1404, py]], 26, { m: "p0", d: "p0", collars: [[170, py], [480, py], [790, py], [1120, py]], wm: 2 });
const minis = [["l1", 300, "RECEIPT"], ["l2", 610, "BOX"], ["l3", 920, "REPORT"]];
for (const [K, x, name] of minis) {
  const w = 190, y0 = 298, x0 = x - w / 2, yb = 470;
  pipe(s, [[x, py + 13], [x, y0 + 2]], 14, { m: K, d: K, wm: 1.8 });
  s.add(K, poly([[x0 - 6, y0 + 42], [x0 + 8, y0], [x0 + w - 8, y0], [x0 + w + 6, y0 + 42]], true));
  s.put(mono(x, y0 + 28, name, { a: "middle", size: 18, ls: 3, weight: 600 }), K);
  s.add(K, [line(x0, y0 + 42, x0, yb), line(x0 + w, y0 + 42, x0 + w, yb)]);
  s.add(K, [line(x0 + 5, y0 + 42, x0 + 5, yb), line(x0 + w - 5, y0 + 42, x0 + w - 5, yb)], { w: 1.1 });
  s.add(K, rect(x0 - 5, yb - 30, w + 10, 10)); s.add(K, line(x0, yb, x0 + w, yb));
  const oy = yb - 30;
  if (K === "l1") { s.add(K, poly([[x - 36, oy], [x - 36, oy - 48], [x + 36, oy - 48], [x + 36, oy]])); s.add(K, poly([[x - 36, oy - 48], [x, oy - 20], [x + 36, oy - 48]])); s.add(K, poly([[x - 26, oy - 48], [x - 26, oy - 78], [x + 26, oy - 78], [x + 26, oy - 48]])); s.add(K, [line(x - 18, oy - 68, x + 18, oy - 68), line(x - 18, oy - 59, x + 10, oy - 59)], { w: 1.2 }); }
  if (K === "l2") { s.add(K, rect(x - 38, oy - 54, 68, 54)); s.add(K, poly([[x - 38, oy - 54], [x - 24, oy - 70], [x + 44, oy - 70], [x + 30, oy - 54]])); s.add(K, poly([[x + 44, oy - 70], [x + 44, oy - 14], [x + 30, oy]])); s.add(K, [line(x - 10, oy - 54, x + 4, oy - 70), line(x, oy - 54, x + 14, oy - 70), line(x - 10, oy - 54, x - 10, oy - 36), line(x, oy - 54, x, oy - 36), line(x - 10, oy - 36, x, oy - 36)], { w: 1.3 }); }
  if (K === "l3") { s.add(K, poly([[x - 32, oy], [x - 26, oy - 84], [x + 32, oy - 84], [x + 26, oy]], true)); s.add(K, [0, 1, 2, 3, 4].map((r) => line(x - 17 - r * 0.8, oy - 70 + r * 13, x + 20 - r * 0.8 - (r === 4 ? 18 : 0), oy - 70 + r * 13)), { w: 1.2 }); }
}

// ---------------------------------------------------------------- the machine that writes
const hx = 1330, hw = 250, hy = 352, hh = 196;
pipe(s, [[1392, py], [1455, py], [1455, hy - 34]], 26, { m: "p4", d: "p4", bend: 20, wm: 2.2, collars: [[1455, 292, true]] });
s.solid("head", poly([[1455 - 14, hy], [1455 - 38, hy - 34], [1455 + 38, hy - 34], [1455 + 14, hy]], true));
const hb = rect(hx, hy, hw, hh); s.solid("head", hb);
const hs = poly([[hx + hw, hy], [hx + hw + 22, hy - 11], [hx + hw + 22, hy + hh], [hx + hw, hy + hh]], true);
s.solid("head", hs); s.add("headx", hatch(hs, 6.5, -62)); s.add("head", poly([[hx, hy], [hx + 22, hy - 11], [hx + hw + 22, hy - 11]]));
plaque(s, hx + hw / 2, hy + 44, hw - 34, 52, { m: "head", d: "headx" });
// its wheels
const gear = (cx, cy, r, n) => poly(Array.from({ length: n * 4 }, (_, i) => { const a = (i / (n * 4)) * Math.PI * 2, q = i % 4 < 2 ? r : r - 7; return [cx + q * Math.cos(a), cy + q * Math.sin(a)]; }), true);
s.add("head", rect(hx + 18, hy + 84, hw - 36, 96), { w: 1.8 });
// (as groups of their own, so that they can turn: .g1 and .g2)
const D = (q) => `M${q.pts.map((p) => p.map(r1).join(",")).join("L")}${q.closed ? "Z" : ""}`;
const spokes = (x, y) => [0, 1, 2, 3, 4].map((i) => D(line(x + 9 * Math.cos(i * 1.257), y + 9 * Math.sin(i * 1.257), x + 21 * Math.cos(i * 1.257), y + 21 * Math.sin(i * 1.257)))).join("");
s.w.gears = 1.8;
s.put(`<g class="g1"><path class="bf" d="${D(gear(hx + 78, hy + 134, 36, 14))}"/><circle cx="${hx + 78}" cy="${hy + 134}" r="8"/><circle cx="${hx + 78}" cy="${hy + 134}" r="22" stroke-width="1.2"/><path stroke-width="1.2" d="${spokes(hx + 78, hy + 134)}"/></g>`, "gears");
s.put(`<g class="g2"><path class="bf" d="${D(gear(hx + 139, hy + 118, 25, 10))}"/><circle cx="${hx + 139}" cy="${hy + 118}" r="6"/><circle cx="${hx + 139}" cy="${hy + 118}" r="14" stroke-width="1.2"/></g>`, "gears");
s.add("headx", [0, 1, 2, 3, 4].map((i) => line(hx + 182, hy + 104 + i * 12, hx + hw - 30, hy + 104 + i * 12)));
// what holds it over the table
s.add("head", [line(hx + 26, hy + hh, hx + 26, L.y - 20), line(hx + hw - 26, hy + hh, hx + hw - 26, L.y - 20), line(hx + 34, hy + hh, hx + 34, L.y - 20), line(hx + hw - 18, hy + hh, hx + hw - 18, L.y - 20)], { w: 2 });
s.add("head", rect(hx - 6, L.y - 20, hw + 12, 14));

// ---------------------------------------------------------------- the blank roll, standing
const rx = 1692, rr = 92, ry = 20;
const sil = poly([...arc(rx, L.y, rr, ry, Math.PI, Math.PI * 2).pts, ...arc(rx, L.y + L.h, rr, ry, 0, Math.PI).pts], true);
s.solid("roll", sil);
s.add("roll", circ(rx, L.y, rr, ry));
for (let i = 1; i < 7; i++) s.add("rollx", circ(rx, L.y, rr - i * 11, ry - i * 2.4));
s.add("roll", circ(rx, L.y, 14, 3.4), { w: 1.8 });
for (let i = 0; i < 15; i++) { const a = 0.1 + i * 0.05, x = rx + rr * Math.cos(a), y = ry * Math.sin(a); s.add("rollx", line(x, L.y + y + 4, x, L.y + L.h + y - 2)); }

// ---------------------------------------------------------------- the strip, written cell by cell
const cells = [];
for (let n = L.first; n <= L.last; n++) {
  const x = L.pen - L.cell / 2 + (n - L.n0) * L.cell, k = n === 5000, cx = x + L.cell / 2;
  cells.push(`<g class="c${k ? " kc" : ""}" data-n="${n}"><rect class="sf" x="${x}" y="${L.y}" width="${L.cell}" height="${L.h}"/><g class="w">${k ? `<rect class="af" x="${x}" y="${L.y}" width="${L.cell}" height="${L.h}"/>` : ""}${mono(x + 18, L.y + 36, num(n), { size: 24, weight: 600, cls: k ? "ta" : "" })}<path d="M${x + 18} ${L.y + 50}H${x + L.cell - 18}" stroke-width="1.2"${k ? ' class="a"' : ""}/>${k ? kettleArt(cx - 4, L.y + 148, 0.6, { w: 2.2, dw: 1.1 }) : disp(cx, L.y + 116, item(n), { a: "middle", size: 44 })}</g></g>`);
}
s.put(`<defs><clipPath id="log-clip"><path d="M112 ${L.y - 6}H${rx - rr}V${L.y + L.h + 6}H112Z"/></clipPath></defs><g clip-path="url(#log-clip)"><g class="run">${cells.join("")}<path class="sf" d="M${L.pen + L.cell * (L.last - L.n0 + 0.5)} ${L.y}H4400V${L.y + L.h}H${L.pen + L.cell * (L.last - L.n0 + 0.5)}Z"/></g></g>`, "strip");

// the paper leaves the roll at its left edge
s.put(`<path d="M${rx - rr - 26} ${L.y}H${rx - rr}M${rx - rr - 26} ${L.y + L.h}H${rx - rr}"/>`, "pen");

// ---------------------------------------------------------------- the pen, on its arm, over the strip
s.put(`<g class="pn"><path class="sf" d="M${L.pen + 92} ${L.y - 84}L${L.pen + 108} ${L.y - 70}L${L.pen + 14} ${L.y + 78}L${L.pen - 6} ${L.y + 100}L${L.pen + 1} ${L.y + 70}Z"/><path d="M${L.pen + 1} ${L.y + 70}L${L.pen + 14} ${L.y + 78}M${L.pen - 6} ${L.y + 100}L${L.pen + 7} ${L.y + 75}M${L.pen + 80} ${L.y - 62}L${L.pen + 96} ${L.y - 50}" stroke-width="1.5"/></g>`, "pen");
s.save();
