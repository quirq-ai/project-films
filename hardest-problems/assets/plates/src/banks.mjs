// What stands at each end of three bridges, drawn in the map's own coordinates so that the
// camera finds it there: a torus and its equation, the same curve and the triangle of area 7
// that it counts (lab step 1), the sevenths and the one ring of digits that makes them.
import { P, ellipse, line, mono, path_, r1, writePlate } from "./lib.mjs";
import { gear } from "./wheels-geo.mjs";
import { appendKeyed } from "./keyed.mjs";

const g = {};
const disp = (x, y, s, size, o = "") => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="middle" font-size="${size}" class="display" font-family="Instrument Serif, serif" fill="currentColor" ${o}>${s}</text>`;
const place = (x, y, s) => disp(x, y, s, 21, 'letter-spacing="5"');
// torus
const T = { x: 292, y: 185, rx: 66, ry: 35 };
g.torus = { w: 1.5, items: [ellipse(T.x, T.y, T.rx, T.ry), path_(`M${P(T.x - 33, T.y - 5)}C${P(T.x - 22, T.y + 13)} ${P(T.x + 22, T.y + 13)} ${P(T.x + 33, T.y - 5)}`), path_(`M${P(T.x - 26, T.y + 3)}C${P(T.x - 16, T.y - 9)} ${P(T.x + 16, T.y - 9)} ${P(T.x + 26, T.y + 3)}`)] };
const sh = [];
for (const [from, to, r0, r1_] of [[10, 80, 0.8, 0.985], [80, 150, 0.83, 0.985]]) { let d = ""; for (let a = from; a < to; a += 4.4) { const t = (a * Math.PI) / 180; d += `M${P(T.x + T.rx * r0 * Math.cos(t), T.y + T.ry * r0 * Math.sin(t))}L${P(T.x + T.rx * r1_ * Math.cos(t), T.y + T.ry * r1_ * Math.sin(t))}`; } sh.push(path_(d)); }
let inner = ""; for (let i = 0; i < 13; i++) { const x = T.x - 22 + i * 3.7, u = (x - T.x) / 33, y = T.y + 8.5 * (1 - u * u * 1.2); inner += `M${P(x, y - 7)}L${P(x, y - 1)}`; }
g.torusd = { w: 0.6, items: [...sh, path_(inner)] };
g.loops = { w: 1.9, items: [ellipse(T.x, T.y + 1.5, 48, 21.5), path_(`M${P(T.x + 8, T.y + 9)}C${P(T.x + 18, T.y + 14)} ${P(T.x + 18, T.y + 31)} ${P(T.x + 8, T.y + 34.6)}`)] };
// its equation
g.equation = { w: 1, items: [disp(650, 172, "y² = x³ − 49x", 28)] };
// the same curve over ordinary numbers
const C = { x: 246, y: 462, sx: 6.1, sy: 1.28 }, cx = (x) => C.x + x * C.sx, cy = (y) => C.y - y * C.sy, f = (x) => Math.sqrt(Math.max(0, x ** 3 - 49 * x));
const oval = [], wing = [];
for (let i = 0; i <= 48; i++) { const t = (i / 48) * Math.PI * 2, x = -3.5 + 3.5 * Math.cos(t); oval.push([cx(x), cy(Math.sign(Math.sin(t)) * f(x))]); }
for (let i = -40; i <= 40; i++) { const u = i / 40, x = 7 + 5.2 * u * u; wing.push([cx(x), cy(Math.sign(u) * f(x))]); }
const poly = (p) => path_(p.map(([x, y], i) => `${i ? "L" : "M"}${P(x, y)}`).join(""));
g.axes = { w: 0.7, items: [line(cx(-9.5), C.y, cx(14.6), C.y), line(C.x, cy(42), C.x, cy(-42))] };
g.curve = { w: 2.1, items: [poly(oval), poly(wing)] };
// the triangle
const A = [544, 490], B = [544 + 4.8 * 16.6, 490], D = [544 + 4.8 * 16.6, 490 - (35 / 12) * 16.6];
g.triangle = { w: 1.7, items: [path_(`M${P(...A)}L${P(...B)}L${P(...D)}Z`)] };
let h = ""; for (let i = 1; i < 18; i++) { const x = A[0] + ((B[0] - A[0]) * i) / 18, y = A[1] - ((A[1] - D[1]) * i) / 18; h += `M${P(x, A[1] - 1)}L${P(x, y + 1)}`; }
g.triangled = { w: 0.5, items: [path_(h), path_(`M${P(B[0] - 6, B[1])}v-6h6`)] };
g.sides = { w: 1, items: [disp((A[0] + B[0]) / 2, A[1] + 15, "24/5", 15), disp(B[0] + 15, (B[1] + D[1]) / 2 + 5, "35/12", 15), disp((A[0] + B[0]) / 2 - 11, (A[1] + D[1]) / 2 - 7, "337/60", 15, `transform="rotate(${r1((-Math.atan2(A[1] - D[1], B[0] - A[0]) * 180) / Math.PI)} ${r1((A[0] + B[0]) / 2 - 11)} ${r1((A[1] + D[1]) / 2 - 7)})"`)] };
g.area = { w: 1, items: [disp(584, 437, "area 7", 23)] };
// the sevenths, and their one ring
g.sevenths = { w: 1, items: [["1/7 = 0.142857", 300], ["3/7 = 0.428571", 325], ["2/7 = 0.285714", 350]].map(([s, y]) => disp(884, y, s, 23)) };
const R = { x: 1290, y: 229, s: 0.39 }, W = { x: 0, y: 0, n: 6, r: 105, phase: -Math.PI / 2, turn: 1 };
const dig = [..."142857"].map((ch, i) => { const a = W.phase + (i * Math.PI) / 3; return `<text class="display" font-family="Instrument Serif, serif" font-size="46" text-anchor="middle" fill="currentColor" transform="translate(${r1(103 * Math.cos(a))} ${r1(103 * Math.sin(a))}) rotate(${r1((a * 180) / Math.PI + 90)})" y="15">${ch}</text>`; });
g.ring = { w: 4.6, items: [`<g class="turn" transform="translate(${R.x} ${R.y}) scale(${R.s})"><g class="spin">${path_(gear(W))}${`<circle cx="0" cy="0" r="64"/><circle cx="0" cy="0" r="22"/>`}${dig.join("")}</g></g>`] };
g.hand = { w: 1, items: [`<path d="M1283 166h14l-7 12z" fill="currentColor" stroke="none"/>`] };
g.ex = { w: 1, items: [mono(1404, 238, "EXAMPLE", { size: 9.5, ls: 1.4 })] };
g.places = { w: 0, items: [place(290, 249, "SHAPES"), disp(650, 198, "EQUATIONS", 18, 'letter-spacing="4"'), place(258, 533, "CURVES"), disp(1290, 300, "SYMMETRY", 18, 'letter-spacing="4"')] };
writePlate("banks", "What each bridge ties: a torus and its equation, a curve and a triangle of area 7, the sevenths and their ring", {});
appendKeyed("banks", g);
