// check: TWELVE FOR TWELVE. The app's predictor asked twelve times in a row (each search
// starts just after the last eclipse it found, as Predict does after a Jump: page.tsx:100 to
// :102), from the live capture's "today". Each stem is the Moon's latitude at that new moon
// (the code's own number); a filled dot is "central", a hollow one "partial" (ephemeris.ts:100
// to :116). Under each, the type NASA's eclipse catalog gives for the same day (Five Millennium
// Canon, eclipse.gsfc.nasa.gov, SEdecade2021 and SEdecade2031, read 10 Dec 2026). All twelve
// days match, and every central one is annular, total or hybrid in NASA's list, every partial
// one partial. The accent is the NASA row.
//
//   node assets/plates/src/check.mjs

import { line, circle, mono, writePlate, hatch, hatchCircle, path_, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { T_TODAY, findNextSolarEclipse } from "./eph.mjs";

// NASA, by date (UT): type of the solar eclipse on that day
const NASA = {
  "2027-02-06": "ANNULAR", "2027-08-02": "TOTAL", "2028-01-26": "ANNULAR", "2028-07-22": "TOTAL",
  "2029-01-14": "PARTIAL", "2029-06-12": "PARTIAL", "2029-07-11": "PARTIAL", "2029-12-05": "PARTIAL",
  "2030-06-01": "ANNULAR", "2030-11-25": "TOTAL", "2031-05-21": "ANNULAR", "2031-11-14": "HYBRID",
};
const MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

const hits = [];
let t = T_TODAY;
for (let i = 0; i < 12; i++) {
  const e = findNextSolarEclipse(t + 0.01);
  hits.push(e);
  t = e.t;
}

const con = [], main = [], det = [], acc = [], lbl = [];
const keys = {};
const nasa = { tone: "acc", items: [], texts: [] };
const XA = 318, DX = 104, Y0 = 318, PY = 88;
const X = (i) => XA + i * DX, Y = (b) => Y0 - b * PY;

// the chart: latitude 0, the 1.45° limit and the 0.95° central band
main.push(line(XA - 50, Y0, X(11) + 50, Y0));
con.push(line(XA - 50, Y(1.45), X(11) + 50, Y(1.45)), line(XA - 50, Y(-1.45), X(11) + 50, Y(-1.45)));
det.push(hatch(XA - 50, Y(0.95), X(11) - XA + 100, Y(-0.95) - Y(0.95), 14, -60));
lbl.push(mono(XA - 58, Y(1.45) + 6, "1.45°", { anchor: "end", size: 18, ls: 0 }));
lbl.push(mono(XA - 58, Y(0.95) + 6, "0.95°", { anchor: "end", size: 16, ls: 0 }));
lbl.push(mono(XA - 58, Y0 + 6, "0°", { anchor: "end", size: 18, ls: 0 }));
lbl.push(mono(XA - 58, Y(-1.45) + 6, "−1.45°", { anchor: "end", size: 18, ls: 0 }));
lbl.push(mono(XA - 50, 112, "THE APP: MOON'S LATITUDE AT EACH ECLIPSE IT FINDS", { size: 18, ls: 3 }));

// one stem per eclipse, each revealed on its own beat
hits.forEach((e, i) => {
  const g = (keys[`e${i}`] = { tone: "main", items: [], texts: [] });
  const x = X(i), y = Y(e.moonLat);
  g.items.push(line(x, Y0, x, y + (e.moonLat > 0 ? 9 : -9)));
  g.items.push(circle(x, y, 9));
  if (e.central) g.items.push(hatchCircle(x, y, 9, 3, -45));
  const d = e.date;
  g.texts.push(mono(x, 492, `${d.getUTCDate()} ${MON[d.getUTCMonth()]}`, { anchor: "middle", size: 22, ls: 0 }));
  g.texts.push(mono(x, 522, String(d.getUTCFullYear()), { anchor: "middle", size: 22, ls: 0 }));
  g.texts.push(mono(x, 558, e.central ? "CENTRAL" : "PARTIAL", { anchor: "middle", size: 17, ls: 1 }));
  // NASA's type for that day, and a tick
  const key = d.toISOString().slice(0, 10);
  if (!NASA[key]) throw new Error(`no NASA eclipse on ${key}`);
  const match = e.central ? NASA[key] !== "PARTIAL" : NASA[key] === "PARTIAL";
  if (!match) throw new Error(`type differs on ${key}`);
  nasa.texts.push(mono(x, 648, NASA[key], { anchor: "middle", size: 17, ls: 1 }));
  nasa.items.push(path_(`M${P(x - 12, 684)}L${P(x - 3, 694)}L${P(x + 14, 672)}`));
});
nasa.texts.push(mono(XA - 50, 610, "NASA, SAME DAY", { size: 18, ls: 3 }));
main.push(line(XA - 50, 584, X(11) + 50, 584));
nasa.texts.push(mono(X(11) + 50, 752, "NASA: Five Millennium Canon, eclipse.gsfc.nasa.gov, read 10 Dec 2026", { anchor: "end", size: 18, ls: 1 }));

writePlate("check", "Twelve predictions from the app, 2027 to 2031, each on the day NASA lists a solar eclipse", { con, main, det, acc, lbl });
appendKeyed("check", { ...keys, nasa });
console.log(hits.map((e) => `${e.date.toISOString().slice(0, 16)} ${e.t.toFixed(3)} ${e.moonLat.toFixed(3)} ${e.central ? "C" : "P"}`).join("\n"));
