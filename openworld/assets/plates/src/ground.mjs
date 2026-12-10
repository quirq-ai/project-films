// ground: FIG. 3, a section through the island, south coast to north coast, through the camp
// and the highest point (data/section.json, from the decoded heightmap and control map). The
// profile is the real height every 2 m; heights drawn 1.39 times the horizontal scale. The trees
// drawn on it are the real instances within 12 m of the line (57 of them).
//
// Keyed groups (scene 06): sand, grass, rock, trees.
//
//   node assets/plates/src/ground.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { line, circle, path_, mono, note, leader, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const D = JSON.parse(fs.readFileSync(path.join(here, "data/section.json"), "utf8"));

const SX = 0.9, SY = 1.25, X0 = 92, Y0 = 440;
const X = (s) => X0 + s * SX;
const Y = (h) => Y0 - h * SY;

const con = [], main = [], det = [], acc = [], lbl = [];
const S = D.samples; // [s, h, kind]

// ---------------------------------------------------------------- construction: axis, sea, ground hatch
const ax = 58;
con.push(line(ax, Y(0), ax, Y(250)));
for (let h = 0; h <= 250; h += 10) con.push(line(ax - (h % 50 ? 4 : 9), Y(h), ax, Y(h)));
for (const h of [0, 100, 200]) lbl.push(mono(ax - 14, Y(h) + 6, `${h}`, { size: 16, ls: 1, anchor: "end" }));
lbl.push(mono(ax - 14, Y(250) + 6, "m", { size: 16, ls: 1, anchor: "end" }));
// sea level across the whole section, faint; water lines over the sea at both ends
con.push(path_(`M${P(X(0) - 30, Y(0))}H${X(D.length) + 30}`));
for (const [a, b] of [[-30, 22], [1626, D.length + 30]]) for (const d of [8, 16, 24]) con.push(line(X(a) + d, Y(0) + d, X(b) - d, Y(0) + d));
// ground hatch: verticals from the profile down to the datum
const hAt = (s) => {
  const i = Math.max(0, Math.min(S.length - 2, Math.floor(s / 2)));
  const t = (s - S[i][0]) / 2;
  return S[i][1] * (1 - t) + S[i + 1][1] * t;
};
for (let s = 4; s < D.length - 4; s += 13) {
  const h = hAt(s);
  if (h > 1) con.push(line(X(s), Y(h) + 3, X(s), Y(-8)));
}
// horizontal scale under the section
const sb = { x: X(1150), y: Y(-46) };
con.push(line(sb.x, sb.y, sb.x + 250 * SX, sb.y));
for (const m of [0, 50, 100, 150, 200, 250]) con.push(line(sb.x + m * SX, sb.y - (m % 250 ? 4 : 8), sb.x + m * SX, sb.y + 4));
lbl.push(mono(sb.x, sb.y + 24, "0", { size: 15, ls: 1, anchor: "middle" }));
lbl.push(mono(sb.x + 250 * SX, sb.y + 24, "250 m", { size: 15, ls: 1, anchor: "middle" }));
lbl.push(mono(sb.x + 250 * SX + 40, sb.y + 6, `HEIGHTS × ${(SY / SX).toFixed(2)}`, { size: 15, ls: 2 }));

// ---------------------------------------------------------------- the profile
for (let i = 0; i < S.length - 1; i += 24) {
  const part = S.slice(i, i + 25);
  main.push(path_("M" + part.map(([s, h]) => P(X(s), Y(Math.max(h, -26)))).join("L")));
}
// ends: south and north
lbl.push(mono(X(0) - 6, Y(0) - 18, "S", { size: 18, ls: 0, anchor: "middle" }));
lbl.push(mono(X(D.length) + 6, Y(0) - 18, "N", { size: 18, ls: 0, anchor: "middle" }));
// the camp and the highest point
const camp = D.camp_at, peak = D.peak_at;
det.push(path_(`M${P(X(camp) - 11, Y(hAt(camp)) - 10)}L${P(X(camp), Y(hAt(camp)) - 30)}L${P(X(camp) + 11, Y(hAt(camp)) - 10)}Z`));
lbl.push(mono(X(camp) + 20, Y(hAt(camp)) - 12, "CAMP", { size: 18, ls: 3 }));
det.push(line(X(peak), Y(247.8) - 10, X(peak), Y(247.8) - 34));
lbl.push(mono(X(peak), Y(247.8) - 44, "248 m", { size: 18, ls: 1, anchor: "middle" }));

