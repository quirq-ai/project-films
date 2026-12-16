// espalier: THE FILE AS A TREE. A fruit tree trained flat on three wires along a garden wall. The
// trunk is the file, a heading is a branch, a name with a value is a fruit. Every word on it is a
// word in lab/pyproject.toml. Pears are words, the apple is a number. The branches never move, and
// each is a group of its own, so that a scene can let it grow.
//
//   node assets/plates/src/espalier.mjs

import { circle, line, path_, rect, P, rand, r1 } from "./lib.mjs";
import { limb, leaf, spur, plate, key, pear, at } from "./grow.mjs";
import { WIRE, GROUND, WALL, TRUNK, NAME, HANG } from "./tree-geo.mjs";
import { writeGroups } from "./write.mjs";

const { x0, x1, y0 } = WALL;

// ---------------------------------------------------------------- the wall: a few bricks, not all
const bricks = [], BW = 66, BH = 25;
let rows = "";
const quiet = (x, y, w) => // nothing behind a word or a fruit
  (y > 326 && y < 520 && x + w > 744 && x < 1078) || (y > 206 && y < 392 && x + w > 1590 && x < 1774) || (y > 470 && y < 530 && x + w > 1130 && x < 1246) || (y > 232 && y < 292 && x + w > 1420 && x < 1566);
for (let r = 0; r < 15; r++) {
  const y = y0 + 22 + r * BH;
  for (let c = -1; c < 17; c++) {
    const x = x0 + c * BW + (r % 2 ? BW / 2 : 0), a = Math.max(x, x0 + 4), b = Math.min(x + BW, x1 - 4);
    if (b - a < 12) continue;
    const near = Math.min(...[[790, 250], [1250, 330], [1010, 560], [1500, 420], [1776, 560], [1330, 590], [860, 600]].map(([u, v]) => Math.hypot((x + 33 - u) * 0.62, y - v)));
    if (near > 62 + 34 * rand(r * 31 + c, 4) || quiet(a, y, b - a)) continue;
    bricks.push(rect(a + 2, y + 2, b - a - 4, BH - 4, 2));
    if (rand(r * 17 + c, 9) > 0.62) rows += `M${P(a + 8, y + BH - 8)}L${P(a + 20, y + 8)}M${P(a + 16, y + BH - 8)}L${P(a + 28, y + 8)}`;
  }
}
const wall = [line(x0, y0 + 14, x1, y0 + 14), line(x0, y0, x1, y0), line(x0, y0, x0, y0 + 14), line(x1, y0, x1, y0 + 14)];
let cope = "";
for (let x = x0 + 88; x < x1 - 20; x += 92) cope += `M${P(x, y0)}L${P(x, y0 + 14)}`;
wall.push(path_(cope), ...bricks, path_(rows));

// the same bricks, every one, where the moon of chapter III shines on them: brighter near it
const moon = [];
for (let r = 0; r < 16; r++) {
  const y = y0 + 22 + r * BH;
  for (let c = 6; c < 17; c++) {
    const x = x0 + c * BW + (r % 2 ? BW / 2 : 0), a = Math.max(x, x0 + 4), b = Math.min(x + BW, x1 - 4);
    if (b - a < 12 || y + BH > GROUND) continue;
    const far = Math.hypot((a + b) / 2 - 1664, y + BH / 2 - 366), o = Math.max(0, 1 - far / 330) ** 1.5;
    if (o < 0.05 || (y > 212 && y < 246 && b > 1596 && a < 1766) || (y > 232 && y < 290 && b > 1424 && a < 1564)) continue;
    moon.push(`<rect opacity="${r1(o * 10) / 10}" x="${r1(a + 2)}" y="${r1(y + 2)}" width="${r1(b - a - 4)}" height="${BH - 4}" rx="2"/>`);
  }
}

// ---------------------------------------------------------------- three wires and their eyes
const wires = [];
for (const [i, y] of WIRE.entries()) {
  wires.push(line(x0 + 6, y, x1 - 6, y));
  for (const x of [x0 + 10, x0 + 190, x1 - 196, x1 - 10]) if (!(i === 1 && x < 1000 && x > 800)) wires.push(circle(x, y, 4.6));
}

// ---------------------------------------------------------------- the ground
const ground = [line(x0 - 4, GROUND, x1, GROUND)];
let soil = "";
for (let i = 0; i < 74; i++) {
  const x = x0 + 10 + i * 14.3 + rand(i, 2) * 8, n = 5 + rand(i, 5) * 9;
  soil += `M${P(x, GROUND + 6 + rand(i, 8) * 5)}l${r1(n)},0`;
}
const tuft = (x, s) => `M${P(x, GROUND)}q${r1(-2 * s)},${-9 * s} ${r1(-7 * s)},${-13 * s}M${P(x + 3, GROUND)}q0,${-10 * s} ${r1(1.5 * s)},${-17 * s}M${P(x + 6, GROUND)}q${r1(2 * s)},${-8 * s} ${r1(8 * s)},${-12 * s}`;
const grass = [762, 858, 946, 1184, 1262, 1404, 1530, 1622, 1746, 1790].map((x, i) => tuft(x, 0.7 + rand(i, 3) * 0.5)).join("");

