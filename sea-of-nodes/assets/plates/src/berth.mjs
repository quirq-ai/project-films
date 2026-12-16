// berth: THE SMALL SPACE. A berth in a timber quay, seen from above, and a barge that is too
// long for it. One scale for both: the berth is as long as the biggest number 32 bits hold
// (2,147,483,647), the barge as long as 50,000 x 50,000 (2,500,000,000). The barge is a keyed
// group, so it can come in. Drawn in screen pixels.
//
//   node assets/plates/src/berth.mjs

import { writePlate, hatch, rand, r1 as n } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { screen, waves, BERTH as B } from "./parts.mjs";

const p = (d) => `<path d="${d}"/>`;
const main = [], det = [], con = [];
const L = 110, E = B.edge, [a, b, c, d] = B.quay, x0 = B.x0;

// ---------------------------------------------------------------- the harbour, seen from above
con.push(...waves(E + 26, 1810, a + 2, d, { seed: 6, hy: a - 190, dense: 0.9 }), ...waves(x0 + 12, E - 10, b + 12, c - 4, { seed: 9, hy: b - 150, dense: 0.8 }));

// ---------------------------------------------------------------- the quay around the berth
main.push(`<path class="tim" d="M${L} ${a}H${E}V${b}H${x0}V${c}H${E}V${d}H${L}Z"/>`);
for (const [y0, y1, s] of [[a, b, 1], [c, d, 2]]) {
  let g = "";
  for (let x = L + 66 + rand(1, s) * 10; x < E - 8; x += 25 + rand(x, s) * 3) g += `M${n(x)} ${y0 + 2}V${y1 - 9}`;
  det.push(p(g));
}
det.push(p(`M${x0} ${b - 8}H${E}M${x0} ${c + 8}H${E}M${x0 - 8} ${b - 8}V${c + 8}`)); // the kerb
let g = "";
for (let y = a + 20; y < d - 6; y += 22) g += `M${L + 2} ${n(y)}H${x0 - 10}`;
det.push(p(g));
// mooring posts along both sides
for (let i = 0; i < 6; i++) for (const y of [a + 19, d - 19]) { const x = x0 + 60 + i * ((E - x0 - 120) / 5); main.push(`<circle class="tim" cx="${n(x)}" cy="${y}" r="9"/>`); det.push(`<circle cx="${n(x)}" cy="${y}" r="4.5"/>`); }

writePlate("berth", "The small space: a berth of 32 bits, seen from above", { con: screen(con), main: screen(main), det: screen(det) });

// ---------------------------------------------------------------- the barge
const [t, u] = B.hull, m = (t + u) / 2, X0 = x0 + 4, X1 = B.end;
const hull = (i) => `M${n(X1 - i)} ${t + i}H${X0 + 52}Q${X0 + i} ${t + i} ${X0 + i} ${m}Q${X0 + i} ${u - i} ${X0 + 52} ${u - i}H${n(X1 - i)}Z`;
let ends = "";
for (let x = X0 + 62; x < X0 + 128; x += 13) ends += `M${x} ${t + 9}V${u - 9}`;
for (let x = X1 - 18; x > X1 - 60; x -= 13) ends += `M${n(x)} ${t + 9}V${u - 9}`;
const over = hatch(E + 4, t + 10, X1 - E - 76, u - t - 20, 11, -50).replace(/^<path/, '<path class="gr" stroke-width="1.5"');
const posts = [X0 + 46, X1 - 40].map((x) => [t + 20, u - 20].map((y) => `<circle class="tim" cx="${n(x)}" cy="${y}" r="5" stroke-width="1.8"/>`).join("")).join("");
appendKeyed("berth", { barge: { w: 2.8, items: screen([`<path class="tim" d="${hull(0)}"/>`, `<path d="${hull(8)}" stroke-width="1.3"/>`, `<path class="gr" d="${ends}" stroke-width="1.3"/>`, over, posts]) } });
console.log(`berth ${E - x0} px, barge ${n(X1 - x0)} px: ${((X1 - x0) / (E - x0)).toFixed(4)} = ${(B.load / B.room).toFixed(4)}`);
