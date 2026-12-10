// elements: TWO NUMBERS. The app's planets (solar-system.tsx:40 to :49) seen from above the
// ecliptic: each orbit a circle at the app's own compressed radius 13 × au^0.45, each planet
// set by two numbers, its longitude L0 at J2000.0 and its daily motion n, so that
// L = L0 + n · t (ephemeris.ts:120 to :122). Hollow dots: J2000.0. Filled dots: 10 Dec 2026,
// 04:26 UTC (t = 9,839.68). The accent is Saturn's own n · t since J2000: 329.1°, 0.91 of a lap.
// Earth is the one exception: the app places it opposite the Sun (ephemeris.ts:125 to :127).
//
//   node assets/plates/src/elements.mjs

import { line, circle, path_, centreLine, mono, note, display, writePlate, hatchCircle, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { PLANETS, orbitRadius, planetLongitude, earthLongitude } from "./eph.mjs";

import { T_TODAY } from "./eph.mjs";
const con = [], main = [], det = [], acc = [], lbl = [];
const epoch = { tone: "det", items: [], texts: [] };
const today = { tone: "main", items: [], texts: [] };
const table = { tone: "main", items: [], texts: [] };
const l0 = { tone: "acc", w: 2, items: [], texts: [] };

const CX = 610, CY = 480, K = 380 / orbitRadius(30.069);
const at = (r, lon) => [CX + r * Math.cos((lon * Math.PI) / 180), CY - r * Math.sin((lon * Math.PI) / 180)];
const arc = (r, a0, a1, step = 2) => {
  // counterclockwise on screen (the planets' direction seen from the north), a0 to a1 degrees
  let d = "";
  const span = ((a1 - a0) % 360 + 360) % 360;
  for (let a = 0; a <= span + 1e-6; a += step) {
    const [x, y] = at(r, a0 + Math.min(a, span));
    d += (a === 0 ? "M" : "L") + P(x, y);
  }
  return d;
};

// construction: the reference direction (longitude 0) and the centre lines
con.push(centreLine(CX - 400, CY, CX + 410, CY));
con.push(centreLine(CX, CY - 400, CX, CY + 400));
lbl.push(mono(CX + 404, CY + 30, "0°", { anchor: "end", size: 20, ls: 2 }));

// the Sun and the eight orbits at the app's radii
main.push(circle(CX, CY, 13));
det.push(circle(CX, CY, 5));
for (const [name, , , au] of PLANETS) main.push(circle(CX, CY, orbitRadius(au) * K));
// a tick every 30° on Neptune's orbit
for (let a = 0; a < 360; a += 30) {
  const [x1, y1] = at(380, a), [x2, y2] = at(392, a);
  det.push(line(x1, y1, x2, y2));
}

// J2000.0: hollow dots at L0 (Earth from the Sun's longitude at t = 0)
for (const [name, L0, n, au] of PLANETS) {
  const r = orbitRadius(au) * K, lon = name === "Earth" ? earthLongitude(0) : L0;
  const [x, y] = at(r, lon);
  epoch.items.push(circle(x, y, 7));
}
epoch.items.push(circle(1072, 124, 7));
epoch.texts.push(mono(1092, 131, "J2000.0 · 1 JAN 2000 · 12:00 UTC", { size: 20, ls: 2 }));

// today: filled dots at L0 + n t
for (const [name, L0, n, au] of PLANETS) {
  const r = orbitRadius(au) * K, lon = name === "Earth" ? earthLongitude(T_TODAY) : planetLongitude(L0, n, T_TODAY);
  const [x, y] = at(r, lon);
  today.items.push(circle(x, y, 6.5), hatchCircle(x, y, 6.5, 2.4, -45));
}
today.items.push(circle(1072, 164, 6.5), hatchCircle(1072, 164, 6.5, 2.4, -45));
today.texts.push(mono(1092, 171, "10 DEC 2026 · DAY 9,839", { size: 20, ls: 2 }));

// Saturn: where it stood (L0 = 49.95°) and how far it has gone (n · t = 329.1°)
const [, sL0, sN, sAu] = PLANETS.find((p) => p[0] === "Saturn");
const rS = orbitRadius(sAu) * K, swept = sN * T_TODAY, sNow = planetLongitude(sL0, sN, T_TODAY);
{
  const [x, y] = at(rS, sL0);
  l0.items.push(line(CX, CY, x, y));
  l0.items.push(path_(arc(258, 0, sL0, 1.5)));
  const [tx, ty] = at(282, 32);
  l0.texts.push(mono(tx, ty + 7, "L0", { anchor: "middle", size: 20, ls: 1 }));
  lbl.push(mono(CX, CY - 192, "SATURN", { anchor: "middle", size: 18, ls: 3 }));
}
{
  // the accent: the arc Saturn has swept since J2000, drawn just outside its orbit
  const r = rS + 16;
  acc.push(path_(arc(r, sL0 + 3, sNow - 2, 1.5)));
  const [hx, hy] = at(r, sNow - 2), [px, py] = at(r, sNow - 3.5);
  acc.push(path_(`M${P(hx, hy)}` + arrowHead(hx, hy, Math.atan2(hy - py, hx - px), 13)));
  lbl.push(mono(CX, CY + 204, `n · t = ${swept.toFixed(1)}°`, { anchor: "middle", size: 18, ls: 1 }));
}

// the table: the two numbers for each planet (solar-system.tsx:40 to :49)
const TX = 1062, TY = 232, ROW = 44;
table.items.push(line(TX, TY + 14, 1530, TY + 14));
table.texts.push(mono(TX, TY, "PLANET", { size: 18, ls: 3 }));
table.texts.push(mono(1330, TY, "L0", { anchor: "end", size: 18, ls: 3 }));
table.texts.push(mono(1530, TY, "n / DAY", { anchor: "end", size: 18, ls: 3 }));
PLANETS.forEach(([name, L0, n], i) => {
  const y = TY + 50 + i * ROW;
  table.texts.push(mono(TX, y, name.toUpperCase(), { size: 20, ls: 2 }));
  table.texts.push(mono(1330, y, `${L0.toFixed(4)}°`, { anchor: "end", size: 20, ls: 0 }));
  table.texts.push(mono(1530, y, `${n.toFixed(7)}°`, { anchor: "end", size: 20, ls: 0 }));
  if (i < PLANETS.length - 1) table.items.push(line(TX, y + 15, 1530, y + 15));
});
const ty0 = TY + 50 + 8 * ROW;
table.texts.push(note(TX, ty0 + 2, "Earth: the Sun's longitude + 180°", { size: 22 }));
table.texts.push(display(TX, ty0 + 92, "L = L0 + n · t", { size: 60 }));
table.texts.push(note(TX, ty0 + 136, "t = days since J2000.0", { size: 26 }));
lbl.push(note(TX, ty0 + 178, `Saturn since J2000: ${(swept / 360).toFixed(2)} of a lap`, { size: 24 }));

writePlate("elements", "Two numbers per planet: its longitude at J2000.0 and how far it moves a day", { con, main, det, acc, lbl });
appendKeyed("elements", { epoch, table, l0, today });
