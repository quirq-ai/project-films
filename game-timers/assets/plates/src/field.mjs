// Plate "field": a small field of wheat behind a fence, twice: ripe, and gone to seed. Keyed groups:
// soil, ripe (all the plants, standing), dry (the same plants, broken and bare), fence.
// Around (0, 0) at the middle of its front edge, about 470 wide and 250 high.
import { P, r1, rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { L, grass } from "./stone.mjs";

const rowsN = 5, soil = [], ripe = [], dry = [];
const row = (r) => ({ y: -118 + r * 27 + r * r * 1.4, w: 178 + r * 15, k: 0.72 + r * 0.075 });
soil.push(L(`M${P(-196, -122)}H196L244,12H-244Z`, 2, "soil"));
let clod = "";
for (let i = 0; i < 150; i++) { const q = rand(i, 1), y = -116 + q * 122, w = 190 + q * 48; clod += `M${P((rand(i, 2) * 2 - 1) * (w - 12), y)}h${r1(3 + rand(i, 3) * 9)}`; }
for (let r = 0; r < rowsN; r++) { const { y, w } = row(r); clod += `M${P(-w - 8, y + 4)}Q${P(0, y + 8)} ${P(w + 8, y + 4)}`; }
soil.push(L(clod, 0.9));
/** One ear of wheat on its stalk, from (x, y), h high. */
const ear = (x, y, h, l, s) => {
  const tx = x + l, ty = y - h;
  let d = `M${P(x, y)}Q${P(x + l * 0.2, y - h * 0.6)} ${P(tx, ty)}`, g = "";
  for (let i = 0; i < 5; i++) { const gy = ty + i * h * 0.07; g += `M${P(tx - 0.4 - l * 0.02 * i, gy)}q${P(-h * 0.075, -h * 0.03)} ${P(-h * 0.06, -h * 0.1)}q${P(h * 0.055, h * 0.015)} ${P(h * 0.06, h * 0.1)}M${P(tx + 0.4 - l * 0.02 * i, gy)}q${P(h * 0.075, -h * 0.03)} ${P(h * 0.06, -h * 0.1)}q${P(-h * 0.055, h * 0.015)} ${P(-h * 0.06, h * 0.1)}`; }
  g += `M${P(tx, ty)}q${P(-1, -h * 0.1)} ${P(0, -h * 0.17)}`;
  const leaf = `M${P(x + l * 0.15, y - h * 0.36)}q${P((s ? 1 : -1) * h * 0.14, -h * 0.17)} ${P((s ? 1 : -1) * h * 0.2, -h * 0.02)}`;
  return [L(d, 1.5), L(g, 1.2, "grain"), L(leaf, 1.2)];
};
/** The same stalk, broken: it bends over, and the ear is empty. */
const broken = (x, y, h, l, s) => {
  const m = s ? 1 : -1, kx = x + l * 0.3, ky = y - h * (0.34 + rand(Math.round(x), 4) * 0.2), ex = kx + m * h * (0.2 + rand(Math.round(x), 5) * 0.16), ey = y - h * (0.02 + rand(Math.round(x), 6) * 0.16);
  return [L(`M${P(x, y)}L${P(kx, ky)}Q${P(kx + m * h * 0.1, ky - h * 0.03)} ${P(ex, ey)}`, 1.3), L(`M${P(ex, ey)}l${P(-m * 4, -4)}M${P(ex - m * 4, ey - 6)}l${P(m * 5, -2)}M${P(x, y)}q${P(-m * h * 0.1, -h * 0.06)} ${P(-m * h * 0.17, 0)}`, 1)];
};
for (let r = 0; r < rowsN; r++) {
  const { y, w, k } = row(r), n = 15;
  for (let i = 0; i < n; i++) {
    const x = -w + (2 * w * (i + 0.5)) / n + (rand(i, r) - 0.5) * 9, h = (64 + rand(i, r + 9) * 14) * k, l = (rand(i, r + 5) - 0.42) * 13;
    ripe.push(...ear(x, y + 4, h, l, i % 2)); dry.push(...broken(x, y + 4, h, l, i % 2));
  }
}
const fence = [];
for (const x of [-236, -158, -80, 0, 80, 158, 236]) fence.push(L(`M${P(x - 4, 22)}V-26l4,-7l4,7V22Z`, 1.7, "wood"));
for (const y of [-14, 4]) fence.push(L(`M-246,${y}H246v6H-246Z`, 1.6, "wood"));
fence.push(L(`M-232,-11h60M-110,-11h46M30,-11h70M140,7h66M-60,7h50M-210,7h40`, 0.8), L(grass(-252, 252, 23, 34, 5), 1), L("M-262,22H262", 2));
writePlate("field", "A field of wheat, ripe and then gone", {});
appendKeyed("field", { soil: { w: 1.6, items: soil }, ripe: { w: 1.4, items: ripe }, dry: { w: 1.3, items: dry }, fence: { w: 1.6, items: fence } });
