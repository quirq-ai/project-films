// Plate "rock": the castle's hill, cut open. The castle stands on it at 0.52 of its size (the stage
// puts it there), and under the keep there is a cellar. What is in the cellar is the stage's business.
// Keyed groups: hill (the line of the ground), strata, stones, cellar, roots.
import { P, r1, rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { CUT } from "./castle-geo.mjs";
import { L, grass } from "./stone.mjs";

const X0 = 112, X1 = 1016, YB = 882;
const g = CUT.ground;
const surf = (x) => { const a = Math.max(0, (CUT.x0 - x) / (CUT.x0 - X0)), b = Math.max(0, (x - CUT.x1) / (X1 - CUT.x1)); return g + 118 * a ** 1.55 + 132 * b ** 1.5 + Math.sin(x / 31) * 1.3 * (a + b > 0 ? 1 : 0); };
// the cellar: a rough vault
const V = CUT.vault, pts = [];
for (let i = 0; i <= 60; i++) {
  const a = Math.PI * (1 - i / 60), wob = 1 + (rand(i, 3) - 0.5) * 0.022;
  pts.push([V.x + V.r * Math.cos(a) * wob, V.spring - V.rise * Math.sin(a) * wob]);
}
for (let i = 1; i <= 16; i++) pts.push([V.x + V.r + (rand(i, 5) - 0.5) * 7, V.spring + ((V.floor - V.spring) * i) / 16]);
const left = []; for (let i = 16; i >= 1; i--) left.push([V.x - V.r + (rand(i, 6) - 0.5) * 7, V.spring + ((V.floor - V.spring) * i) / 16]);
const vault = `M${[...pts, ...left].map(([x, y]) => P(x, y)).join("L")}Z`;
const inVault = (x, y, m = 14) => x > V.x - V.r - m && x < V.x + V.r + m && y > V.spring - V.rise * Math.sqrt(Math.max(0, 1 - ((x - V.x) / (V.r + m)) ** 2)) - m && y < V.floor + m;

let ground = `M${P(X0, surf(X0))}`;
for (let x = X0 + 6; x <= X1; x += 6) ground += `L${P(x, surf(x) + (rand(x, 5) - 0.5) * 1.1)}`;
const hill = [L(`${ground}V${YB}H${X0}Z`, 0, "rockf"), L(ground, 2.6), L(grass(X0 + 4, CUT.x0 - 6, surf, 26, 3), 1), L(grass(CUT.x1 + 6, X1 - 4, surf, 28, 7), 1)];
// strata: long broken lines that follow the hill and flatten with depth
let strata = "", fine = "";
for (let r = 0; r < 15; r++) {
  const dep = 22 + r * 26;
  for (let x = X0; x < X1 - 8;) {
    const w = 26 + rand(r, Math.round(x)) * 92, gap = 7 + rand(r + 40, Math.round(x)) * 22, pt = (xx) => surf(xx) * (1 - dep / 520) + (g + 40) * (dep / 520) + dep + Math.sin(xx / 58 + r * 1.7) * 4.5;
    let d = "", on = false;
    for (let xx = x; xx <= Math.min(X1, x + w); xx += 8) {
      const y = pt(xx);
      if (y > YB - 4 || inVault(xx, y)) { on = false; continue; }
      d += `${on ? "L" : "M"}${P(xx, y)}`; on = true;
    }
    if (d.includes("L")) (r % 3 === 0 ? (strata += d) : (fine += d));
    x += w + gap;
  }
}
// upright cracks and short strokes between the strata
let cracks = "", dots = "";
for (let i = 0; i < 560; i++) {
  const x = X0 + 6 + rand(i, 11) * (X1 - X0 - 12), y = g + 14 + rand(i, 12) * (YB - g - 20);
  if (y < surf(x) + 10 || inVault(x, y, 18)) continue;
  if (i % 4 === 0) cracks += `M${P(x, y)}l${P((rand(i, 13) - 0.5) * 7, 7 + rand(i, 14) * 13)}`;
  else dots += `M${P(x, y)}h${r1(2 + rand(i, 15) * 5)}`;
}
// rounded stones, some of them
const stones = [], put = [];
for (let i = 0; i < 60; i++) {
  const x = X0 + 24 + rand(i, 21) * (X1 - X0 - 48), y = g + 40 + rand(i, 22) * (YB - g - 66), a = 8 + rand(i, 23) * 14, b = a * (0.5 + rand(i, 24) * 0.25), t = (rand(i, 25) - 0.5) * 24;
  if (y < surf(x) + 26 || inVault(x, y, 34) || y + b > YB - 6 || put.some(([u, v]) => Math.hypot(u - x, (v - y) * 1.5) < 62)) continue;
  put.push([x, y]);
  stones.push(`<g transform="translate(${P(x, y).replace(",", " ")}) rotate(${r1(t)})">${L(`M${P(-a, 0)}C${P(-a, -b)} ${P(-a * 0.3, -b * 1.1)} ${P(a * 0.2, -b)}C${P(a * 0.8, -b * 0.9)} ${P(a, -b * 0.3)} ${P(a, 0.1 * b)}C${P(a * 0.9, b)} ${P(-a * 0.8, b * 1.1)} ${P(-a, 0)}Z`, 1.3, "stone")}${L(`M${P(-a * 0.2, b * 0.55)}h${r1(a * 0.8)}M${P(a * 0.2, b * 0.25)}h${r1(a * 0.55)}`, 0.8)}</g>`);
}
// hatching that makes the cellar deep
let rim = "";
for (let i = 0; i < pts.length - 1; i += 1) { const [x, y] = pts[i], dx = x - V.x, dy = y - (V.spring + 40), l = Math.hypot(dx, dy), k = 8 + rand(i, 31) * 12; rim += `M${P(x + (dx / l) * 3, y + (dy / l) * 3)}l${P((dx / l) * k, (dy / l) * k)}`; }
for (const [x, y] of left) rim += `M${P(x - 3, y)}h-${r1(8 + rand(Math.round(y), 32) * 12)}`;
const cellar = [L(vault, 2.4, "cave"), L(rim, 1.1), L(`M${P(V.x - V.r - 4, V.floor)}H${r1(V.x + V.r + 4)}`, 2.6)];
let floor = "";
for (let i = 0; i < 26; i++) { const x = V.x - V.r + 8 + rand(i, 33) * (2 * V.r - 30); floor += `M${P(x, V.floor + 5 + rand(i, 34) * 10)}h${r1(5 + rand(i, 35) * 13)}`; }
cellar.push(L(floor, 0.9));

writePlate("rock", "The hill, cut open, with an empty cellar under the keep", {});
appendKeyed("rock", { hill: { w: 2, items: hill }, strata: { w: 1.5, items: [L(strata, 1.5), L(fine, 0.9)] }, cracks: { w: 1, items: [L(cracks, 1), L(dots, 0.9)] }, rocks: { w: 1.3, items: stones }, cellar: { w: 2, items: cellar } });
