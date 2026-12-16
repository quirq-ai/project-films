// Plate "cave" (frames 11 and 12): Plato's cave, cut open along its length. On the left the end
// wall, turned a little to us, where the shadows fall; three people sitting with their backs to
// the light; on the right the mouth, and outside it, in daylight, the thing itself.
//
// Parts a scene reveals on a word are keyed groups: the lit wall (lit), the violin's shadow (pic;
// the word's is text, set by the scene at WORD), the light that makes them (light, lightw), five
// more shadows along the cave (more1 to more5), the lines back to the thing (back, backmore) and
// the mouth with the thing in it (mouth).
// wall(u, v) is a point on the end wall: u 0 to 1 from the near edge in, v 0 to 1 downwards.

import { appendKeyed } from "./keyed.mjs";
import { P, line, path_, r1, writePlate } from "./lib.mjs";
import { draw, violinShadow } from "./things.mjs";
import { rng } from "./world.mjs";

const poly = (pts, close = false) => `M${pts.map(([x, y]) => P(x, y)).join("L")}${close ? "Z" : ""}`;
/** A rock edge through the given points: each span broken into uneven pieces and pushed about. */
function rock(pts, amp, seed, step = 17) {
  const R = rng(seed), out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b] = [pts[i], pts[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    for (let d = 0; d < L - step * 0.4; d += step * (0.45 + R() * 1.5)) {
      const t = d / L, push = d || i ? (R() - 0.5) * 2 * amp : 0;
      out.push([a[0] + (b[0] - a[0]) * t - ((b[1] - a[1]) / L) * push, a[1] + (b[1] - a[1]) * t + ((b[0] - a[0]) / L) * push]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

// ------------------------------------------------------------------ the end wall
const W = { nt: [0, 126], nb: [0, 752], ft: [392, 214], fb: [392, 604] };
export const wall = (u, v) => {
  // depth: equal steps on the wall look shorter further in
  const k = (u * 1.34) / (1 + 0.34 * u), x = W.nt[0] + (W.ft[0] - W.nt[0]) * k;
  const t = W.nt[1] + (W.ft[1] - W.nt[1]) * k, b = W.nb[1] + (W.fb[1] - W.nb[1]) * k;
  return [x, t + (b - t) * v];
};
// the violin's shadow: its 590 units become 0.62 of the wall's height
const SH = { u: 0.235, v: 0.47, s: 0.00113 };
const shadow = violinShadow().map((pl) => pl.map(([x, y]) => wall(SH.u + x * SH.s * 1.15, SH.v + y * SH.s)));

// ------------------------------------------------------------------ the cave
const ceilFar = rock([[392, 214], [520, 236], [640, 208], [770, 238], [900, 214], [1030, 246], [1130, 232], [1208, 262]], 9, 5);
const floorFar = rock([[392, 604], [560, 612], [740, 602], [900, 612], [1060, 606], [1196, 618]], 4, 6);
const ceilNear = rock([[0, 126], [150, 138], [330, 120], [520, 146], [700, 126], [880, 150], [1040, 130], [1190, 146], [1330, 124]], 9, 7);
const floorNear = rock([[0, 752], [260, 748], [520, 756], [800, 748], [1060, 754], [1250, 746]], 3, 8);
// the mouth: the edge of the daylight
const lip = rock([[1250, 746], [1214, 690], [1196, 618], [1184, 520], [1204, 410], [1208, 262], [1262, 188], [1330, 124]], 8, 9, 15);
const wallTop = rock([W.nt, W.ft], 5, 21), wallFoot = rock([W.nb, W.fb], 4, 22);
const hang = (x, y, l, w) => path_(`M${P(x - w, y)}L${P(x - w * 0.2, y + l)}L${P(x + w, y + 2)}`);

const R = rng(77);
const strata = [];
for (let i = 0; i < 46; i++) {
  const x = 420 + R() * 730, y = 262 + R() * 320, l = 16 + R() * 50;
  strata.push(path_(`M${P(x, y)}q${r1(l / 2)} ${r1((R() - 0.5) * 9)} ${r1(l)} ${r1((R() - 0.5) * 5)}`));
}
/** Rock in section: short strokes leaning away from an edge. */
const section = (pts, dx, dy, every, seed) => { const Q = rng(seed); return path_(pts.filter((_, i) => i % every === 0).map(([x, y]) => `M${P(x, y)}l${r1(dx * (0.6 + Q() * 0.7))} ${r1(dy * (0.6 + Q() * 0.7))}`).join("")); };

// ------------------------------------------------------------------ the people
/** One person sitting on the ground in a cloak, facing left, their feet at y 0. */
function sitter(x, y, s) {
  const g = (d, c = "") => `<path${c ? ` class="${c}"` : ""} d="${d}"/>`;
  const at = `transform="translate(${r1(x)} ${r1(y)}) scale(${s})"`;
  return {
    main: `<g ${at}>${g("M-4 -152C-30 -146 -38 -116 -44 -96C-62 -92 -82 -86 -90 -74C-96 -54 -94 -30 -90 -8L-112 -4C-116 0 -114 4 -108 4L56 4C62 -30 58 -84 42 -118C34 -138 18 -152 -4 -152Z", "cloth")}${g("M-34 -180C-34 -198 -20 -208 -4 -207C14 -206 23 -192 21 -175C20 -163 13 -153 2 -150C-8 -147 -20 -149 -26 -156L-30 -163L-37 -165L-33 -173Z", "cloth")}</g>`,
    det: `<g ${at}>${g("M-20 -202C-2 -196 8 -184 6 -164M21 -175C17 -168 13 -160 2 -150")}${g("M-8 -140C6 -104 4 -56 -20 -30M18 -138C34 -100 34 -44 22 0M-44 -96C-28 -88 -18 -70 -20 -52M-90 -74C-70 -70 -50 -56 -44 -34M-70 -80C-58 -50 -62 -20 -66 2")}${g(Array.from({ length: 13 }, (_, i) => `M${P(48 - i * 0.6 - (i < 4 ? (4 - i) * 3.4 : 0), -116 + i * 9)}l${-13 - (i % 2) * 5} 3`).join(""))}</g>`,
  };
}
const people = [sitter(676, 662, 0.72), sitter(598, 690, 0.8), sitter(508, 722, 0.88)];

writePlate("cave", "Plato's cave, cut open", {
  con: [],
  main: [
    path_(poly(wallTop)), path_(poly(wallFoot)),
    path_(poly(ceilFar)), path_(poly(floorFar)), path_(poly(ceilNear)), path_(poly(floorNear)),
    ...people.map((p) => p.main),
  ],
  det: [
    section(ceilNear, -13, -24, 1, 31), section(floorNear, -12, 17, 1, 32),
    ...[[468, 228, 38, 9], [560, 226, 22, 7], [704, 222, 46, 10], [836, 226, 26, 8], [952, 228, 40, 9], [1086, 238, 24, 7]].map((h) => hang(...h)),
    ...strata,
    path_(Array.from({ length: 22 }, (_, i) => `M${P(430 + i * 34, 640 + ((i * 37) % 80))}h${r1(12 + ((i * 13) % 18))}`).join("")),
    ...people.map((p) => p.det),
  ],
});

// ------------------------------------------------------------------ outside, in daylight
// The thing stands on a flat stone just outside the mouth.
export const THING = { x: 1428, y: 432, h: 372 };
const right = 1672; // the sheet's edge at mount M01 (screen x 1876)
const day = `${poly(lip)}L${P(right, 124)}L${P(right, 746)}Z`;
const hills = [
  path_(`M${P(1206, 560)}C${P(1270, 520)} ${P(1330, 528)} ${P(1390, 548)}C${P(1460, 570)} ${P(1520, 520)} ${P(1590, 512)}C${P(1630, 508)} ${P(1650, 516)} ${P(right, 524)}`),
  path_(`M${P(1200, 602)}C${P(1300, 590)} ${P(1420, 606)} ${P(1520, 592)}C${P(1580, 584)} ${P(1640, 590)} ${P(right, 598)}`),
];
const sun = { x: 1582, y: 258, r: 32 };
const top = [THING.x, THING.y - THING.h / 2], foot = [THING.x, THING.y + THING.h / 2];
const sTop = wall(SH.u, SH.v - 290 * SH.s), sFoot = wall(SH.u, SH.v + 290 * SH.s);
// where the word's shadow lies, as a box on the wall
export const WORD = { u0: 0.47, u1: 0.95, v0: 0.42, v1: 0.57 };
const wTop = wall((WORD.u0 + WORD.u1) / 2, WORD.v0), wFoot = wall((WORD.u0 + WORD.u1) / 2, WORD.v1);
const mid = [THING.x - 16, THING.y + 30];

// More shadows of the same thing, each in its own patch of light further along the cave.
const blob = (x, y, rx, ry, seed) => {
  const Q = rng(seed), w = Array.from({ length: 7 }, (_, i) => [2 + i, (Q() - 0.5) * 0.11, Q() * 6.28]);
  return poly(Array.from({ length: 64 }, (_, i) => { const a = (i * Math.PI) / 32, q = 1 + w.reduce((t, [n, m, f]) => t + m * Math.cos(n * a + f), 0); return [x + rx * q * Math.cos(a), y + ry * q * Math.sin(a)]; }), true);
};
const turn = (polys, x, y, sc, deg, sx = 1) => { const c = Math.cos((deg * Math.PI) / 180), n = Math.sin((deg * Math.PI) / 180); return polys.map((pl) => pl.map(([u, v]) => [x + (u * sx * c - v * n) * sc, y + (u * sx * n + v * c) * sc])); };
const word = (x, y, t, size) => `<text class="display dark" x="${x}" y="${y}" text-anchor="middle" font-size="${size}">${t}</text>`;
const lit = (d) => `<path class="lit" stroke="none" d="${d}"/>`;
const dark = (polys) => polys.map((p) => `<path class="shadow" stroke="none" d="${poly(p, true)}"/>`).join("");
const SIDE = [[[-5, -290], [8, -286], [10, -262], [3, -246], [9, -70], [20, -62], [27, 20], [22, 100], [28, 200], [20, 288], [-10, 288], [-16, 200], [-11, 100], [-15, 20], [-9, -62], [-9, -246], [-12, -270]]];
export const MORE = [
  { at: [482, 352], r: [62, 92], of: dark(turn(SIDE, 482, 352, 0.27, 4)) },
  { at: [630, 320], r: [84, 46], of: word(630, 334, "fiddle", 46) },
  { at: [806, 372], r: [100, 62], of: dark(turn(violinShadow(), 806, 374, 0.29, 74)) },
  { at: [962, 496], r: [112, 48], of: word(962, 509, "four strings", 42) },
  { at: [1052, 338], r: [74, 80], of: dark(turn(violinShadow(), 1052, 338, 0.235, -38, 0.82)) },
];

appendKeyed("cave", {
  mouth: {
    w: 2.6,
    items: [
      `<path class="day" stroke="none" d="${day}"/>`,
      `<circle class="sun" cx="${sun.x}" cy="${sun.y}" r="${sun.r}"/>`,
      `<g stroke-width="1.4">${path_(Array.from({ length: 20 }, (_, i) => { const a = (i * Math.PI) / 10, q = i % 2 ? 13 : 21; return `M${P(sun.x + Math.cos(a) * 43, sun.y + Math.sin(a) * 43)}L${P(sun.x + Math.cos(a) * (43 + q), sun.y + Math.sin(a) * (43 + q))}`; }).join(""))}${hills.join("")}${path_(Array.from({ length: 26 }, (_, i) => `M${P(1240 + i * 16.4, 640 + ((i * 29) % 92))}h${r1(8 + ((i * 11) % 16))}`).join(""))}</g>`,
      path_(poly(lip)), line(1250, 746, right, 746),
      // the stone
      `<path class="stone" d="M${P(1342, 632)}L${P(1358, 610)}L${P(1500, 610)}L${P(1518, 632)}L${P(1512, 676)}L${P(1348, 676)}Z"/>`,
      `<g stroke-width="1.3">${path_(`M${P(1342, 632)}H1518`)}${path_(Array.from({ length: 17 }, (_, i) => `M${P(1352 + i * 10, 638)}v${i % 2 ? 22 : 31}`).join(""))}</g>`,
      draw("violin", { x: THING.x, y: THING.y, h: THING.h, rot: 0, sw: 2.3 }),
    ],
  },
  lit: {
    w: 1.1,
    items: [
      lit(`${poly(wallTop)}L${[...wallFoot].reverse().map(([x, y]) => P(x, y)).join("L")}Z`),
      `<g class="joints">${[0.2, 0.4, 0.6, 0.8].map((v) => path_(`M${P(...wall(0, v))}L${P(...wall(1, v))}`)).join("")}${[0.24, 0.5, 0.75].map((u) => path_(`M${P(...wall(u, 0.02))}L${P(...wall(u, 0.98))}`)).join("")}</g>`,
    ],
  },
  pic: { w: 1, items: [dark(shadow)] },
  backmore: { w: 2, items: MORE.map((m) => path_(`M${P(m.at[0] + m.r[0] * 0.9, m.at[1] + 4)}L${P(...mid)}`)) },
  // the light that makes each shadow, from the thing to the wall
  light: { w: 1.1, items: [[top, sTop], [foot, sFoot]].map(([a, b]) => path_(`M${P(...a)}L${P(...b)}`)) },
  lightw: { w: 1.1, items: [[[THING.x, THING.y - 60], wTop], [[THING.x, THING.y + 90], wFoot]].map(([a, b]) => path_(`M${P(...a)}L${P(...b)}`)) },
  // one starts at the violin's neck and passes above the word, the other at the word's end
  back: { w: 3, items: [[wall(SH.u + 0.03, SH.v - 0.2), mid], [wall(WORD.u1 + 0.005, 0.5), mid]].map(([a, b]) => path_(`M${P(...a)}L${P(...b)}`)) },
  ...Object.fromEntries(MORE.map((m, i) => [`more${i + 1}`, { w: 1, items: [lit(blob(...m.at, ...m.r, 60 + i)), m.of] }])),
});
