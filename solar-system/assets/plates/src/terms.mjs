// terms: MORE CARE FOR THE SUN AND MOON. Every periodic term the app adds to the Sun's and the
// Moon's mean motion (ephemeris.ts:22 to :57), each drawn as the wave it really makes, to one
// scale (10 px a degree), from 10 Dec 2026: the Sun's three over a year, the Moon's six in
// longitude and four in latitude over 60 days. The accent is the largest term of each.
//
//   node assets/plates/src/terms.mjs

import { line, path_, mono, note, writePlate, P } from "./lib.mjs";
import { moonArgs, LON_TERMS, LAT_TERMS } from "./eph.mjs";

import { T_TODAY as T0 } from "./eph.mjs";
const DEG = Math.PI / 180;
const con = [], main = [], det = [], acc = [], lbl = [];
const X0 = 600, X1 = 1520, PX = 10; // wave area and px per degree
const LX = 560; // labels end here

// a wave: amplitude a degrees of sin(arg(t)) over `days`, centred on y
function wave(y, a, arg, days) {
  let d = "";
  for (let i = 0; i <= 230; i++) {
    const t = T0 + (days * i) / 230;
    d += (i ? "L" : "M") + P(X0 + ((X1 - X0) * i) / 230, y - a * Math.sin(arg(t) * DEG) * PX);
  }
  return path_(d);
}
function block(y, title, span) {
  lbl.push(mono(LX - 330, y, title, { size: 20, ls: 3 }));
  lbl.push(mono(X1, y, span, { anchor: "end", size: 18, ls: 3 }));
  main.push(line(LX - 330, y + 14, X1, y + 14));
}
function row(y, a, label, arg, days, big) {
  con.push(line(X0, y, X1, y));
  (big ? acc : det).push(wave(y, a, arg, days));
  lbl.push(mono(LX, y + 7, `${a < 0 ? "−" : ""}${Math.abs(a).toFixed(Math.abs(a) < 0.01 ? 4 : 3)}°`, { anchor: "end", size: 20, ls: 0 }));
  lbl.push(note(LX - 118, y + 8, label, { anchor: "end", size: 24 }));
}

// the Sun: the equation of centre, over one year
const M = (t) => 357.52911 + 0.98560028 * t;
block(104, "SUN · LONGITUDE", "ONE YEAR");
row(166, 1.914602 - (0.004817 * T0) / 36525, "sin M", M, 365, true);
row(208, 0.019993, "sin 2M", (t) => 2 * M(t), 365);
row(240, 0.000289, "sin 3M", (t) => 3 * M(t), 365);

// the Moon: six terms in longitude, four in latitude, over 60 days
block(300, "MOON · LONGITUDE", "60 DAYS");
const ly = [380, 452, 486, 516, 544, 572];
LON_TERMS.forEach(([a, f, s], i) => row(ly[i], a, s, (t) => f(moonArgs(t)), 60, i === 0));
block(628, "MOON · LATITUDE", "60 DAYS");
const by = [700, 770, 800, 830];
LAT_TERMS.forEach(([a, f, s], i) => row(by[i], a, s, (t) => f(moonArgs(t)), 60, i === 0));

lbl.push(note(X1, 890, "D elongation from the Sun · M the Sun's anomaly · M′ the Moon's · F from the node", { anchor: "end", size: 22 }));

writePlate("terms", "The Sun and Moon get their largest periodic terms: three for the Sun, ten for the Moon", { con, main, det, acc, lbl });
