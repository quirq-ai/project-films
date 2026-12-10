// scan: THE SCAN. What findNextSolarEclipse (ephemeris.ts:103 to :117) does from the live
// capture's "today" (10 Dec 2026, 04:26 UTC): guess the next new moon from the Moon's phase
// (it gains 12.190749° a day on the Sun), pin it down by halving a ±2.5 day bracket 50 times
// (refineNewMoon, :73 to :88), and test the Moon's latitude there: under 1.45° is an eclipse,
// under 0.95° a central one (:100 to :102). If not, add 29.530588 days and try again, up to
// 240 new moons. The curve is the Moon's latitude from the app's own series (:51 to :55);
// the stems are the new moons it tests: 7 Jan 2027 at −2.87° (a miss), 6 Feb 2027 at −0.33°.
// The accent is the 1.45° band.
//
//   node assets/plates/src/scan.mjs

import { line, path_, rect, circle, mono, note, writePlate, hatch, hatchCircle, P, curveArrow, arrow } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { T_TODAY, scan, moonPosition, dayToDate } from "./eph.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const jan = { tone: "main", items: [], texts: [] };
const step = { tone: "det", w: 2, items: [], texts: [] };
const feb = { tone: "acc", items: [], texts: [] };
const algo = { tone: "det", items: [], texts: [] };
const steps4 = [1, 2, 3, 4].map(() => ({ tone: "det", items: [], texts: [] }));

const run = scan(T_TODAY);
const [nm1, nm2] = run.seen; // the two new moons it tests
const DAYS = 66, X0 = 250, X1 = 1466, Y0 = 372, PY = 36; // chart: days across, degrees up
const X = (t) => X0 + ((t - T_TODAY) / DAYS) * (X1 - X0), Y = (b) => Y0 - b * PY;
const fmt = (t) => {
  const d = dayToDate(t);
  return `${d.getUTCDate()} ${["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"][d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};

// axes: the Sun's path (latitude 0), a degree scale, the days
main.push(line(X0, Y0, X1, Y0));
lbl.push(mono(X1 + 8, Y0 + 6, "0°", { size: 18, ls: 0 }));
lbl.push(mono((X0 + X1) / 2 - 150, Y(-5.5) + 34, "0° IS THE SUN'S PATH", { anchor: "middle", size: 18, ls: 3 }));
con.push(line(X0, Y(5.5), X0, Y(-5.5)));
for (const b of [-5, 5]) {
  con.push(line(X0 - 8, Y(b), X0, Y(b)));
  lbl.push(mono(X0 - 14, Y(b) + 6, `${b > 0 ? "+" : "−"}5°`, { anchor: "end", size: 18, ls: 0 }));
}
for (let d = 0; d <= DAYS; d += 10) con.push(line(X(T_TODAY + d), Y(-5.5), X(T_TODAY + d), Y(-5.5) + 8));
lbl.push(mono(X0, Y(-5.5) + 34, "TODAY", { size: 18, ls: 3 }));
lbl.push(mono(X0 + 14, Y(5.5) + 4, "MOON'S LATITUDE", { size: 18, ls: 3 }));

// the Moon's latitude, from the app's own series
{
  let d = "";
  for (let i = 0; i <= 600; i++) {
    const t = T_TODAY + (DAYS * i) / 600;
    d += (i ? "L" : "M") + P(X(t), Y(moonPosition(t).lat));
  }
  det.push(path_(d));
}

// the bands: some eclipse under 1.45°, central under 0.95° (the accent)
acc.push(line(X0, Y(1.45), X1, Y(1.45)), line(X0, Y(-1.45), X1, Y(-1.45)));
det.push(hatch(X0, Y(0.95), X1 - X0, Y(-0.95) - Y(0.95), 14, -60));
lbl.push(mono(X1 + 8, Y(1.45) + 6, "1.45°", { size: 18, ls: 0 }));
lbl.push(mono(X1 + 8, Y(0.95) + 18, "0.95°", { size: 16, ls: 0 }));

// first guess, from today's phase
{
  const g = nm1.est;
  jan.items.push(curveArrow(X0 + 6, Y(4.3), (X0 + X(g)) / 2, Y(6.2), X(g), Y(3.4), 11));
  jan.texts.push(note((X0 + X(g)) / 2, Y(6.4) - 8, `guess: (360° − ${run.phase.toFixed(1)}°) ÷ 12.19° a day`, { anchor: "middle", size: 24 }));
}
// a stem for each new moon it tests
const stem = (g, t, b, filled) => {
  g.items.push(line(X(t), Y0, X(t), Y(b)));
  g.items.push(circle(X(t), Y(b), 9));
  if (filled) g.items.push(hatchCircle(X(t), Y(b), 9, 3, -45));
};
stem(jan, nm1.t, nm1.lat, false);
jan.texts.push(mono(X(nm1.t) + 16, Y(nm1.lat) + 6, `${fmt(nm1.t)} · ${nm1.lat.toFixed(2).replace("-", "−")}° · MISS`, { size: 20, ls: 1 }));
// one synodic month on
step.items.push(curveArrow(X(nm1.t) + 4, Y(4.3), (X(nm1.t) + X(nm2.t)) / 2, Y(6.2), X(nm2.t) - 4, Y(4.3), 12));
step.texts.push(mono((X(nm1.t) + X(nm2.t)) / 2, Y(6.4) - 8, "+ 29.530588 DAYS", { anchor: "middle", size: 20, ls: 2 }));
stem(feb, nm2.t, nm2.lat, true);
feb.items.push(line(X(nm2.t), Y(nm2.lat) + 11, X(nm2.t), Y(-5.5) + 12));
feb.texts.push(mono(X1, Y(-5.5) + 34, `${fmt(nm2.t)} · ${nm2.lat.toFixed(2).replace("-", "−")}° · CENTRAL`, { anchor: "end", size: 20, ls: 1 }));

// the procedure, in four lines
const AY = 694;
const lines = [
  ["1 · GUESS", "the next new moon, from today's phase"],
  ["2 · REFINE", "halve a ±2.5 day bracket, 50 times"],
  ["3 · TEST", "the Moon's latitude: under 1.45° is an eclipse"],
  ["4 · STEP", "add 29.530588 days; at most 240 new moons"],
];
lines.forEach(([a, b], i) => {
  const x = i % 2 ? 900 : 250, y = AY + Math.floor(i / 2) * 92;
  steps4[i].texts.push(mono(x, y, a, { size: 20, ls: 3 }));
  steps4[i].texts.push(note(x, y + 36, b, { size: 26 }));
});
algo.items.push(line(250, AY - 44, 1466, AY - 44));

writePlate("scan", "The scan: new moon after new moon until one falls within 1.45 degrees of the Sun's path", { con, main, det, acc, lbl });
appendKeyed("scan", { jan, step, feb, algo, a1: steps4[0], a2: steps4[1], a3: steps4[2], a4: steps4[3] });
console.log(`today ${T_TODAY}: phase ${run.phase.toFixed(2)}, ${run.seen.map((s) => `${fmt(s.t)} ${s.t.toFixed(3)} ${s.lat.toFixed(3)}`).join(" | ")}`);
