// Plate "works": one workshop at work. Its window shows the gears, which turn while it builds
// (keyed groups ga and gb); the page and the finished part are the scene's.
import { P, rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { BELT, WORKS } from "./works-geo.mjs";

const L = (d, w, cls = "") => `<path${cls ? ` class="${cls}"` : ""} stroke-width="${w}" d="${d}"/>`;
const box = (x, y, w, h) => `M${P(x, y)}h${w}v${h}h${-w}Z`;
const { x, w, top, ridge, chimney: [cx, cy], gears } = WORKS, { y: by, floor } = BELT, x1 = x + w;
const main = [], det = [];

// ---------------------------------------------------------------- the belt
main.push(L(`M${P(BELT.x0 + 9, by)}H${BELT.x1 - 9}a9,9 0 0 1 0,18H${BELT.x0 + 9}a9,9 0 0 1 0,-18Z`, 2.2, "wood"));
let rolls = "", cloth = "";
for (let q = BELT.x0 + 26; q < BELT.x1 - 12; q += 38) if (q < x - 6 || q > x1 + 6) rolls += `M${P(q - 5.5, by + 9)}a5.5,5.5 0 1 0 11,0a5.5,5.5 0 1 0 -11,0`;
for (let q = BELT.x0 + 10; q < BELT.x1 - 20; q += 23) if (q < x - 16 || q > x1 + 2) cloth += `M${P(q, by + 2.5)}h${(5 + rand(Math.round(q), 1) * 9).toFixed(1)}`;
det.push(L(rolls, 1.1), L(cloth, 0.8));
for (const q of [1052, 1262, 1662, 1768]) main.push(L(`M${P(q - 5, by + 18)}L${P(q - 9, floor)}h18L${P(q + 5, by + 18)}`, 1.8, "wood"));
det.push(L(`M${P(1058, by + 64)}L${P(1256, by + 30)}M${P(1058, by + 30)}L${P(1256, by + 64)}M${P(1668, by + 64)}L${P(1762, by + 30)}M${P(1668, by + 30)}L${P(1762, by + 64)}`, 1.4));
main.push(L(`M${BELT.x0},${floor}H${BELT.x1}`, 2.4));
let foot = "";
for (let i = 0; i < 46; i++) foot += `M${P(BELT.x0 + 6 + i * 17.1 + rand(i, 2) * 6, floor + 5 + rand(i, 3) * 5)}h${(6 + rand(i, 4) * 11).toFixed(1)}`;
det.push(L(foot, 1));

// ---------------------------------------------------------------- the workshop
main.push(L(box(cx - 16, cy + 8, 32, 60), 2, "stone"), L(box(cx - 21, cy, 42, 9), 2, "stone"));
let brick = "";
for (let r = 0; r < 5; r++) { const y = cy + 9 + r * 10; brick += `M${P(cx - 16, y)}h32`; for (let i = 0; i < 2; i++) brick += `M${P(cx - 8 + i * 14 + (r % 2) * 6, y)}v10`; }
det.push(L(brick, 0.9));
main.push(L(box(x, top, w, floor - top), 2.6, "wall"));
const roof = [[x + 8, ridge], [x1 - 8, ridge], [x1 + 25, top], [x - 25, top]];
main.push(L(`M${roof.map((p) => P(...p)).join("L")}Z`, 2.6, "roof"), L(box(x - 27, top, w + 54, 9), 2, "wall"));
const rows = 6, rh = (top - ridge) / rows;
for (let r = 1; r <= rows; r++) {
  const q = r / rows, y = ridge + r * rh, a = roof[0][0] + (roof[3][0] - roof[0][0]) * q, b = roof[1][0] + (roof[2][0] - roof[1][0]) * q, n = 13, s = (b - a) / n;
  let d = `M${P(a, y)}`, ribs = "";
  for (let i = 0; i < n; i++) {
    d += `q${P(s / 2, 9)} ${P(s, 0)}`;
    if (rand(i, r) > 0.4) ribs += `M${P(a + s * (i + 0.5), y - rh + 8)}v${(4 + rand(i, r + 3) * 6).toFixed(1)}`;
    if (i > n - 4) for (let j = 0; j < 4; j++) ribs += `M${P(a + s * i + 3 + j * 5, y - 2)}l2.4,${(-7 - rand(i + j, r) * 5).toFixed(1)}`;
  }
  if (r < rows) det.push(L(d, 1));
  det.push(L(ribs, 0.8));
}
let under = "";
for (let q = x + 3; q < x1; q += 5.5) under += `M${P(q, top + 10)}v${(5 + rand(Math.round(q), 5) * 7).toFixed(1)}`;
det.push(L(under, 0.9));
// the corners, and the mouths where the belt goes in and out
for (const s of [x, x1 - 14]) main.push(L(box(s, top + 9, 14, floor - top - 9), 1.6, "stone"));
main.push(L(`M${P(x, by - 150)}l-30,16v16h30Z`, 1.8, "roof"), L(`M${P(x1, by - 122)}l30,16v14h-30Z`, 1.8, "roof"));
// stones below
let st = "";
for (let r = 0; r < 3; r++) for (let q = x + 18 + (r % 2) * 12, i = 0; q < x1 - 22; i++) { const ww = Math.min(28 + rand(i, 8 + r) * 20, x1 - 18 - q); if (ww > 8) st += `M${P(q + 3, by + 26 + r * 25)}h${(ww - 7).toFixed(1)}q3,0 3,3v15q0,3 -3,3h${(7 - ww).toFixed(1)}q-3,0 -3,-3v-15q0,-3 3,-3`; q += ww + 2; }
det.push(L(st, 1.1));
main.push(L(`M${x + 14},${by + 18}H${x1 - 14}`, 1.8));
// the window
main.push(L(box(1381, 601, 166, 124), 2.2, "stone"), L(box(1390, 610, 148, 106), 1.8, "glass"), L(box(1373, 725, 182, 9), 1.8, "wall"));
let room = "";
for (let i = 0; i < 24; i++) room += `M${P(1393 + i * 6.2, 612)}v${(3 + rand(i, 60) * 7).toFixed(1)}`;
det.push(L(room, 0.8));
let specks = "";
for (let i = 0; i < 34; i++) { const a = x + 20 + rand(i, 11) * (w - 48), b = top + 26 + rand(i, 12) * (by - top - 40); if (a > 1362 && a < 1552) continue; specks += `M${P(a, b)}q3,-2 ${P(6 + rand(i, 14) * 4, 0.5)}`; }
det.push(L(specks, 0.9));

writePlate("works", "One workshop at work: a page of code goes in, a finished part comes out", { main, det });
const gear = ([gx, gy, r, n]) => {
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 2 * Math.PI, t = (2 * Math.PI) / n, pt = (q, rr) => P(gx + rr * Math.cos(a + q * t), gy + rr * Math.sin(a + q * t));
    d += `${i ? "L" : "M"}${pt(0, r)}L${pt(0.09, r + 8)}L${pt(0.38, r + 8)}L${pt(0.47, r)}A${r},${r} 0 0 1 ${pt(1, r)}`;
  }
  let spokes = "";
  for (let i = 0; i < 4; i++) { const a = (i / 4) * 2 * Math.PI + 0.4; spokes += `M${P(gx + r * 0.3 * Math.cos(a), gy + r * 0.3 * Math.sin(a))}L${P(gx + r * 0.72 * Math.cos(a), gy + r * 0.72 * Math.sin(a))}`; }
  return [L(d + "Z", 1.9, "gear"), `<circle stroke-width="1.2" cx="${gx}" cy="${gy}" r="${r * 0.74}"/>`, L(spokes, 2.2), `<circle class="hub" stroke-width="1.6" cx="${gx}" cy="${gy}" r="${r * 0.26}"/>`];
};
appendKeyed("works", { board: { w: 2, items: [L(box(1394, 490, 140, 52), 2, "board"), L(box(1399, 495, 130, 42), 0.9)] }, light: { w: 1, items: [`<rect class="lw" x="1390" y="610" width="148" height="106"/>`] }, ga: { w: 1.6, items: gear(gears[0]) }, gb: { w: 1.6, items: gear(gears[1]) } });
