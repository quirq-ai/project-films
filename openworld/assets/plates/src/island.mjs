// island: FIG. 2, the island as the generator left it. Drawn from the committed heightmap
// (world/terrain/*.res, decoded into data/island.json by decode/export.py): the coast (0 m),
// contours every 20 m with 100 and 200 m heavier, sea-floor lines at -4, -10 and -18 m, the
// 8 by 8 grid of 256 m Terrain3D regions, and the 2,048 m world square. North (-Z) is up.
//
// Keyed groups (scenes 04 and 05 reveal them on words):
//   04: seed, hills, ridges, coast, dim
//   05: sum (the three summit beacons, accent), nine (the other nine), gap (260 m), camp (160 m)
//
//   node assets/plates/src/island.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { line, circle, path_, mono, note, leader, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const D = JSON.parse(fs.readFileSync(path.join(here, "data/island.json"), "utf8"));

// world metres -> plate units: the 2,048 m square fills X 450..1350, Y 50..950
export const K = 900 / 2048;
export const X = (x) => 900 + x * K;
export const Y = (z) => 500 + z * K;

const con = [], main = [], det = [], acc = [], lbl = [];

/** A polyline in metres as several short paths, so a layer draws on with a stagger. */
function chunks(pts, n = 22) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i += n) {
    const part = pts.slice(i, i + n + 1);
    out.push(path_("M" + part.map(([x, z]) => P(X(x), Y(z))).join("L")));
  }
  return out;
}

// ---------------------------------------------------------------- construction
con.push(path_(`M${P(X(-1024), Y(-1024))}H${X(1024)}V${Y(1024)}H${X(-1024)}Z`));
for (let i = 1; i < 8; i++) {
  for (let j = 1; j < 8; j++) {
    const x = X(-1024 + i * 256), y = Y(-1024 + j * 256);
    con.push(path_(`M${P(x - 7, y)}H${x + 7}M${P(x, y - 7)}V${y + 7}`));
  }
}
for (const L of [-18, -10, -4]) for (const pl of D.contours[L]) con.push(...chunks(pl, 30));

// ---------------------------------------------------------------- the island
for (const L of D.levels.filter((l) => l >= 0)) {
  const heavy = L === 0 || L === 100 || L === 200;
  for (const pl of D.contours[L]) (heavy ? main : det).push(...chunks(pl, L === 0 ? 18 : 24));
}

// scale bar (in the sea, top left) and north arrow (top right)
const sb = { x: X(-960), y: Y(-975) };
con.push(line(sb.x, sb.y, sb.x + 500 * K, sb.y));
for (const m of [0, 100, 200, 300, 400, 500]) con.push(line(sb.x + m * K, sb.y - (m % 250 ? 5 : 9), sb.x + m * K, sb.y + 5));
lbl.push(mono(sb.x, sb.y + 26, "0", { size: 16, ls: 1, anchor: "middle" }));
lbl.push(mono(sb.x + 250 * K, sb.y + 26, "250", { size: 16, ls: 1, anchor: "middle" }));
lbl.push(mono(sb.x + 500 * K, sb.y + 26, "500 m", { size: 16, ls: 1, anchor: "middle" }));
const na = { x: X(960), y: Y(880) };
det.push(path_(`M${P(na.x, na.y + 34)}L${P(na.x, na.y - 30)}M${P(na.x - 9, na.y - 14)}L${P(na.x, na.y - 30)}L${P(na.x + 9, na.y - 14)}`));
lbl.push(mono(na.x, na.y + 58, "N", { size: 20, ls: 0, anchor: "middle" }));

