// dial: JAVA'S WHOLE NUMBERS, as an instrument with one hand. 0 is at the top; to the right the
// numbers grow, to the left they fall, and at the bottom the biggest (2,147,483,647) meets the
// smallest (-2,147,483,648), so a hand that goes on simply wraps around. The scene adds the hand
// and the numbers. Drawn in screen pixels.
//
//   node assets/plates/src/dial.mjs

import { writePlate, r1 as n } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { DIAL as D, screen } from "./parts.mjs";

const p = (d, w) => `<path d="${d}"${w ? ` stroke-width="${w}"` : ""}/>`;
const at = (deg, r) => { const a = (deg * Math.PI) / 180; return `${n(D.x + Math.sin(a) * r)} ${n(D.y - Math.cos(a) * r)}`; };
const con = [], main = [], det = [];
con.push(p(`M${D.x - D.r - 34} ${D.y}H${D.x + D.r + 34}`), p(`M${D.x} ${D.y - D.r - 22}V${D.y + D.r + 10}`));
main.push(`<circle class="tim" cx="${D.x}" cy="${D.y}" r="${D.r}"/>`, `<circle cx="${D.x}" cy="${D.y}" r="${D.r - 14}"/>`);
det.push(`<circle cx="${D.x}" cy="${D.y}" r="${D.r - 19}"/>`);
// the rim, darker at the lower right
let rim = "", shade = "";
for (let a = 0; a < 360; a += 5) rim += `M${at(a, D.r - 14)}L${at(a, D.r)}`;
for (let a = 92; a < 188; a += 5) shade += `M${at(a + 1.6, D.r - 14)}L${at(a + 1.6, D.r)}M${at(a + 3.3, D.r - 14)}L${at(a + 3.3, D.r)}`;
det.push(p(rim), p(shade));
// the scale: 64 parts, every fourth longer, every sixteenth longest
for (let q = 0; q < 4; q++) {
  let d = "";
  for (let i = q * 16; i < q * 16 + 16; i++) if (i !== 32) d += `M${at((i * 360) / 64, D.r - 24)}L${at((i * 360) / 64, D.r - (i % 16 === 0 ? 50 : i % 4 === 0 ? 42 : 34))}`;
  (det).push(p(d));
}
// the seam at the bottom, where the biggest meets the smallest
main.push(p(`M${D.x} ${D.y + D.r - 62}V${D.y + D.r + 30}`, 4));
writePlate("dial", "Java's whole numbers: a dial on which the biggest meets the smallest", { con: screen(con), main: screen(main), det: screen(det) });
const R = D.r + 20;
appendKeyed("dial", { wrap: { w: 3, items: screen([p(`M${at(163, R)}A${R} ${R} 0 0 1 ${at(197, R)}`), p(`M${at(191.6, R - 8)}L${at(197.4, R)}L${at(191.2, R + 9)}`)]) } });
console.log(`the hand turns ${D.turn.toFixed(2)} degrees and reads ${D.reads}`);
