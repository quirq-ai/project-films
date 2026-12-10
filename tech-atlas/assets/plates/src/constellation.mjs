// constellation: THE CONSTELLATION LAYOUT (GraphView.tsx computePositions, lines 63 to 141).
// Left, the graph's canvas at the scale of the live 1600 x 843 stage: the 13 domains (sorted by
// id) seeded on a golden-angle spiral, angle i x 2.3999632297 - pi/2, radius sqrt((i + 1)/13),
// spread 0.31 of the width and 0.29 of the height; and all 150 nodes at their real seeded
// starting places, 18 to 90 px from their seed at a hashed angle (seededUnit, FNV-1a,
// time.ts:47). Right, the forces of each of the 150 rounds: every pair pushes (1450 / d^2),
// every visible link pulls toward 78 px ((d - 78) x 0.006), every node drifts to its seed
// (0.0035) and the centre (0.0008), damped 0.78, with cooling 1 - i/175.
// Keyed groups: seed (the seeds and the seeded nodes), angle, push, pull (in the accent).
//
//   node --experimental-strip-types assets/plates/src/constellation.mjs

import { W, H, line, circle, path_, P, centreLine, dimLine, ticks, arrow, register, mono, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { technologyNodes } from "../../../.src/experiments/src/data/technologyGraph.ts";

const con = [], main = [], det = [], acc = [], lbl = [];
const K = { seed: [], angle: [], push: [], pull: [] };
const txt = (x, y, s, { size = 13, ls = 1, anchor = "start" } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" letter-spacing="${ls}" class="mono" font-family="JetBrains Mono, monospace" fill="currentColor">${String(s).replace(/&/g, "&amp;")}</text>`;
const it = (x, y, s, { size = 22, anchor = "start" } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" class="serif-i" font-family="Newsreader, serif" font-style="italic" fill="currentColor">${String(s).replace(/&/g, "&amp;")}</text>`;

// the app's own hash (src/lib/time.ts:47 to 54)
function seededUnit(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) / 4294967295;
}

// ---------------------------------------------------------------- the seeds (the live 1600 x 843 stage, at k)
const SW = 1600, SH = 843, k = 0.85;
const CX = 486, CY = 470;
lbl.push(mono(70, 150, "13 DOMAIN SEEDS · LIVE STAGE 1600 x 843, DRAWN AT 0.85", { size: 14, ls: 2 }));
con.push(centreLine(70, CY, 950, CY));
con.push(centreLine(CX, 200, CX, 730));
con.push(ticks(70, 744, 950, 744, 32, 5, 4, -1));

const domains = [...new Set(technologyNodes.map((n) => n.domain))].sort();
// the timeline's own short names (TimelineView.tsx, COMPACT_DOMAIN_LABELS)
const NAME = { agriculture: "FOOD", biology: "BIOTECH", communication: "COMMUNICATION", computing: "COMPUTING & AI", energy: "ENERGY", environment: "CLIMATE", industry: "INDUSTRY", infrastructure: "INFRASTRUCTURE", information: "KNOWLEDGE", materials: "MATERIALS", medicine: "HEALTH", space: "SPACE", transport: "TRANSPORT" };
const seeds = new Map(domains.map((d, i) => {
  const a = i * 2.3999632297 - Math.PI / 2;
  const r = Math.sqrt((i + 1) / domains.length);
  return [d, { i, a, r, x: CX + Math.cos(a) * SW * k * 0.31 * r, y: CY + Math.sin(a) * SH * k * 0.29 * r }];
}));
const count = (d) => technologyNodes.filter((n) => n.domain === d).length;

// the seeds: a cross, a ray from the centre, the domain and its count (keyed: seed)
const LBL = { // label placement [dx, dy, anchor], away from the rays
  agriculture: [0, -18, "middle"], biology: [14, 24, "start"], communication: [30, -85, "middle"], computing: [0, -16, "middle"],
  energy: [0, 30, "middle"], environment: [-14, -12, "end"], industry: [16, 5, "start"], infrastructure: [14, 5, "start"],
  information: [0, 28, "middle"], materials: [16, 22, "start"], medicine: [0, -18, "middle"], space: [0, -18, "middle"], transport: [-16, 24, "end"],
};
for (const d of domains) {
  const s = seeds.get(d);
  K.seed.push(path_(`M${P(s.x - 8, s.y)}L${P(s.x + 8, s.y)}M${P(s.x, s.y - 8)}L${P(s.x, s.y + 8)}`));
  K.seed.push(circle(s.x, s.y, 3));
  con.push(line(CX, CY, s.x, s.y));
  const [dx, dy, an] = LBL[d];
  K.seed.push(txt(s.x + dx, s.y + dy, `${s.i + 1} ${NAME[d]} ${count(d)}`, { size: 14, ls: 1, anchor: an }));
}

// one domain's nodes at their real seeded starting places: communication, 14 nodes
{
  const d = "communication", s = seeds.get(d);
  det.push(circle(s.x, s.y, 18 * k));
  det.push(circle(s.x, s.y, 90 * k));
  for (const n of technologyNodes.filter((n) => n.domain === d)) {
    const a = seededUnit(`${n.id}-a`) * Math.PI * 2;
    const rr = (18 + seededUnit(`${n.id}-r`) * 72) * k;
    const x = s.x + Math.cos(a) * rr, y = s.y + Math.sin(a) * rr;
    main.push(circle(x, y, 2.5 + n.impact * 0.8));
  }
  lbl.push(it(70, 790, "each node starts 18 to 90 px from its seed, at an angle hashed from its id", { size: 21 }));
}

// the golden angle between the first two seeds (keyed: angle)
{
  const s0 = seeds.get(domains[0]), s1 = seeds.get(domains[1]);
  const R = 34;
  const p0 = [CX + Math.cos(s0.a) * R, CY + Math.sin(s0.a) * R], p1 = [CX + Math.cos(s1.a) * R, CY + Math.sin(s1.a) * R];
  K.angle.push(path_(`M${P(...p0)}A${R} ${R} 0 0 1 ${P(...p1)}`));
  K.angle.push(line(CX, CY, s0.x, s0.y));
  K.angle.push(line(CX, CY, s1.x, s1.y));
  K.angle.push(txt(CX + 40, CY - 18, "137.5°", { size: 15, ls: 1 }));
  K.angle.push(txt(70, 826, "seed i: angle = i × 2.3999632297 - π/2 · radius = √((i + 1) / 13)", { size: 15, ls: 0.3 }));
}

// ---------------------------------------------------------------- the forces, every round (right)
const RX = 1040, RW = 490;
const head = (y, a, b) => { lbl.push(txt(RX, y, a, { size: 15, ls: 3 })); if (b) lbl.push(txt(RX + RW, y, b, { size: 15, ls: 1, anchor: "end" })); };

// PUSH (keyed)
{
  const y = 150;
  K.push.push(txt(RX, y, "PUSH · EVERY PAIR", { size: 15, ls: 3 }));
  K.push.push(txt(RX + RW, y, "1450 / d²", { size: 17, ls: 1, anchor: "end" }));
  const ax = RX + 190, bx = RX + 300, cy = y + 50;
  K.push.push(circle(ax, cy, 13));
  K.push.push(circle(bx, cy, 13));
  K.push.push(arrow(ax - 18, cy, ax - 78, cy, 10));
  K.push.push(arrow(bx + 18, cy, bx + 78, cy, 10));
  K.push.push(it(RX, y + 102, "closer pairs push harder; d² is held at 64 or more", { size: 20 }));
}
// PULL (keyed, accent)
{
  const y = 320;
  K.pull.push(txt(RX, y, "PULL · EVERY LINK", { size: 15, ls: 3 }));
  K.pull.push(txt(RX + RW, y, "(d - 78) × 0.006", { size: 17, ls: 1, anchor: "end" }));
  const ax = RX + 120, bx = RX + 370, cy = y + 48;
  K.pull.push(circle(ax, cy, 13));
  K.pull.push(circle(bx, cy, 13));
  let d = `M${P(ax + 13, cy)}L${P(ax + 40, cy)}`;
  const n = 14, x0 = ax + 40, x1 = bx - 40;
  for (let i = 0; i < n; i++) d += `L${P(x0 + ((i + 0.5) / n) * (x1 - x0), cy + (i % 2 ? 11 : -11))}`;
  d += `L${P(x1, cy)}L${P(bx - 13, cy)}`;
  K.pull.push(path_(d));
  K.pull.push(dimLine(ax, cy + 30, bx, cy + 30));
  K.pull.push(txt((ax + bx) / 2, cy + 52, "REST LENGTH 78 PX", { size: 13, ls: 2, anchor: "middle" }));
  K.pull.push(it(RX, y + 136, "only links still visible after the filters pull", { size: 20 }));
}
// DRIFT (static)
{
  const y = 520;
  head(y, "DRIFT · EVERY NODE", "0.0035 · 0.0008");
  const sx = RX + 340, sy = y + 40;
  main.push(path_(`M${P(sx - 8, sy)}L${P(sx + 8, sy)}M${P(sx, sy - 8)}L${P(sx, sy + 8)}`));
  main.push(circle(RX + 140, sy + 8, 11));
  det.push(arrow(RX + 156, sy + 6, sx - 16, sy + 1, 10));
  lbl.push(it(RX, y + 88, "toward its domain's seed, and a little toward the centre", { size: 20 }));
}
// COOL (static): 150 rounds, cooling 1 - i/175, from 1 down to 0.149
{
  const y = 676, gx = RX + 40, gy = y + 136, gw = RW - 60, gh = 104;
  head(y, "150 ROUNDS", "cooling = 1 - i / 175");
  main.push(line(gx, gy, gx + gw, gy));
  main.push(line(gx, gy, gx, gy - gh));
  det.push(ticks(gx, gy, gx + gw, gy, 15, 4, 5, 1));
  const c = (i) => 1 - i / 175;
  det.push(path_(`M${P(gx, gy - c(0) * gh)}L${P(gx + gw, gy - c(149) * gh)}`));
  det.push(line(gx + gw, gy - c(149) * gh, gx + gw, gy));
  lbl.push(txt(gx - 10, gy - gh + 5, "1", { size: 13, anchor: "end" }));
  lbl.push(txt(gx - 10, gy + 5, "0", { size: 13, anchor: "end" }));
  lbl.push(txt(gx + gw, gy + 26, "ROUND 150", { size: 13, ls: 1, anchor: "end" }));
  lbl.push(txt(gx, gy + 26, "ROUND 1", { size: 13, ls: 1 }));
  lbl.push(txt(gx + gw - 8, gy - c(149) * gh - 12, "0.15", { size: 13, anchor: "end" }));
  lbl.push(it(gx + gw, gy - gh + 10, "forces fade; speed keeps 0.78 a round", { size: 19, anchor: "end" }));
}

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(1000, 130, 1000, 850));
for (const y of [284, 486, 640]) con.push(line(RX, y, RX + RW, y));

writePlate("constellation", "The constellation layout: domain seeds on a golden-angle spiral, then forces", { con, main, det, acc, lbl });
appendKeyed("constellation", {
  seed: { w: 1.6, items: K.seed },
  angle: { w: 2.0, items: K.angle },
  push: { w: 2.2, items: K.push },
  pull: { w: 2.6, items: K.pull },
});
