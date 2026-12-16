// wheels: THE ACCOUNT, digit by digit: seventeen wheels on one axle. The digits are the scene's.
// Its rail, with a notch for every number JavaScript has here, is keyed (K-rail, and K-n566, K-n568,
// K-n570 for the notches).
//
//   node assets/plates/src/wheels.mjs

import { line, circle, rect, path_, hatch, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { WHEEL, RAIL, railX, onScreen } from "./stage-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const { x, pitch, w, top, h, n, l, r } = WHEEL, b = top + h;
// the case
con.push(`<path class="F" d="M${l},${top - 14}H${r}V${b + 14}H${l}Z"/>`);
main.push(rect(l, top - 14, r - l, h + 28, 10));
det.push(rect(l + 6, top - 8, r - l - 12, h + 16, 6));
for (const q of [l + 20, r - 20]) for (const y of [top + 4, b - 4]) det.push(circle(q, y, 4.4), line(q - 3, y - 3, q + 3, y + 3));
det.push(hatch(l + 12, top + 16, 16, h - 32, 6, -50), hatch(r - 28, top + 16, 16, h - 32, 6, -50));
// its knob, at the end of the axle
const k = top + h / 2;
main.push(rect(r, k - 7, 12, 14, 1));
con.push(`<rect class="F" x="${r + 12}" y="${k - 24}" width="22" height="48" rx="5"/>`);
main.push(rect(r + 12, k - 24, 22, 48, 5));
for (let i = 0; i < 6; i++) det.push(line(r + 13, k - 16 + i * 6.4, r + 33, k - 16 + i * 6.4));
// the wheels
for (let i = 0; i < n; i++) main.push(rect(x + i * pitch, top, w, h, 5));

writePlate("wheels", "The account on seventeen wheels", { con, main, det, acc, lbl });

const { l: a, r: c, y, b: d, deep: D } = RAIL;
let edge = `M${a},${y}`;
for (const q of [566, 568, 570]) edge += `L${railX(q) - 14},${y}L${railX(q) - 9},${y + D}L${railX(q) + 9},${y + D}L${railX(q) + 14},${y}`;
appendKeyed("wheels", {
  rail: { w: 2.6, items: [
    `<path class="F" d="${edge}L${c},${y}V${d}H${a}Z"/>`, path_(`${edge}L${c},${y}L${c},${d}L${a},${d}Z`),
    ...[a + 16, c - 16].flatMap((q) => [circle(q, (y + d) / 2, 4.4), line(q - 3, (y + d) / 2 - 3, q + 3, (y + d) / 2 + 3)]).map((e) => e.replace(/^<(\w+) /, '<$1 stroke-width="1.4" ')),
  ] },
});
onScreen("wheels");
