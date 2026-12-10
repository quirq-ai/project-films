// disk: A DISK IN BALANCE. How a galaxy starts (src/engine/sim.ts makeGalaxy): a core of mass
// m, stars at r = 3 + u^0.62 R on two or three arms (22% at a random angle), each moving at
// the circular speed of the softened pull, v = sqrt(a r) times 0.94 to 1.06. The accent is
// the circle one star is set moving on.
//
//   node assets/plates/src/disk.mjs

import { line, circle, polyline, centreLine, arrow, mono, note, writePlate, hatchCircle, leader, rand } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
// keyed parts, each revealed on its own word: the arms label, the speed graph, the v label
const arms = { tone: "det", items: [], texts: [] }, graph = { tone: "main", items: [], texts: [] }, vk = { tone: "acc", items: [], texts: [] }, bands = { tone: "det", items: [], texts: [] };
const CX = 740, CY = 470, R = 330, TW = 4.2 / R;

// construction: centre lines and guide rings
con.push(centreLine(370, CY, 1110, CY));
con.push(centreLine(CX, 110, CX, 830));
for (const r of [110, 220, R]) con.push(circle(CX, CY, r));

// the core
main.push(circle(CX, CY, 20));
det.push(hatchCircle(CX, CY, 19, 6, -40));

// two arms (the code picks three 40% of the time)
for (let k = 0; k < 2; k++) {
  const pts = [];
  for (let r = 26; r <= R; r += 6) {
    const a = k * Math.PI + r * TW;
    pts.push([CX + Math.cos(a) * r, CY + Math.sin(a) * r]);
  }
  main.push(polyline(pts));
}
// stars: on the arms with scatter, 22% anywhere
for (let i = 0; i < 170; i++) {
  const r = 26 + Math.pow(rand(i, 3), 0.62) * (R - 26);
  const off = rand(i, 5) < 0.22;
  const a = off ? rand(i, 7) * Math.PI * 2 : (i % 2) * Math.PI + r * TW + (rand(i, 11) + rand(i, 13) - 1) * 0.42;
  const px = CX + Math.cos(a) * r, py = CY + Math.sin(a) * r;
  if (Math.hypot(px - 717, py - 200) < 26) continue; // keep the v label clear
  det.push(circle(px, py, rand(i, 17) < 0.1 ? 3.6 : 2.2));
}

// one star, its pull and its speed; the accent is its circle
const r0 = 220, a0 = -2.25;
const sx = CX + Math.cos(a0) * r0, sy = CY + Math.sin(a0) * r0;
acc.push(circle(CX, CY, r0));
acc.push(circle(sx, sy, 7));
const tx = -Math.sin(a0), ty = Math.cos(a0); // direction of travel, as the code sets it for dir = 1
acc.push(arrow(sx, sy, sx + tx * 120, sy + ty * 120, 13));
det.push(arrow(sx, sy, sx + (CX - sx) * 0.34, sy + (CY - sy) * 0.34, 11));

// labels
{
  const [d, lx, ly] = leader(CX + 10, CY + 18, CX + 90, 870, 40);
  det.push(d);
  lbl.push(mono(lx, ly, "CORE · MASS m", { size: 24, ls: 3 }));
}
{
  const a = 300 * TW;
  const [d, lx, ly] = leader(CX + Math.cos(a) * 300, CY + Math.sin(a) * 300, 430, 214, 40);
  arms.items.push(d);
  arms.texts.push(mono(lx, ly, "TWO OR THREE ARMS", { anchor: "end", size: 24, ls: 3 }));
}
vk.texts.push(mono(sx + tx * 120 + 12, sy + ty * 120 - 10, "v", { size: 30, ls: 0 }));
lbl.push(mono(sx + (CX - sx) * 0.2 - 30, sy + (CY - sy) * 0.2 + 16, "a", { size: 30, ls: 0 }));

// the speed curve: circular speed for the softened pull, v(r) = sqrt(G m r² / (r² + 300)^1.5)
const GX = 1150, GY = 640, GW = 380, GH = 330;
graph.items.push(line(GX, GY, GX + GW, GY));
graph.items.push(line(GX, GY, GX, GY - GH));
const v = (r) => Math.sqrt((0.25 * 2200 * r * r) / Math.pow(r * r + 300, 1.5));
let vmax = 0;
for (let r = 0; r <= 300; r += 1) vmax = Math.max(vmax, v(r));
const pt = (r, f = 1) => [GX + (r / 300) * GW, GY - (v(r) * f / vmax) * GH * 0.86];
const curve = (f) => { const p = []; for (let r = 0; r <= 300; r += 4) p.push(pt(r, f)); return p; };
graph.items.push(polyline(curve(1)));
bands.items.push(polyline(curve(0.94)));
bands.items.push(polyline(curve(1.06)));
for (let i = 1; i <= 6; i++) graph.items.push(line(GX + (i * GW) / 6, GY, GX + (i * GW) / 6, GY + 9));
const [gx, gy] = pt(r0 * (300 / R));
acc.push(circle(gx, gy, 8));
graph.texts.push(mono(GX, GY - GH - 26, "CIRCULAR SPEED", { size: 22, ls: 3 }));
graph.texts.push(mono(GX + GW, GY + 40, "r", { anchor: "end", size: 22, ls: 2 }));
graph.texts.push(mono(GX - 14, GY - GH + 20, "v", { anchor: "end", size: 22, ls: 2 }));
graph.texts.push(note(GX - 10, GY + 92, "pull a = G m r / (r² + 300)^1.5", { size: 27 }));
graph.texts.push(note(GX - 10, GY + 136, "speed v = √(a r) × 0.94 to 1.06", { size: 27 }));

writePlate("disk", "A disk in balance: every star starts at the circular speed of its core's softened pull", { con, main, det, acc, lbl });
appendKeyed("disk", { arms, graph, bands, v: vk });
