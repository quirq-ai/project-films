// pace: THE PACE OF ONE STEP. What a step costs in src/fire.js:119-129: its distance over a
// speed, and the speed is the fuel's base rate (src/field.js:11-12) times three factors:
// moisture (src/fire.js:70-72), wind (src/fire.js:88-90, 120-121) and slope (src/fire.js:122-123).
// Each factor is a keyed group the scene reveals on its word.
//
//   node assets/plates/src/pace.mjs

import { line, circle, rect, path_, register, mono, note, display, writePlate, P, arrowHead, hatch, W, H } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
for (const [x, y] of [[40, 40], [W - 40, 40], [W - 40, H - 40], [40, H - 40]]) con.push(register(x, y, 14));

// four panels
const PN = [70, 445, 820, 1195].map((x) => ({ x, y: 330, w: 335, h: 400 }));
for (const p of PN) con.push(rect(p.x, p.y, p.w, p.h, 6));
const heads = ["FUEL", "DAMP", "WIND", "SLOPE"];
PN.forEach((p, i) => lbl.push(mono(p.x + 22, p.y + 40, heads[i], { size: 21, ls: 5 })));
writePlate("pace", "The pace of one step: distance over a speed set by fuel, moisture, wind and slope", { con, main, det, acc, lbl });

const groups = {};
const T = (x, y, s, o) => mono(x, y, s, o);
const poly = (pts) => path_(pts.map(([x, y], i) => `${i ? "L" : "M"}${P(x, y)}`).join(""));

// the formula (src/fire.js:125-129), then what the speed is made of
groups.f1 = { w: 1.6, items: [display(800, 190, "next arrival = this arrival + distance ÷ speed", { anchor: "middle", size: 62 })] };
groups.f2 = { w: 1.6, items: [T(800, 262, "SPEED = FUEL RATE × DAMP × WIND × SLOPE", { anchor: "middle", size: 22, ls: 3 })] };

// FUEL: base rates, m/min in still air at 3% moisture
{
  const p = PN[0], x0 = p.x + 158, max = 132;
  const rows = [["GRASS", 9.0], ["BRUSH", 5.0], ["SLASH", 3.4], ["TIMBER", 2.4], ["STRUCTURES", 1.2]];
  const items = [];
  rows.forEach(([n, v], i) => {
    const y = p.y + 92 + i * 52, w = (v / 9) * max;
    items.push(T(p.x + 22, y + 7, n, { size: 17, ls: 2 }));
    items.push(rect(x0, y - 12, w, 24, 2));
    items.push(hatch(x0, y - 12, w, 24, 7, -45));
    items.push(T(x0 + w + 10, y + 7, v.toFixed(1), { size: 17, ls: 0 }));
  });
  items.push(T(p.x + 22, p.y + 356, "M/MIN · STILL AIR, 3% DAMP", { size: 15, ls: 1 }));
  items.push(note(p.x + 22, p.y + 384, "non-burnable: 0", { size: 22 }));
  groups.fuel = { w: 1.4, items };
}

// DAMP: the moisture factor e^(-0.09 (m - 3)), m from 3 to 35%
{
  const p = PN[1], ax = p.x + 46, ay = p.y + 320, aw = 260, ah = 220;
  const X = (m) => ax + ((m - 3) / 32) * aw, Y = (f) => ay - f * ah;
  const items = [path_(`M${P(ax, ay - ah - 8)}L${P(ax, ay)}L${P(ax + aw + 8, ay)}`)];
  const pts = [];
  for (let m = 3; m <= 35; m += 1) pts.push([X(m), Y(Math.max(0.04, Math.exp(-0.09 * (m - 3))))]);
  items.push(poly(pts));
  const m8 = [X(8), Y(Math.exp(-0.45))];
  items.push(circle(m8[0], m8[1], 6));
  items.push(path_(`M${P(m8[0], m8[1] + 8)}L${P(m8[0], ay)}`));
  items.push(path_(`M${P(m8[0] + 8, m8[1] - 4)}L${P(m8[0] + 46, m8[1] - 40)}L${P(m8[0] + 70, m8[1] - 40)}`));
  items.push(T(m8[0] + 76, m8[1] - 34, "8%: ×0.64", { size: 19, ls: 1 }));
  items.push(T(ax - 8, Y(1) + 6, "×1", { anchor: "end", size: 15, ls: 0 }));
  items.push(T(ax, ay + 26, "3%", { anchor: "middle", size: 15, ls: 0 }));
  items.push(T(ax + aw, ay + 26, "35%", { anchor: "middle", size: 15, ls: 0 }));
  items.push(T(ax + aw / 2, ay + 52, "FUEL MOISTURE", { anchor: "middle", size: 15, ls: 2 }));
  groups.damp = { w: 1.6, items };
}

