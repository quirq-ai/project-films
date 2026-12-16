// Plate "tower": the new tower, in the castle's own pixels. Keyed groups, so that a scene can bring
// them in alone: poles-b (the poles behind), stump, poles (the scaffold in front, with nobody on
// it), tools, hoist, stones (waiting on the ground), done (the finished tower) and flag.
import { P, r1, rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { DECKS, GROUND as G, NEW, POLES } from "./castle-geo.mjs";
import { C, L, cone, consoles, grass, ring, roundCourses, shade, slit, teeth } from "./stone.mjs";

const N = NEW, x0 = N.cx - N.r, x1 = N.cx + N.r;

// ---------------------------------------------------------------- the stump
// Its top is not level: the last stones are only partly laid.
const step = [[0, 0], [16, -11], [34, -11], [34, 0], [52, 0], [52, 11], [84, 11], [84, 0], [104, 0], [104, 11], [124, 11]];
let topLine = `M${P(x0, N.stump)}`;
for (const [a, b] of step) topLine += `L${P(x0 + a, N.stump + b)}`;
const stump = [
  L(`M${P(x0, N.stump + 11)}L${P(x0 + 124, N.stump + 11)}V${N.stump - 2}Q${P(N.cx, N.stump - 20)} ${P(x0, N.stump - 2)}Z`, 1.5, "dark"),
  L(`${topLine}V${G}H${x0}Z`, 2.4, "wall"),
  L(roundCourses(N.cx, N.stump + 11, N.r, G - N.stump - 13, { rh: 11, n: 9, s: 61, keep: 0.72 }), 1),
  L(`M${P(x0 + 16, N.stump - 11)}v11h18M${P(x0 + 34, N.stump)}v11h18M${P(x0 + 84, N.stump + 11)}h-32M${P(x0 + 104, N.stump + 11)}v-11`, 1.1),
  L(shade(x0, N.stump + 13, N.r * 2, G - N.stump - 16, { n: 9, s: 62, part: 0.34 }), 0.9),
];

// ---------------------------------------------------------------- the scaffold
const pole = (x, y0, y1, w = 6) => [L(`M${P(x - w / 2, y1)}V${y0}h${w}V${y1}Z`, 1.6, "wood"), L(`M${P(x - 0.6, y0 + 5)}V${r1(y0 + (y1 - y0) * 0.3)}M${P(x + 1, y0 + (y1 - y0) * 0.42)}V${r1(y0 + (y1 - y0) * 0.66)}M${P(x - 0.8, y0 + (y1 - y0) * 0.74)}V${y1 - 8}`, 0.7)];
const rail = (x, y, w) => [L(`M${P(x, y - 2.4)}h${w}v4.800h${-w}Z`, 1.3, "wood")];
const plank = (y, s) => [L(`M${P(722, y)}H954V${y + 9}H722Z`, 1.8, "wood"), L(`M${P(727, y + 3.2)}H${r1(800 + rand(s, 1) * 60)}M${P(846, y + 5.6)}H${r1(900 + rand(s, 2) * 40)}M${P(734, y + 6.4)}H${r1(770 + rand(s, 3) * 30)}M${P(800, y)}v9M${P(876, y)}v9`, 0.8)];
const tie = (x, y) => L(`M${P(x - 6, y - 6)}L${P(x + 6, y + 6)}M${P(x + 6, y - 6)}L${P(x - 6, y + 6)}M${P(x - 6, y - 2)}L${P(x + 5, y + 7)}`, 1.1);
const brace = (a, b, c, d) => L(`M${P(a - 2.4, b)}L${P(c - 2.4, d)}h4.800L${P(a + 2.4, b)}Z`, 1.2, "wood");
const ladder = (x, yb, yt, lean) => {
  let d = `M${P(x, yb)}L${P(x + lean, yt)}M${P(x + 19, yb)}L${P(x + 19 + lean, yt)}`, rungs = "";
  for (let y = yb - 10; y > yt + 4; y -= 11) { const q = (yb - y) / (yb - yt); rungs += `M${P(x + lean * q, y)}h19`; }
  return [L(d, 2.6), L(rungs, 1.6)];
};
const TOP = 462;
const polesBack = [786, 892].flatMap((x) => pole(x, TOP + 22, 742, 5));
const scaffold = [
  brace(738, 762, 800, 680), brace(938, 674, 878, 592), brace(738, 586, 800, 504),
  ...POLES.flatMap((x, i) => pole(x, TOP + (i % 2) * 7, G)),
  ...DECKS.flatMap((y, i) => [...plank(y, i), ...(i ? rail(730, y - 34, 216) : [])]),
  ...DECKS.flatMap((y) => POLES.map((x) => tie(x, y + 4))), ...DECKS.slice(1).flatMap((y) => [736, 940].map((x) => tie(x, y - 34))),
  ...ladder(905, G, DECKS[0] - 12, -10), ...ladder(752, DECKS[0], DECKS[1] - 12, 9), ...ladder(903, DECKS[1], DECKS[2] - 12, -9), ...ladder(752, DECKS[2], DECKS[3] - 12, 9),
];
// the tools, where somebody might have left them
const deck = (i) => DECKS[i];
const bucket = (x, y) => [L(`M${P(x - 10, y - 18)}L${P(x - 7.5, y)}h15L${P(x + 10, y - 18)}Z`, 1.5, "plain"), L(`M${P(x - 10, y - 18)}Q${P(x, y - 35)} ${P(x + 10, y - 18)}M${P(x - 9, y - 11)}h18`, 1.1)];
const tools = [
  ...bucket(826, deck(0)), L(`M${P(849, deck(0))}q12,-13 26,0Z`, 1.3, "plain"), L(`M${P(858, deck(0) - 8)}l13,-13M${P(869, deck(0) - 19)}l7,-7`, 2),
  L(`M${P(828, deck(1) - 3)}h24`, 3), L(`M${P(850, deck(1) - 9)}h8v10h-8Z`, 1.4, "stone"),
  L(`M${P(818, deck(2))}v-26h5v21h22v5Z`, 1.4, "plain"), // a mason's square
  // a cap on the pole: somebody has gone home
  L(`M${P(727, TOP + 1)}q1,-13 11,-13q10,0 11,12l8,2q-2,3 -8,2h-22Z`, 1.6, "cloth"), L(`M${P(738, TOP - 12)}v-2M${P(728, TOP - 2)}q10,-4 20,0`, 1),
];
const hoist = [
  L(`M${P(876, TOP + 4)}H996v7H876Z`, 1.7, "wood"), L(`M${P(942, TOP + 46)}L${P(972, TOP + 11)}h6L${P(942, TOP + 54)}Z`, 1.4, "wood"), L(`M${P(884, TOP + 8)}h60M${P(954, TOP + 7)}h30`, 0.7),
  C(985, TOP + 20, 8.5, 1.6, "plain"), C(985, TOP + 20, 2.4, 1.2), L(`M${P(985, TOP + 11)}v4`, 1.6),
  L(`M${P(993, TOP + 20)}V622M${P(977, TOP + 20)}C${P(972, 560)} ${P(956, 600)} ${P(946, 632)}`, 1.4),
  L(`M${P(979, 636)}L${P(993, 622)}L${P(1007, 636)}`, 1.3), L(`M${P(975, 636)}h36v25h-36Z`, 1.8, "wall"), L(`M${P(979, 641)}h12M${P(994, 649)}h13M${P(981, 655)}h9M${P(1005, 640)}v17M${P(1001, 644)}v14`, 0.8),
];
const block = (x, y, w, h, s) => [L(`M${P(x, y)}h${w}v${-h}h${-w}Z`, 1.6, "wall"), L(`M${P(x + 4, y - h + 5)}h${r1(w * 0.4)}M${P(x + w * 0.5, y - 5)}h${r1(w * 0.36)}M${P(x + w - 4, y - h + 3)}v${h - 6}M${P(x + w - 8, y - h + 5 + rand(s, 1) * 3)}v${h - 10}`, 0.8)];
const stones = [...block(958, G + 1, 30, 18, 1), ...block(990, G + 1, 27, 18, 2), ...block(970, G - 17, 31, 17, 3), L(grass(952, 1024, G + 1, 6, 71), 1)];

// ---------------------------------------------------------------- the finished tower
const free = (x, y) => ![[N.cx - 6, 520], [N.cx + 14, 632], [N.cx - 12, 742]].some(([a, b]) => Math.abs(x - a) < 16 && y > b - 8 && y < b + 52);
const done = [
  L(`M${P(x0, G)}V${N.top}${ring(N.cx, N.top, N.r, false)}V${G}Z`, 2.4, "wall"),
  L(roundCourses(N.cx, N.top + 14, N.r, G - N.top - 16, { rh: 11, n: 9, s: 81, keep: 0.5, free }), 0.95),
  L(shade(x0, N.top + 20, N.r * 2, G - N.top - 24, { n: 10, s: 82, part: 0.36 }), 0.9), L(shade(x0, N.top + 20, 22, G - N.top - 24, { n: 2, s: 85, part: 0.7 }), 0.7),
  ...cone(N.cx, N.apex, N.top - 40, N.r + 2, 84, 9),
  L(`${teeth(x0 - 11, N.top - 26, N.r * 2 + 22, 7, 17)}V${N.top + 3}H${x0 - 11}Z`, 2.4, "wall"), L(`M${P(x0 - 11, N.top - 18)}h${N.r * 2 + 22}`, 1.2), L(consoles(x0 - 8, N.top + 3, N.r * 2 + 16, 11, 14), 1.3), L(shade(x0 - 11, N.top - 18, N.r * 2 + 22, 20, { n: 8, s: 88, part: 0.26 }), 0.85),
  ...slit(N.cx - 6, 520, 16, 40), ...slit(N.cx + 14, 632, 16, 40), ...slit(N.cx - 12, 742, 16, 40),
  L(grass(x0 - 8, x1 + 10, G + 1, 12, 89), 1),
];
const flagpole = [L(`M${P(N.cx, N.apex + 4)}V${N.pole}`, 2.4), C(N.cx, N.pole - 3, 3.4, 1.5, "cloth")];


// ---------------------------------------------------------------- the place before anything is built: four pegs and a cord
const plot = [L(`M${P(770, G - 15)}Q${P(836, G - 9)} ${P(906, G - 15)}M${P(782, G - 22)}Q${P(836, G - 18)} ${P(894, G - 22)}M${P(770, G - 15)}L${P(782, G - 22)}M${P(906, G - 15)}L${P(894, G - 22)}`, 1.1)];
for (const [x, h] of [[782, 26], [894, 26], [770, 22], [906, 22]]) plot.push(L(`M${P(x - 2.5, G + (h === 22 ? 3 : -3))}V${G - h}h5V${G + (h === 22 ? 3 : -3)}Z`, 1.4, "wood"));

// ---------------------------------------------------------------- ivy, for a tower that has waited a long time
const ivy = [];
const stem = (x0, top, sway, s) => {
  const pts = []; let d = "", lf = "", vn = "";
  for (let i = 0; i <= 26; i++) { const q = i / 26, y = G - 2 - (G - 2 - top) * q; pts.push([x0 + Math.sin(q * 5.4 + s) * sway * (0.4 + q) + (rand(i, s) - 0.5) * 5, y]); }
  pts.forEach(([x, y], i) => (d += i ? `L${P(x, y)}` : `M${P(x, y)}`));
  pts.forEach(([x, y], i) => {
    if (i < 1) return;
    for (const m of [-1, 1]) {
      if (rand(i * 2 + m, s + 3) > 0.84) continue;
      const a = (m > 0 ? -0.35 : Math.PI + 0.35) + (rand(i, s + (m > 0 ? 5 : 6)) - 0.5) * 0.9, k = (8.5 - i * 0.12) * (0.75 + rand(i, s + 8 + m) * 0.5), lx = x + Math.cos(a) * k * 0.7, ly = y + Math.sin(a) * k * 0.5;
      const q = (u, v) => P(lx + Math.cos(a) * u * k - Math.sin(a) * v * k, ly + Math.sin(a) * u * k + Math.cos(a) * v * k);
      lf += `M${q(0, 0)}L${q(0.1, -0.55)}L${q(0.55, -0.5)}L${q(0.62, -0.22)}L${q(1.25, 0)}L${q(0.62, 0.22)}L${q(0.55, 0.5)}L${q(0.1, 0.55)}Z`;
      vn += `M${q(0.08, 0)}L${q(0.95, 0)}`;
    }
  });
  return [L(d, 1.6), L(lf, 1.1, "leaf"), L(vn, 0.7)];
};
ivy.push(...stem(x0 + 16, 500, 13, 2), ...stem(x0 + 46, 596, 12, 5), ...stem(x1 - 18, 548, 12, 9), ...stem(x1 - 44, 668, 10, 13));

writePlate("tower", "The new tower, from a stump in a scaffold to the finished tower", {});
appendKeyed("tower", { "poles-b": { w: 2, items: polesBack }, stump: { w: 2, items: stump }, poles: { w: 2, items: scaffold }, tools: { w: 2, items: tools }, hoist: { w: 2, items: hoist }, stones: { w: 2, items: stones }, done: { w: 2, items: done }, flagpole: { w: 2, items: flagpole }, plot: { w: 1.4, items: plot }, ivy: { w: 1.4, items: ivy } });
