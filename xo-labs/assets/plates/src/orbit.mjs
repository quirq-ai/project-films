// orbit: ONE TILTED RING. How the orbit turns and how a drag moves it (js/scene.js, served
// unchanged at the live URL). The ring and the five globes are drawn where the site's own
// camera puts them on a 1600x1000 page (src/scenes/_orbit.mjs replays it; checked against a
// capture to 2 px), at a yaw of 1.2 rad. ORBIT_RADIUS 2.25 (:8); the orbit sits in a group
// tilted 0.32 rad with a roll of -0.14 (:241); it turns 0.0016 rad a frame at 60 frames a
// second (:291, :427), one turn in about 65 s. A drag sets yawVel = dx x 0.0042 and
// pitchVel = dy x 0.0018, pitch held between -0.25 and 0.3 (:364, :365, :428); let go, both
// keep 0.04 of themselves each second (:423, :424).
//
//   node assets/plates/src/orbit.mjs

import { P, line, circle, path_, centreLine, arrow, curveArrow, dimLine, ticks, mono, note, register, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { camera, SECTIONS } from "../../../src/scenes/_orbit.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const tilt = { tone: "main", items: [], texts: [] };
const drag = { tone: "main", items: [], texts: [] };
const graph = { tone: "det", items: [], texts: [] };
const four = { tone: "acc", items: [], texts: [] };

for (const [x, y] of [[40, 40], [1560, 40], [40, 960], [1560, 960]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the orbit, as the site's camera sees it
const cam = camera(1600, 1000);
const YAW = 1.2, K = 0.85;
const map = (x, y) => [90 + (x - 442) * K, 205 + (y - 244) * K];
const ringPts = cam.ring(160).map((p) => map(p.x, p.y));
main.push(path_(ringPts.map((p, i) => `${i ? "L" : "M"}${P(p[0], p[1])}`).join("")));
const [ox, oy] = map(cam.cx, cam.cy);
con.push(path_(`M${P(ox - 12, oy)}L${P(ox + 12, oy)}M${P(ox, oy - 12)}L${P(ox, oy + 12)}`));
// the radius, to the back of the ring between Videos and Work (the gap at this yaw)
const back = ringPts.filter((p) => p[1] < oy).reduce((m, p) => (Math.abs(p[0] - (ox + 52)) < Math.abs(m[0] - (ox + 52)) ? p : m), ringPts[0]);
{
  const L = Math.hypot(back[0] - ox, back[1] - oy), ux = (back[0] - ox) / L, uy = (back[1] - oy) / L;
  con.push(dimLine(ox + ux * 16, oy + uy * 16, back[0] - ux * 5, back[1] - uy * 5));
}
lbl.push(mono(ox - 6, oy - 34, "ORBIT_RADIUS 2.25", { anchor: "end", size: 17, ls: 2 }));

// the five globes, shaded away from the light (-0.55, 0.65)
const L = Math.hypot(0.55, 0.65), ux = 0.55 / L, uy = 0.65 / L; // away from the light, screen y down
const shade = (cx, cy, r) => {
  let d = "";
  for (let o = r * 0.32; o < r * 0.96; o += 7.5) {
    const half = Math.sqrt(r * r - o * o), mx = cx + ux * o, my = cy + uy * o;
    d += `M${P(mx + uy * half, my - ux * half)}L${P(mx - uy * half, my + ux * half)}`;
  }
  return path_(d);
};
const globes = SECTIONS.map((s, i) => {
  const g = cam.globe(i, YAW);
  const [x, y] = map(g.x, g.y);
  return { ...s, x, y, r: g.r * K };
});
for (const g of globes) {
  main.push(circle(g.x, g.y, g.r));
  det.push(shade(g.x, g.y, g.r));
  // above the globe, or under it where the ring runs through that spot
  const under = g.id === "notes" || g.id === "products";
  lbl.push(mono(g.x, under ? g.y + g.r + 32 : g.y - g.r - 16, g.label.toUpperCase(), { anchor: "middle", size: 17, ls: 3 }));
}

// the turn: along the near side of the ring, left to right
{
  const near = ringPts.filter((p) => p[1] > oy + 60).sort((a, b) => a[0] - b[0]);
  const a = near[Math.floor(near.length * 0.18)], b = near[Math.floor(near.length * 0.5)], c = near[Math.floor(near.length * 0.74)];
  det.push(curveArrow(a[0], a[1] + 44, b[0], b[1] + 84, c[0], c[1] + 44, 13));
  lbl.push(note(b[0], b[1] + 112, "autoSpin 0.0016 rad a frame: a turn in about 65 s", { anchor: "middle", size: 24 }));
}

// ---------------------------------------------------------------- the tilt, side on
{
  const X = 100, Y = 822, len = 260, a = 0.32;
  tilt.items.push(centreLine(X, Y, X + len + 40, Y));
  tilt.items.push(line(X, Y, X + len * Math.cos(a), Y - len * Math.sin(a)));
  const r = 130;
  tilt.items.push(path_(`M${P(X + r, Y)}A${r} ${r} 0 0 0 ${P(X + r * Math.cos(a), Y - r * Math.sin(a))}`));
  tilt.texts.push(mono(X + r + 16, Y - 18, "0.32 RAD", { size: 17, ls: 2 }));
  tilt.texts.push(note(X + len + 70, Y + 8, "the ring's tilt, with a roll of -0.14", { size: 24 }));
}

// ---------------------------------------------------------------- a drag
const RX = 1075;
drag.texts.push(mono(RX, 172, "A DRAG", { size: 19, ls: 4 }));
{
  // a pointer
  const px = RX + 8, py = 214;
  drag.items.push(path_(`M${P(px, py)}L${P(px, py + 44)}L${P(px + 11, py + 34)}L${P(px + 19, py + 52)}L${P(px + 27, py + 48)}L${P(px + 19, py + 31)}L${P(px + 33, py + 31)}Z`));
  drag.items.push(arrow(px + 52, py + 22, px + 250, py + 22, 12));
  drag.texts.push(mono(px + 262, py + 29, "dx", { size: 20, ls: 1 }));
  drag.items.push(arrow(px + 14, py + 76, px + 14, py + 196, 12));
  drag.texts.push(mono(px + 30, py + 196, "dy", { size: 20, ls: 1 }));
  drag.texts.push(mono(px + 72, py + 104, "yawVel = dx × 0.0042", { size: 21, ls: 1 }));
  drag.texts.push(mono(px + 72, py + 148, "pitchVel = dy × 0.0018", { size: 21, ls: 1 }));
  drag.texts.push(note(px + 72, py + 190, "pitch held from -0.25 to 0.3", { size: 25 }));
}

// ---------------------------------------------------------------- let go
const GX = 1105, GY = 800, GW = 400, GH = 220;
graph.texts.push(mono(RX, 540, "LET GO", { size: 19, ls: 4 }));
graph.items.push(line(GX, GY, GX + GW, GY));
graph.items.push(line(GX, GY, GX, GY - GH - 20));
graph.items.push(ticks(GX, GY, GX + GW, GY, 10, 6, 5, -1));
graph.texts.push(mono(GX, GY + 34, "0 S", { anchor: "middle", size: 16, ls: 2 }));
graph.texts.push(mono(GX + GW, GY + 34, "1 S", { anchor: "middle", size: 16, ls: 2 }));
graph.texts.push(mono(GX - 12, GY - GH + 6, "SPIN", { anchor: "end", size: 16, ls: 2 }));
graph.texts.push(note(GX + 120, GY - GH + 40, "× 0.04 each second", { size: 25 }));
// the accent: what is left of the spin, 0.04 to the power of t
{
  let d = "";
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    d += `${i ? "L" : "M"}${P(GX + GW * t, GY - GH * Math.pow(0.04, t))}`;
  }
  acc.push(path_(d));
  acc.push(circle(GX + GW, GY - GH * 0.04, 6));
  four.texts.push(mono(GX + GW + 14, GY - GH * 0.04 - 14, "4%", { size: 20, ls: 1 }));
}

writePlate("orbit", "One tilted ring: five globes turning slowly, a drag adding spin that fades within a second", { con, main, det, acc, lbl });
appendKeyed("orbit", { tilt, drag, graph, four });
console.log("  globes", globes.map((g) => `${g.label} ${g.x.toFixed(0)},${g.y.toFixed(0)} r${g.r.toFixed(0)}`).join("  "));
