// Plate "castle": the player's castle without the new tower. A gatehouse, a keep with a sundial on
// its wall, one old tower behind the gate, walls, and the hill they stand on. Drawn for this film.
// Keyed groups, back to front: ground, back, walls, gate, keep, dial.
//
// Fills are classes, so the page colours them for day and night: wall, roof, stone, dark, cloth, earth.
import { P, r1, rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { BACK, DIAL, GATE, GROUND as G, KEEP, WALL1, WALL2 } from "./castle-geo.mjs";
import { hourLines, rod } from "./dial-art.mjs";
import { C, L, cone, consoles, courses, grass, ring, roundCourses, shade, slant, slit, teeth } from "./stone.mjs";

// ---------------------------------------------------------------- the hill
const hill = (x) => (x < 190 ? G + 22 * ((190 - x) / 82) ** 1.6 : x > 960 ? G + 22 * Math.min(1, (x - 960) / 70) ** 1.6 : G);
let top = `M${P(108, hill(108))}`;
for (let x = 112; x <= 1030; x += 6) top += `L${P(x, hill(x) + (rand(x, 5) - 0.5) * 0.9)}`;
const ground = [L(top, 2.4)];
let earth = "";
for (let i = 0; i < 120; i++) { const x = 120 + i * 7.5 + rand(i, 6) * 5, y = hill(x) + 6 + rand(i, 7) * 17, w = 6 + rand(i, 8) * 16; if (y < 879) earth += `M${P(x, y)}h${r1(w)}`; }
ground.push(L(earth, 0.9), L(grass(112, 196, hill, 13, 3), 1), L(grass(366, 440, hill, 8, 5), 1), L(grass(654, 730, hill, 8, 9), 1), L(grass(962, 1026, hill, 10, 13), 1));
// the way up to the gate
ground.push(L(`M${P(220, G + 1)}C${P(212, 862)} ${P(196, 870)} ${P(170, 880)}M${P(276, G + 1)}C${P(272, 864)} ${P(262, 872)} ${P(244, 880)}`, 1.4), L(`M${P(224, 858)}h44M${P(214, 865)}h50M${P(202, 872)}h50`, 0.9));

// ---------------------------------------------------------------- the old tower, behind the gate
const round = (cx, r, top, base, s, free) => [
  L(`M${P(cx - r, base)}V${top}${ring(cx, top, r, false)}V${base}Z`, 2.2, "wall"),
  L(roundCourses(cx, top, r, base - top, { rh: 10, n: 8, s, keep: 0.5, free }), 0.9),
  L(shade(cx - r, top, r * 2, base - top, { n: 8, s, part: 0.34 }), 0.85),
];
const B = BACK, backFree = (x, y) => !(Math.abs(x - B.cx) < 15 && y > B.top + 22 && y < B.top + 72);
const back = [
  L(`M${P(B.cx, B.apex + 4)}V${B.pole}`, 2.2), C(B.cx, B.pole - 2, 3, 1.4, "cloth"),
  ...round(B.cx, B.r, B.top, 680, 4, backFree), ...slit(B.cx, B.top + 28, 15, 38), ...cone(B.cx, B.apex, B.top + 2, B.r + 13, 3, 8),
];

// ---------------------------------------------------------------- the walls between
const curtain = (w, s) => {
  const t = teeth(w.x, w.top, w.w, Math.round(w.w / 22), 17);
  return [L(`${t}V${G}H${w.x}Z`, 2.2, "wall"), L(courses(w.x, w.top + 12, w.w, G - w.top - 12, { rh: 11, bw: 23, s, keep: 0.5 }), 0.9), L(`M${P(w.x, w.top + 12)}h${w.w}M${P(w.x, w.top + 5)}h${w.w}`, 1.3), L(slant(w.x + 1, w.top + 13, 20, G - w.top - 15, 7, 0.9), 0.8)];
};
const walls = [...curtain(WALL1, 11), ...curtain(WALL2, 14)];

// ---------------------------------------------------------------- the gatehouse
const g = GATE, [ax, ar, as] = g.arch, gx0 = g.x0 + g.tw, gw = g.x1 - g.x0 - 2 * g.tw;
const gate = [
  L(`${teeth(gx0, g.wall, gw, 5, 16)}V${G}H${gx0}Z`, 2.2, "wall"),
  L(courses(gx0, g.wall + 12, gw, G - g.wall - 12, { rh: 11, bw: 22, s: 21, keep: 0.6, free: (x, y) => Math.abs(x - ax) > ar + 17 || y < as - ar - 16 }), 0.9),
  L(`M${P(gx0, g.wall + 12)}h${gw}`, 1.3),
];
// the arch and its ring of stones, the dark behind, the gate half up
const A = (r, w, cls) => L(`M${P(ax - r, G)}V${as}A${r},${r} 0 0 1 ${P(ax + r, as)}V${G}Z`, w, cls);
let ringStones = "";
for (let i = 0; i <= 8; i++) { const a = Math.PI * (i / 8); ringStones += `M${P(ax - ar * Math.cos(a), as - ar * Math.sin(a))}L${P(ax - (ar + 13) * Math.cos(a), as - (ar + 13) * Math.sin(a))}`; }
for (let y = as + 14; y < G; y += 14) ringStones += `M${P(ax - ar - 13, y)}h13M${P(ax + ar, y)}h13`;
let bars = "", tips = "";
const barY = 800;
for (let i = 0; i < 5; i++) { const x = ax - 25 + i * 12.5, y0 = as - Math.sqrt(Math.max(0, ar * ar - (x - ax) ** 2)) + 1; bars += `M${P(x, y0)}V${barY}`; tips += `M${P(x - 4, barY)}L${P(x, barY + 10)}L${P(x + 4, barY)}Z`; }
for (const y of [752, 768, 784, 798]) { const h = y < as ? Math.sqrt(ar * ar - (as - y) ** 2) : ar; bars += `M${P(ax - h + 1, y)}H${r1(ax + h - 1)}`; }
gate.push(A(ar + 13, 1.6, "stone"), A(ar, 2, "dark"), L(ringStones, 1), L(bars, 1.7, "grid"), L(tips, 1.2, "gridf"));
gate.push(...slit(ax, 702, 11, 22).slice(0, 1));
for (const [x, s] of [[g.x0, 31], [g.x1 - g.tw, 37]]) {
  const cx = x + g.tw / 2, r = g.tw / 2;
  gate.push(L(`M${P(x, G)}V${g.top}${ring(cx, g.top, r, false)}V${G}Z`, 2.2, "wall"), L(roundCourses(cx, g.top + 4, r, G - g.top - 4, { rh: 11, n: 6, s, keep: 0.55, free: (a, b) => !(Math.abs(a - cx) < 12 && b > 686 && b < 744) }), 0.9), L(shade(x, g.top + 4, g.tw, G - g.top - 6, { n: 7, s, part: 0.36 }), 0.85));
  gate.push(L(`${teeth(x - 5, g.top, g.tw + 10, 4, 16)}V${g.top + 13}H${x - 5}Z`, 2, "wall"), L(`M${P(x - 5, g.top + 6)}h${g.tw + 10}`, 1.1), L(shade(x - 5, g.top - 1, g.tw + 10, 14, { n: 4, s, part: 0.2 }), 0.8), ...slit(cx, 694, 10, 38));
}

// ---------------------------------------------------------------- the keep
const K = KEEP, kx1 = K.x + K.w, slab = [DIAL.x - 90, DIAL.y - 26, 180, 128];
const kFree = (x, y) => !(x > slab[0] - 8 && x < slab[0] + slab[2] + 8 && y > slab[1] - 6 && y < slab[1] + slab[3] + 10) && ![[498, 478], [598, 478], [498, 722], [598, 722]].some(([a, b]) => Math.abs(x - a) < 20 && y > b - 8 && y < b + 54);
const T = { x: 590, w: 46, top: 352 }; // the stair turret, with the flag pole
const keep = [
  L(`M${P(T.x + 23, T.top - 14)}V264`, 2.4), C(T.x + 23, 262, 3.2, 1.5, "cloth"),
  L(`${teeth(T.x - 4, T.top, T.w + 8, 3, 14)}V${T.top + 12}H${T.x - 4}Z`, 2, "wall"), L(`M${P(T.x, T.top + 12)}V${K.para}H${T.x + T.w}V${T.top + 12}Z`, 2, "wall"), L(courses(T.x, T.top + 12, T.w, K.para - T.top - 16, { rh: 10, bw: 18, s: 44, keep: 0.5 }), 0.9), L(shade(T.x, T.top + 12, T.w, K.para - T.top - 14, { n: 5, s: 45, part: 0.34 }), 0.85),
  L(`M${P(K.x, G)}V${K.top}H${kx1}V${G}Z`, 2.4, "wall"),
  L(courses(K.x, K.top + 2, K.w, G - K.top - 2, { rh: 11, bw: 24, s: 47, keep: 0.5, free: kFree }), 0.9),
  // corner stones
  L(Array.from({ length: 18 }, (_, i) => { const y = K.top + 8 + i * 22; return `M${P(K.x, y)}h${i % 2 ? 15 : 22}v11h-${i % 2 ? 15 : 22}M${P(kx1, y)}h-${i % 2 ? 22 : 15}v11h${i % 2 ? 22 : 15}`; }).join(""), 0.9),
  L(slant(kx1 - 13, K.top + 34, 12, G - K.top - 36, 6, 0.95), 0.8),
  // the wall walk
  L(`${teeth(K.x - 10, K.para, K.w + 20, 8, 20)}V${K.top + 2}H${K.x - 10}Z`, 2.4, "wall"), L(`M${P(K.x - 10, K.para + 8)}h${K.w + 20}`, 1.3), L(consoles(K.x - 8, K.top + 2, K.w + 16, 14, 14), 1.3), L(courses(K.x - 10, K.para + 8, K.w + 20, 22, { rh: 11, bw: 24, s: 49, keep: 0.5 }), 0.9),
  ...[[498, 478], [598, 478], [498, 722], [598, 722]].flatMap(([x, y]) => slit(x, y, 17, 40)),
];

// ---------------------------------------------------------------- the sundial on the keep's wall, small
const [sx, sy, sw, sh] = slab;
const dial = [
  L(`M${P(sx, sy)}h${sw}v${sh}h${-sw}Z`, 2.2, "plain"), L(`M${P(sx + 5, sy + 5)}h${sw - 10}v${sh - 10}h${-sw + 10}Z`, 1),
  L(`M${P(sx - 5, sy + sh + 5)}h${sw + 10}`, 2.2), ...hourLines(DIAL, { rim: 0.8, ring: 1.1, hour: 1.2, half: 0.7, marks: 1.7 }), ...rod(DIAL, 1.6),
];
// bushes at the foot of the walls
const bush = (x, y, r, s) => {
  let d = `M${P(x - r, y)}`, inner = "";
  for (let i = 0; i < 6; i++) { const a = Math.PI * (1 - (i + 1) / 6), k = r * (0.5 + 0.12 * rand(i, s)); d += `A${r1(k)},${r1(k)} 0 0 1 ${P(x + r * Math.cos(a), y - r * 0.86 * Math.sin(a))}`; }
  for (let i = 0; i < 9; i++) inner += `M${P(x - r * 0.5 + rand(i, s + 3) * r * 1.2, y - r * 0.14 - rand(i, s + 4) * r * 0.56)}q3,-4 7,-1`;
  return [L(`${d}Z`, 1.6, "leaf"), L(inner, 0.9)];
};
const green = [...bush(384, G + 1, 15, 2), ...bush(408, G + 1, 10, 5), ...bush(668, G + 1, 14, 9), ...bush(690, G + 1, 9, 12), ...bush(120, 866, 10, 15)];
writePlate("castle", "A castle of our own, with a sundial on the keep", {});
appendKeyed("castle", { ground: { w: 2, items: ground }, back: { w: 2, items: back }, walls: { w: 2, items: walls }, gate: { w: 2, items: gate }, keep: { w: 2, items: keep }, dial: { w: 2, items: dial }, green: { w: 1.6, items: green } });