// index contour labels: on the southmost point of the longest 100 and 200 m lines
for (const L of [100, 200]) {
  const pl = D.contours[L].slice().sort((a, b) => b.length - a.length)[0];
  const [x, z] = pl.reduce((m, p) => (p[1] > m[1] ? p : m));
  lbl.push(mono(X(x) + 6, Y(z) + 22, `${L}`, { size: 16, ls: 1 }));
}
writePlate("island", "The island from its committed heightmap: coast, 20 m contours, the 256 m regions", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: 04
const fmt = (n) => n.toLocaleString("en-US");
const keyLeader = (x1, y1, x2, y2, text) => {
  const [d, lx, ly] = leader(x1, y1, x2, y2, 40);
  return { items: [d], texts: [note(lx, ly, text, { size: 30, anchor: x2 >= x1 ? "start" : "end" })] };
};
const hills = keyLeader(X(360), Y(240), X(690), Y(470), "rolling hills");
const ridges = keyLeader(X(40), Y(-640), X(430), Y(-880), "ridged mountains");
// the coast leader ends on the 0 m line itself, at its point nearest (-735, 420)
const [cx0, cz0] = D.contours[0].flat().reduce((m, p) => (Math.hypot(p[0] + 735, p[1] - 420) < Math.hypot(m[0] + 735, m[1] - 420) ? p : m));
const coast = keyLeader(X(cx0), Y(cz0), X(-860), Y(700), "a ragged coast");
const dimX = X(1024) + 34;
const dim = {
  items: [
    line(dimX, Y(-1024), dimX, Y(1024)),
    path_(`M${P(dimX - 10, Y(-1024))}H${dimX + 10}M${P(dimX - 10, Y(1024))}H${dimX + 10}`),
    ...Array.from({ length: 7 }, (_, i) => line(dimX - 5, Y(-768 + i * 256), dimX + 5, Y(-768 + i * 256))),
  ],
  texts: [
    mono(dimX + 18, Y(-30), `${fmt(D.size)} m`, { size: 22, ls: 2 }),
    mono(dimX + 18, Y(70), "8 × 256 m", { size: 16, ls: 2 }),
    mono(dimX + 18, Y(120), "REGIONS", { size: 16, ls: 2 }),
  ],
};
const seed = { items: [], texts: [mono(X(-960), Y(-860), "SEED 20261208", { size: 20, ls: 3 }), mono(X(-960), Y(-812), "FOUR NOISE LAYERS", { size: 16, ls: 3 })] };
appendKeyed("island", {
  seed: { tone: "det", ...seed },
  hills: { tone: "det", ...hills },
  ridges: { tone: "det", ...ridges },
  coast: { tone: "det", ...coast },
  dim: { tone: "det", w: 1.4, ...dim },
});

// ---------------------------------------------------------------- keyed: 05
const beacon = (x, z, r, up) => [circle(X(x), Y(z), r), line(X(x), Y(z) - r, X(x), Y(z) - r - up)];
const B = D.beacons;
const sum = { items: [], texts: [] };
const sumLbl = [[22, 8], [-24, 8], [-24, 8]];
B.slice(0, 3).forEach(([x, h, z], i) => {
  sum.items.push(...beacon(x, z, 10, 30), circle(X(x), Y(z), 3));
  const [dx, dy] = sumLbl[i];
  sum.texts.push(mono(X(x) + dx, Y(z) + dy, `${Math.round(h)} m`, { size: 22, ls: 1, anchor: dx > 0 ? "start" : "end" }));
});
// the closest summit pair (beacons 1 and 2): kept over 420 m apart
const [b1, b2] = [B[0], B[1]];
const gap12 = Math.hypot(b1[0] - b2[0], b1[2] - b2[2]);
sum.items.push(path_(`M${P(X(b1[0]), Y(b1[2]))}L${P(X(b2[0]), Y(b2[2]))}`));
sum.texts.push(mono((X(b1[0]) + X(b2[0])) / 2 + 16, (Y(b1[2]) + Y(b2[2])) / 2 + 6, `${Math.round(gap12)} m`, { size: 18, ls: 1 }));

const nine = { items: [], texts: [] };
B.slice(3).forEach(([x, h, z]) => nine.items.push(...beacon(x, z, 8, 22)));

// over 260 m apart: the closest pair of all is beacons 3 and 11
const [b3, b11] = [B[2], B[10]];
const g311 = Math.hypot(b3[0] - b11[0], b3[2] - b11[2]);
const gap = {
  items: [circle(X(b11[0]), Y(b11[2]), 260 * K), path_(`M${P(X(b3[0]), Y(b3[2]))}L${P(X(b11[0]), Y(b11[2]))}`)],
  texts: [mono(X(b11[0]), Y(b11[2]) + 260 * K + 26, "260 m", { size: 18, ls: 1, anchor: "middle" }), mono((X(b3[0]) + X(b11[0])) / 2 - 14, (Y(b3[2]) + Y(b11[2])) / 2 + 22, `${Math.round(g311)} m`, { size: 18, ls: 1, anchor: "end" })],
};
const [sx, , sz] = D.spawn;
const camp = {
  items: [
    path_(`M${P(X(sx) - 12, Y(sz) + 9)}L${P(X(sx), Y(sz) - 11)}L${P(X(sx) + 12, Y(sz) + 9)}Z`),
  ],
  texts: [mono(X(sx) + 20, Y(sz) + 8, "CAMP", { size: 18, ls: 3 })],
};
appendKeyed("island", {
  sum: { tone: "acc", ...sum },
  nine: { tone: "main", w: 2.4, ...nine },
  gap: { tone: "det", w: 1.6, ...gap },
  camp: { tone: "main", w: 2, ...camp },
});