// WIND: e^(1.32 cos a) around the step's heading; the wind blows from the SW, so the long lobe
// points NE. A dashed ×1 ring for reference.
{
  const p = PN[2], cx = p.x + 150, cy = p.y + 275, k = 34;
  const items = [];
  const down = -Math.PI / 4; // NE on screen
  const pts = [];
  for (let d = 0; d <= 360; d += 6) {
    const a = (d * Math.PI) / 180;
    const r = k * Math.exp(1.32 * Math.cos(a));
    pts.push([cx + r * Math.cos(a + down), cy + r * Math.sin(a + down)]);
  }
  items.push(poly(pts));
  let ring = "";
  for (let d = 0; d < 360; d += 12) {
    const a = (d * Math.PI) / 180, b = ((d + 6) * Math.PI) / 180;
    ring += `M${P(cx + k * Math.cos(a), cy + k * Math.sin(a))}L${P(cx + k * Math.cos(b), cy + k * Math.sin(b))}`;
  }
  items.push(path_(ring));
  items.push(circle(cx, cy, 3));
  const tip = [cx + k * 3.74 * Math.cos(down), cy + k * 3.74 * Math.sin(down)];
  items.push(T(tip[0] + 6, tip[1] - 6, "×3.74", { size: 19, ls: 0 }));
  items.push(T(cx - 30, cy - 30, "×1", { anchor: "end", size: 17, ls: 0 }));
  items.push(path_(`M${P(cx - 9, cy + 9)}L${P(cx - 46, cy + 46)}`));
  items.push(T(cx - 52, cy + 56, "×0.27", { anchor: "end", size: 17, ls: 0 }));
  // the wind itself, from the SW
  const a0 = [p.x + 236, p.y + 366], a1 = [p.x + 282, p.y + 320];
  items.push(path_(`M${P(a0[0], a0[1])}L${P(a1[0], a1[1])}` + arrowHead(a1[0], a1[1], -Math.PI / 4, 10)));
  items.push(T(p.x + 22, p.y + 356, "FROM SW, 24 KM/H", { size: 15, ls: 1 }));
  items.push(note(p.x + 22, p.y + 384, "downwind, across, upwind", { size: 22 }));
  groups.wind = { w: 1.6, items };
}

// SLOPE: e^(2 s), s = rise over run, clamped to ±0.6
{
  const p = PN[3], ax = p.x + 30, ay = p.y + 320, aw = 280, ah = 220;
  const X = (s) => ax + ((s + 0.8) / 1.6) * aw, Y = (f) => ay - (f / 3.6) * ah;
  const items = [path_(`M${P(ax, ay - ah - 8)}L${P(ax, ay)}L${P(ax + aw + 8, ay)}`)];
  const pts = [];
  for (let s = -0.8; s <= 0.8001; s += 0.04) pts.push([X(s), Y(Math.exp(2 * Math.max(-0.6, Math.min(0.6, s))))]);
  items.push(poly(pts));
  items.push(path_(`M${P(X(0), ay)}L${P(X(0), ay - ah + 30)}`));
  items.push(circle(X(0.6), Y(Math.exp(1.2)), 5));
  items.push(circle(X(-0.6), Y(Math.exp(-1.2)), 5));
  items.push(T(X(0.6) - 10, Y(Math.exp(1.2)) - 8, "×3.32", { anchor: "end", size: 19, ls: 0 }));
  items.push(T(X(-0.6) - 22, Y(Math.exp(-1.2)) - 20, "×0.30", { size: 19, ls: 0 }));
  items.push(T(X(0) - 8, Y(1) - 12, "×1", { anchor: "end", size: 17, ls: 0 }));
  items.push(T(X(-0.6), ay + 26, "DOWN", { anchor: "middle", size: 15, ls: 1 }));
  items.push(T(X(0), ay + 26, "FLAT", { anchor: "middle", size: 15, ls: 1 }));
  items.push(T(X(0.6), ay + 26, "UP", { anchor: "middle", size: 15, ls: 1 }));
  items.push(T(ax + aw / 2, ay + 52, "RISE OVER RUN, ±60%", { anchor: "middle", size: 15, ls: 2 }));
  groups.slope = { w: 1.6, items };
}

appendKeyed("pace", groups);