// ---------------------------------------------------------------- the limbs
const T = TRUNK;
const tie = (x, y, r = 12) => `<path class="b" d="M${P(x - 4, y - r)}C${P(x + 6, y - r * 0.4)} ${P(x + 6, y + r * 0.4)} ${P(x - 4, y + r)}M${P(x + 2, y - r)}C${P(x + 12, y - r * 0.4)} ${P(x + 12, y + r * 0.4)} ${P(x + 2, y + r)}"/>`;
const trunk = [
  spur(T + 8, 318, [-128, -58, -92], 42, 2), leaf(T + 12, 300, -20, 40), leaf(T + 2, 336, 196, 36),
  limb([[T, GROUND + 3], [T - 1, 600], [T - 2, 578], [T, 548], [T + 3, 500], [T - 2, 440], [T + 1, 381], [T + 5, 336], [T + 12, 298]], [112, 74, 52, 43, 38, 33, 28, 19, 9], 0, { seed: 11, per: 7, bark: 44, rough: 0.2, knots: [[0.46, 6], [0.8, 4]] }),
  `<path class="b" d="M${P(T - 30, GROUND - 1)}C${P(T - 19, GROUND - 12)} ${P(T - 17, GROUND - 26)} ${P(T - 15, GROUND - 44)}M${P(T + 29, GROUND - 1)}C${P(T + 19, GROUND - 12)} ${P(T + 16, GROUND - 26)} ${P(T + 13, GROUND - 42)}M${P(T - 8, GROUND - 2)}C${P(T - 9, GROUND - 22)} ${P(T - 6, GROUND - 40)} ${P(T - 9, GROUND - 60)}M${P(T + 8, GROUND - 2)}C${P(T + 6, GROUND - 18)} ${P(T + 9, GROUND - 34)} ${P(T + 5, GROUND - 56)}"/>`,
];
const project = [
  spur(1066, 372, [-62, -118], 36, 4), leaf(852, 389, 84, 36), leaf(838, 388, 118, 30), leaf(758, 372, -126, 36), leaf(752, 384, 168, 34), leaf(966, 390, 96, 32),
  limb([[T + 4, 396], [1060, 383], [980, 380], [900, 384], [820, 379], [758, 382]], 23, 8, { seed: 21, per: 9, bark: 16, knots: [[0.3, 3.4]] }),
  tie(922, 381, 11), tie(782, 381, 9),
];
const projectT = [plate(...NAME.project, "project"), key(HANG.name[0], 352, "name"), key(HANG.version[0], 352, "version")];
const tool = [
  spur(1140, 490, [-118, -70], 36, 3), spur(1262, 490, [-124, -60], 36, 5), spur(1356, 492, [-112, -58, -84], 38, 8), leaf(1306, 510, 66, 34), spur(1452, 490, [-126, -66], 36, 9), leaf(1420, 508, 106, 34), spur(1556, 492, [-116, -52], 38, 10), leaf(1512, 508, 72, 34), leaf(1600, 508, 110, 32), leaf(1764, 490, -62, 36), leaf(1778, 492, -4, 36),
  limb([[T - 4, 512], [1150, 502], [1260, 499], [1380, 503], [1500, 498], [1620, 502], [1720, 499], [1780, 494]], 25, 8, { seed: 31, per: 9, bark: 26, knots: [[0.36, 4], [0.64, 3]] }),
  tie(1248, 500, 13), tie(1474, 500, 11), tie(1736, 500, 9),
];
const toolT = [plate(...NAME.tool, "tool")];
const balck = [
  leaf(1300, 430, 190, 36), leaf(1312, 400, -8, 38), leaf(1330, 346, 178, 36), leaf(1346, 322, 14, 38), leaf(1376, 292, -138, 38), spur(1420, 256, [-122, -70], 36, 12), leaf(1418, 272, 82, 34), spur(1578, 270, [104, 62], 36, 13), leaf(1576, 255, -98, 34), leaf(1768, 264, -6, 38), leaf(1752, 272, 66, 36),
  limb([[1284, 504], [1294, 452], [1312, 382], [1344, 318], [1396, 274], [1470, 261], [1580, 264], [1690, 259], [1770, 264]], 19, 7, { seed: 41, per: 9, bark: 22, knots: [[0.5, 3]] }),
  tie(1440, 262, 10), tie(1604, 262, 9),
];
const balckT = [plate(...NAME.balck, "balck", { cls: "wrong" }), plate(...NAME.balck, "black", { cls: "right" }), key(HANG.apple[0], 238, "line-length")];

writeGroups("espalier", "The file as a tree on a wall", [
  ["wall", 1.1, wall],
  ["moon", 1.4, moon],
  ["wires", 1.3, wires],
  ["ground", 2.2, ground],
  ["soil", 1.2, [path_(soil), path_(grass)]],
  ["balck", 2.5, balck],
  ["tool", 2.6, tool],
  ["project", 2.6, project],
  ["trunk", 2.8, trunk],
  ["name", 2.4, [at(...HANG.name, pear('"week"', { size: 17 }), "fr")]],
  ["version", 2.4, [at(...HANG.version, pear('"1.0"', { size: 18 }), "fr")]],
  ["projectT", 2.2, projectT],
  ["toolT", 2.2, toolT],
  ["balckT", 2.2, balckT],
]);
