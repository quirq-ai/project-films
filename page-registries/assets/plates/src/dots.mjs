// dots: EVERY GATE IN THE WORLD WITH THE LABEL. One dot for each of the 14,028 records in the map's
// planet file of 7 December 2026 (lab/data/gates-2026-12-07.json), and nothing else: no coast is
// drawn. Japan draws itself. It stands where the plan stands (1060 x 668). Those outside the big
// window are in the small one, so that every dot really is there.
// Two layers of the same dots: K-a waits in ink, K-b is the same gates drawn, in the accent.
//
//   node assets/plates/src/dots.mjs
import fs from "node:fs";
import { writeBox } from "./box.mjs";
import { d, pack } from "./cut.mjs";
import { DOTS, place, small } from "./dots-geo.mjs";

const all = JSON.parse(fs.readFileSync(new URL("../../../lab/data/gates-2026-12-07.json", import.meta.url), "utf8")).gates.map((r) => [r[2], r[1]]);
const { w: W, h: H, m: M, win, inset } = DOTS;
const big = [], rest = [];
for (const [lon, lat] of all) {
  const p = place(lon, lat), inWin = p[0] > M + 3 && p[0] < W - M - 3 && p[1] > M + 3 && p[1] < H - M - 3;
  const inInset = p[0] > inset[0] - 8 && p[1] > inset[1] - 8;
  if (inWin && !inInset) big.push(p); else rest.push(small(lon, lat));
}
// in the order a brush would go, from the south-west to the north-east, in `n` strokes
const groups = (pts, n, key) => { const s = [...pts].sort((a, b) => key(a) - key(b)), per = Math.ceil(s.length / n); return Array.from({ length: n }, (_, i) => `<path d="${s.slice(i * per, (i + 1) * per).map(([x, y]) => `M${x.toFixed(1)},${y.toFixed(1)}h.01`).join("")}"/>`); };
const layer = [`<g class="big">${groups(big, 36, (p) => p[0] - p[1] * 0.9).join("")}</g>`, `<g class="rest">${groups(rest, 10, (p) => p[0]).join("")}</g>`];
const con = [`<path d="${d([[M, M], [W - M, M], [W - M, H - M], [M, H - M]], true)}"/>`], u = 19.5, tick = [];
for (let i = 0; M + i * u < W - M; i += 2) for (const y of [M / 2, H - M / 2]) tick.push([[M + i * u, y], [Math.min(W - M, M + (i + 1) * u), y]]);
for (let i = 0; M + i * u < H - M; i += 2) for (const x of [M / 2, W - M / 2]) tick.push([[x, M + i * u], [x, Math.min(H - M, M + (i + 1) * u)]]);
con.push(`<g class="bar">${pack(tick, 8).join("")}</g>`, `<path d="M${inset[0]},${H - M}V${inset[1]}H${W - M}"/>`);
const main = [`<path d="${d([[1, 1], [W - 1, 1], [W - 1, H - 1], [1, H - 1]], true)}"/>`];
const lbl = [`<text x="${inset[0] + 14}" y="${inset[1] + 24}" class="mono" font-size="15" letter-spacing="1.6" fill="currentColor">THE REST OF THE WORLD</text>`];
writeBox("dots", "Every gate in the world with the label", W, H, { con, main, lbl }, { a: { w: 2.7, items: layer }, b: { w: 2.9, items: layer } });
console.log(`${big.length} dots in the big window, ${rest.length} in the small one, ${big.length + rest.length} in all`);
