// rate: THE RATE. The leaf's gross rate in the page's own model (index.html:586 to :594,
// constants :505 to :513): A = P(I) · f(CO₂) · f(T) · w, in µmol of CO₂ per m² of leaf per
// second. P(I) is a non-rectangular hyperbola in light (α 0.05, θ 0.7, P_max 14) that levels
// off; f(CO₂) = ppm / (ppm + 280); f(T) a bell at 27 °C, σ 9; w = soil water / 0.75, at most
// 1.05 (:607). Each graph marks the default noon point (day 172, 12:00: I 2000, 27.3 °C,
// 420 ppm, soil 75 %). The tree's intake is GPP = A · leaf area · 12×10⁻⁶ g C/s, leaf area =
// leaf C / 0.5 / 1000 · 13 m²/kg (:618, :620). The accent is the light curve.
//
//   node assets/plates/src/rate.mjs

import { line, circle, path_, polyline, centreLine, mono, note, writePlate, ticks, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const co2 = { tone: "main", items: [], texts: [] }, temp = { tone: "main", items: [], texts: [] }, water = { tone: "main", items: [], texts: [] };

// the page's formulas
const Pm = 14, al = 0.05, th = 0.7;
const Pof = (I) => { const aI = al * I, b = aI + Pm; return (b - Math.sqrt(Math.max(0, b * b - 4 * th * aI * Pm))) / (2 * th); };
const fC = (ppm) => ppm / (ppm + 280);
const fT = (T) => Math.exp(-0.5 * ((T - 27) / 9) ** 2);
const wf = (s) => Math.min(1.05, Math.max(0, s / 0.75));

// the formula across the top
lbl.push(note(840, 168, "A  =  P(I)  ×  f(CO₂)  ×  f(T)  ×  w", { anchor: "middle", size: 50 }));
lbl.push(mono(840, 216, "µMOL CO₂ PER M² OF LEAF PER SECOND", { anchor: "middle", size: 19, ls: 3 }));

// four graphs in a row: frame x0..x0+GW, axis at GY, height GH
const GW = 240, GH = 210, GY = 520, XS = [278, 612, 946, 1280];
function graph(i, xmax, ymax, f, { group, steps = 120, tickN = 4 }) {
  const x0 = XS[i];
  const X = (v) => x0 + (v / xmax) * GW, Y = (v) => GY - (v / ymax) * GH;
  con.push(line(x0, GY, x0 + GW, GY));
  con.push(line(x0, GY, x0, GY - GH - 14));
  det.push(ticks(x0, GY, x0 + GW, GY, tickN, 7, tickN, 1));
  const pts = [];
  for (let k = 0; k <= steps; k++) { const v = (k / steps) * xmax; pts.push([X(v), Y(f(v))]); }
  group.push(polyline(pts));
  return { X, Y, x0 };
}

// 1. light: P(I), levels off at P_max (the accent)
{
  const g = graph(0, 2000, 15, Pof, { group: acc });
  con.push(centreLine(g.x0, g.Y(14), g.x0 + GW, g.Y(14), [10, 7]));
  con.push(centreLine(g.x0, GY, g.X(290), g.Y(14.5), [6, 6])); // the initial slope α I
  lbl.push(mono(g.x0 + GW, g.Y(14) - 12, "P_MAX 14", { anchor: "end", size: 17, ls: 2 }));
  det.push(circle(g.X(2000), g.Y(Pof(2000)), 6));
  lbl.push(mono(g.x0, GY - GH - 40, "P(I) · LIGHT", { size: 20, ls: 3 }));
  lbl.push(mono(g.x0 + GW, GY + 34, "I 0 TO 2000", { anchor: "end", size: 17, ls: 2 }));
  lbl.push(note(g.x0, GY + 76, "α 0.05 · θ 0.7", { size: 25 }));
}
// 2. CO₂: ppm / (ppm + 280)
{
  const g = graph(1, 1200, 1, fC, { group: co2.items });
  co2.items.push(centreLine(g.X(280), GY, g.X(280), g.Y(0.5), [6, 6]));
  co2.items.push(circle(g.X(420), g.Y(fC(420)), 6));
  co2.texts.push(mono(g.X(420) + 12, g.Y(fC(420)) + 30, "420 PPM: 0.60", { size: 17, ls: 1 }));
  co2.texts.push(mono(g.X(280), GY + 34, "280", { anchor: "middle", size: 17, ls: 1 }));
  lbl.push(mono(g.x0, GY - GH - 40, "f(CO₂)", { size: 20, ls: 3 }));
  co2.texts.push(note(g.x0, GY + 76, "ppm / (ppm + 280)", { size: 25 }));
}
// 3. temperature: a bell at 27 °C
{
  const g = graph(2, 45, 1.1, fT, { group: temp.items, tickN: 9 });
  temp.items.push(centreLine(g.X(27), GY, g.X(27), g.Y(1) - 8, [6, 6]));
  temp.items.push(circle(g.X(27.3), g.Y(fT(27.3)), 6));
  temp.texts.push(mono(g.X(27), GY + 34, "27 °C", { anchor: "middle", size: 17, ls: 1 }));
  lbl.push(mono(g.x0, GY - GH - 40, "f(T)", { size: 20, ls: 3 }));
  temp.texts.push(note(g.x0, GY + 76, "a bell, σ 9 °C", { size: 25 }));
}
// 4. water: soil / 0.75, at most 1.05
{
  const g = graph(3, 100, 1.1, (s) => wf(s / 100), { group: water.items, tickN: 4 });
  water.items.push(circle(g.X(75), g.Y(1), 6));
  water.texts.push(mono(g.X(75), g.Y(1) - 18, "75 %: 1", { anchor: "middle", size: 17, ls: 1 }));
  lbl.push(mono(g.x0, GY - GH - 40, "w · SOIL WATER", { size: 20, ls: 3 }));
  water.texts.push(note(g.x0, GY + 76, "soil / 0.75, at most 1.05", { size: 25 }));
}
// the products between them
for (const x of [565, 899, 1233]) lbl.push(note(x, GY - 86, "×", { anchor: "middle", size: 44 }));

// the tree's intake, below: GPP from A and the leaf area
con.push(line(330, 700, 1520, 700));
lbl.push(note(330, 772, "GPP = A × leaf area × 12×10⁻⁶ g C per second", { size: 36 }));
lbl.push(mono(330, 822, "LEAF AREA = LEAF C ÷ 0.5 ÷ 1000 × 13 M² PER KG", { size: 19, ls: 2 }));
lbl.push(mono(330, 862, "YEAR 10 AT NOON: 8.0 × 99 M² × 12×10⁻⁶ = 0.0095 G C/S", { size: 19, ls: 2 }));

writePlate("rate", "The rate: a light curve that levels off, times CO₂, temperature and water", { con, main, det, acc, lbl });
appendKeyed("rate", { co2, temp, water });