writePlate("ground", "A section through the island: the real profile, its ground and its trees", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
// sand: the two shore runs the control map marks as sand, thickened
const runs = [];
let cur = null;
for (const [s, h, k] of S) {
  if (k === "sand" || k === "shore-grass") {
    if (!cur) runs.push((cur = [s, s]));
    else cur[1] = s;
  } else cur = null;
}
const sand = { items: [], texts: [] };
for (const [a, b] of runs) {
  const pts = S.filter(([s]) => s >= a - 2 && s <= b + 2);
  sand.items.push(`<path d="M${pts.map(([s, h]) => P(X(s), Y(h) - 7)).join("L")}" stroke-width="6"/>`);
}
{
  const [d, lx, ly] = leader(X(runs[0][0] + 4), Y(2) - 12, X(150), Y(110), 36);
  sand.items.push(d);
  sand.texts.push(note(lx, ly, "sand at the waterline", { size: 28 }));
  sand.texts.push(mono(lx, ly + 30, "2.4 m ± 1.2, THEN GRASS", { size: 15, ls: 2 }));
}
// grass: the flats around the camp
const grass = { items: [], texts: [] };
{
  const s0 = 330;
  const [d, lx, ly] = leader(X(s0), Y(hAt(s0)) - 4, X(400), Y(150), 36);
  grass.items.push(d);
  grass.texts.push(note(lx, ly, "grass on the flats", { size: 28 }));
}
// rock: the steepest stretch of the section
let steep = 0, best = 0;
for (let i = 0; i < S.length - 5; i++) {
  const g = Math.abs(S[i + 5][1] - S[i][1]) / 10;
  if (g > best) (best = g), (steep = S[i][0] + 5);
}
const rock = { items: [], texts: [] };
{
  const [d, lx, ly] = leader(X(steep) + 3, Y(hAt(steep)), X(steep) + 130, Y(hAt(steep)) - 40, 36);
  rock.items.push(d);
  rock.texts.push(note(lx, ly, "bare rock on the cliffs", { size: 28 }));
  rock.texts.push(mono(lx, ly + 30, `UP TO ${Math.round((Math.atan(best) * 180) / Math.PI)}° HERE`, { size: 15, ls: 2 }));
}
// trees: the real ones beside the line, pines as spires, oaks as crowns on a stem
const trees = { items: [], texts: [] };
for (const [s, h, kind, sc] of D.trees) {
  const x = X(s), y = Y(h), k = 0.8 + 0.4 * Math.min(1.5, sc);
  if (kind === "pine") trees.items.push(path_(`M${P(x - 5 * k, y)}L${P(x, y - 20 * k)}L${P(x + 5 * k, y)}`));
  else trees.items.push(path_(`M${P(x, y)}V${y - 9 * k}`) + circle(x, y - 14 * k, 6 * k));
}
// pines above 70 m: a dashed datum across the section
for (let s = 0; s < D.length; s += 26) trees.items.push(line(X(s), Y(70), X(Math.min(s + 14, D.length)), Y(70)));
trees.texts.push(mono(X(700), Y(70) - 12, "PINES ABOVE 70 m", { size: 15, ls: 2, anchor: "middle" }));
appendKeyed("ground", {
  sand: { tone: "acc", w: 1.6, ...sand },
  grass: { tone: "det", w: 1.6, ...grass },
  rock: { tone: "det", w: 1.6, ...rock },
  trees: { tone: "main", w: 1.6, ...trees },
});
console.log("steepest", steep, "m along,", ((Math.atan(best) * 180) / Math.PI).toFixed(1), "deg; sand runs", runs);
