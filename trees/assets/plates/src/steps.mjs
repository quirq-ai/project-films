// steps: STEPPING THE YEARS. How the page moves time (index.html:687 to :703). Every frame
// it advances the clock by speed × real time in steps of at most 0.02 day (about 29 min,
// :688). The year buttons jump in coarser steps: +1 and +10 yr at 0.05 day (1.2 h), +100 yr
// at 0.12 day (2.9 h), +1000 yr at 0.3 day (7.2 h), so a thousand years is 365,000 / 0.3 =
// 1,216,667 steps (:701, :702). Each step reads its own date (:562 to :579): the day length
// is 12 + 4 cos(2π(d - 172)/365) hours, 8 h to 16 h, and the mean temperature
// 12 + 11 cos(2π(d - 200)/365) °C, 1 °C to 23 °C, before the climate slider. The accent is the
// thousand-year steps.
//
//   node assets/plates/src/steps.mjs

import { line, path_, polyline, centreLine, mono, note, display, writePlate, ticks, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const watch = { tone: "main", items: [], texts: [] }, count = { tone: "acc", items: [], texts: [] };

// one day, 0 to 24 h
const X0 = 330, X1 = 1470, HX = (h) => X0 + (h / 24) * (X1 - X0);
con.push(line(X0, 214, X1, 214));
det.push(ticks(X0, 214, X1, 214, 24, 6, 6, -1));
for (const h of [0, 6, 12, 18, 24]) lbl.push(mono(HX(h), 192, `${h} H`, { anchor: "middle", size: 18, ls: 2 }));
lbl.push(mono(X0, 150, "ONE DAY", { size: 21, ls: 4 }));

// a row of steps: an arc from each step to the next
function hops(group, y, dh, lift) {
  let d = "";
  for (let h = 0; h + 1e-9 < 24; h += dh) {
    const a = HX(h), b = HX(Math.min(24, h + dh));
    d += `M${P(a, y)}Q${P((a + b) / 2, y - lift)} ${P(b, y)}`;
  }
  group.push(path_(d));
  con.push(line(X0, y, X1, y));
}
// watching: at most 0.02 day a step
hops(watch.items, 312, 0.48, 16);
watch.texts.push(mono(X0, 262, "WATCHING", { size: 20, ls: 3 }));
watch.texts.push(note(X1, 264, "0.02 day: about half an hour", { anchor: "end", size: 27 }));
// the year buttons
hops(det, 412, 1.2, 30);
lbl.push(mono(X0, 362, "+1 YR · +10 YR", { size: 20, ls: 3 }));
lbl.push(note(X1, 364, "0.05 day: 1.2 hours", { anchor: "end", size: 27 }));
hops(det, 512, 2.88, 46);
lbl.push(mono(X0, 462, "+100 YR", { size: 20, ls: 3 }));
lbl.push(note(X1, 464, "0.12 day: 2.9 hours", { anchor: "end", size: 27 }));
hops(acc, 622, 7.2, 70);
lbl.push(mono(X0, 556, "+1000 YR", { size: 20, ls: 3 }));
lbl.push(note(X1, 558, "0.3 day: 7.2 hours", { anchor: "end", size: 27 }));
count.texts.push(display(X1, 700, "1,216,667 steps", { anchor: "end", size: 60 }));
count.texts.push(mono(X1, 740, "365,000 DAYS ÷ 0.3", { anchor: "end", size: 18, ls: 3 }));

// every step reads its date: day length and mean temperature through a year
const PX0 = 330, PX1 = 900, PY = 896, DX = (d) => PX0 + (d / 365) * (PX1 - PX0);
con.push(line(PX0, PY, PX1, PY));
det.push(ticks(PX0, PY, PX1, PY, 12, 6, 3, 1));
const dl = [], tm = [];
for (let d = 0; d <= 365; d += 5) {
  dl.push([DX(d), PY - 20 - ((12 + 4 * Math.cos((2 * Math.PI * (d - 172)) / 365)) - 8) * 12]);
  tm.push([DX(d), PY - 20 - ((12 + 11 * Math.cos((2 * Math.PI * (d - 200)) / 365)) - 1) * 4.4]);
}
main.push(polyline(dl));
det.push(path_(tm.slice(0, -1).map((p, i) => (i % 2 ? "" : `M${P(...p)}L${P(...tm[i + 1])}`)).join("")));
con.push(centreLine(DX(172), PY, DX(172), PY - 124, [6, 6]));
lbl.push(mono(PX0, 736, "EACH STEP READS ITS DATE", { size: 20, ls: 3 }));
lbl.push(note(PX1 + 24, 826, "day length, 8 to 16 hours", { size: 26 }));
lbl.push(note(PX1 + 24, 866, "mean temperature, 1 to 23 °C (dashed)", { size: 26 }));
lbl.push(mono(DX(172) + 12, PY - 132, "DAY 172", { size: 16, ls: 2 }));

writePlate("steps", "Stepping the years: half-hour steps while you watch, 1,216,667 steps for a thousand years", { con, main, det, acc, lbl });
appendKeyed("steps", { watch, count });
