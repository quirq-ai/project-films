// Plate "clock": a file's age. Twelve hours on the dial, and the last two of them shaded: the
// hand stands at now. The marks round the rim are files, each at the hour it was last touched.
import { P, circle, path_, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

export const CLOCK = { cx: 566, cy: 466, r: 112 };
const { cx, cy, r } = CLOCK;
const at = (h, q) => { const a = ((h / 12) * 360 - 90) * (Math.PI / 180); return [cx + q * Math.cos(a), cy + q * Math.sin(a)]; };
const NOW = 4.6, TWO = NOW - 2; // any time would do: the marks then stand beside their words
let hours = "", mins = "";
for (let h = 0; h < 12; h++) hours += `M${P(...at(h, r - 18))}L${P(...at(h, r - 6))}`;
for (let m = 0; m < 60; m++) if (m % 5) mins += `M${P(...at(m / 5, r - 11))}L${P(...at(m / 5, r - 6))}`;
writePlate("clock", "A clock with the last two hours shaded", {
  main: [circle(cx, cy, r), path_(hours)],
  det: [circle(cx, cy, r - 5), path_(mins), path_(`M${cx - 9},${cy - r}V${cy - r - 12}H${cx + 9}V${cy - r}`)],
});
const dot = (h, q) => `<circle class="petals" cx="${at(h, q)[0].toFixed(1)}" cy="${at(h, q)[1].toFixed(1)}" r="4.6"/>`;
let shade = "";
for (let h = TWO + 0.06; h < NOW; h += 0.11) shade += `M${P(...at(h, 12))}L${P(...at(h, r - 22))}`;
appendKeyed("clock", {
  wedge: { w: 1.3, items: [path_(shade), `<path stroke-width="2.4" d="M${P(cx, cy)}L${P(...at(TWO, r - 20))}A${r - 20},${r - 20} 0 0,1 ${P(...at(NOW, r - 20))}Z"/>`] },
  hand: { w: 5, items: [path_(`M${P(cx, cy)}L${P(...at(NOW, r - 34))}`), `<circle class="petals" stroke-width="1.4" cx="${cx}" cy="${cy}" r="6"/>`] },
  // the new push, three files a few minutes old; and beacon's four, all 2 h 1 min old
  new: { w: 1.4, items: [13, 26, 39].map((q) => dot(NOW - 0.12, r + q)) },
  ours: { w: 1.4, items: [[0.03, 13], [0.25, 13], [0.03, 26], [0.25, 26]].map(([b, q]) => dot(TWO - b, r + q)) },
});
