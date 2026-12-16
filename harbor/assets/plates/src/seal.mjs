// Plate "seal": the seal of layer 1, close up. The same drawing as on the crate, with the 64
// digits it is made from round its rim: one petal for every four of them.
import { P, writePlate, path_, circle, curveArrow } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { FILES, SEAL, sealArt } from "./stage-geo.mjs";

export const BIG = { cx: 1290, cy: 500, r: 150 };
const f = FILES[0], s = sealArt(BIG.cx, BIG.cy, BIG.r, f.digest);
let edge = "";
for (let i = 0; i < 160; i++) {
  const a = (i / 160) * Math.PI * 2, q = 178 * (1 + 0.012 * Math.sin(5 * a + 1) + 0.01 * Math.sin(9 * a + 2.2));
  edge += `${i ? "L" : "M"}${P(BIG.cx + q * Math.cos(a), BIG.cy + q * Math.sin(a))}`;
}
let notch = "";
for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + ((i - 0.5) / 16) * Math.PI * 2; notch += `M${P(BIG.cx + 135 * Math.cos(a), BIG.cy + 135 * Math.sin(a))}L${P(BIG.cx + 164 * Math.cos(a), BIG.cy + 164 * Math.sin(a))}`; }
const digit = (i) => {
  const a = -90 + ((i - 1.5) / 64) * 360, t = (a * Math.PI) / 180, x = BIG.cx + 150 * Math.cos(t), y = BIG.cy + 150 * Math.sin(t);
  return `<text data-layout-allow-overlap x="${x.toFixed(1)}" y="${y.toFixed(1)}" dy="6" transform="rotate(${(a + 90).toFixed(2)} ${P(x, y)})" text-anchor="middle" font-size="17" font-weight="500" class="mono" font-family="JetBrains Mono, ui-monospace, monospace" fill="currentColor">${f.digest[i]}</text>`;
};
writePlate("seal", "The seal of layer 1, close up, with its 64 digits round the rim", {
  main: [`<path class="wax" d="${edge}Z"/>`, circle(BIG.cx, BIG.cy, 166), circle(BIG.cx, BIG.cy, 133)],
  det: [path_(notch)],
});
appendKeyed("seal", {
  petals: { w: 1, items: s.petals.map((d) => `<path class="petals" d="${d}"/>`) },
  digits: { w: 0.01, items: Array.from({ length: 64 }, (_, i) => digit(i)) },
  to: { w: 2, items: [curveArrow(f.cx, SEAL.y - SEAL.r - 6, f.cx + 10, 372, BIG.cx - 190, 452, 13)] },
});
