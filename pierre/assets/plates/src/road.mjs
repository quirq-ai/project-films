// road: THE WHOLE CHANGE AS A ROAD, TO SCALE. 103.5 km from left to right. The folders are
// the country it runs through, at their real places; the hills are the files in each quarter of
// a kilometre, counted. It comes back in 06, 10, 11, 15 and 17 at the same scale and place.
//
//   node assets/plates/src/road.mjs

import { line, circle, path_, centreLine, mono, note, writePlate, P, rand } from "./lib.mjs";
import { DATA, ROAD, TOTAL, PX_KM, rx, km } from "./geo.mjs";

const B = ROAD.BASE, RH = 22; // the road's upper edge, and how thick it is
const X0 = rx(0), X1 = rx(TOTAL);
const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- the road
main.push(line(X0, B, X1, B), line(X0, B + RH, X1, B + RH));
main.push(line(X0, B - 7, X0, B + RH + 7), line(X1, B - 7, X1, B + RH + 7));
let dash = "";
for (let x = X0 + 5; x < X1 - 8; x += 15) dash += `M${P(x, B + RH / 2)}L${P(x + 7, B + RH / 2)}`;
det.push(path_(dash));
// tufts under the road, so it lies on ground
let tuft = "";
for (let i = 0; i < 150; i++) { const x = X0 + (i + rand(i, 3)) * ((X1 - X0) / 150), l = 5 + 9 * rand(i, 5); tuft += `M${P(x, B + RH + 5)}L${P(x - l, B + RH + 5 + l * 0.45)}`; }
det.push(path_(tuft));

// ---------------------------------------------------------------- the hills: files a quarter km
const N = DATA.bins.length, g = [0.06, 0.12, 0.2, 0.24, 0.2, 0.12, 0.06];
const soft = DATA.bins.map((_, i) => g.reduce((a, w, j) => a + w * (DATA.bins[Math.min(N - 1, Math.max(0, i + j - 3))] ?? 0), 0));
const top = Math.max(...soft), hOf = (v) => 12 + 138 * Math.pow(v / top, 0.62);
const hx = (i) => rx((i + 0.5) * 0.25 * PX_KM);
const HILL = soft.map((v, i) => [Math.min(X1, hx(i)), hOf(v)]);
let ridge = `M${P(X0, B - hOf(soft[0]))}`;
HILL.forEach(([x, h], i) => { if (i % 2 === 0 || i === N - 1) ridge += `L${P(x, B - h)}`; });
main.push(`<path d="${ridge}" stroke-width="1.9"/>`);
// the slopes: one upright stroke every half kilometre or so, longer on the side in shade
let shade1 = "", shade2 = "";
for (let i = 1; i < N - 1; i++) {
  const [x, h] = HILL[i], a = HILL[Math.max(0, i - 3)][1], b = HILL[Math.min(N - 1, i + 3)][1];
  const tilt = Math.max(-1, Math.min(1, (a - b) / 34)), len = h * (0.36 + 0.3 * tilt + 0.1 * rand(i, 1));
  const d = `M${P(x, B - h + 3.5)}L${P(x - 1.2, B - h + 3.5 + len)}`;
  if (i % 4 === 1) shade1 += d; else if (i % 4 === 3) shade2 += `M${P(x, B - h + 3.5)}L${P(x - 1, B - h + 3.5 + len * 0.62)}`;
}
det.push(`<path d="${shade1}" stroke-width="1.1"/>`, `<path d="${shade2}" stroke-width="0.95"/>`);

// ---------------------------------------------------------------- the scale
let small = "";
for (let k = 0; k <= 103; k++) if (k % 10) small += `M${P(rx(k * PX_KM), B + 46)}L${P(rx(k * PX_KM), B + 53)}`;
con.push(line(X0, B + 46, X1, B + 46), path_(small));
for (let k = 0; k <= 100; k += 10) {
  con.push(line(rx(k * PX_KM), B + 46, rx(k * PX_KM), B + 60));
  lbl.push(mono(rx(k * PX_KM) - (k ? 0 : 1), B + 82, k === 0 ? "0" : k === 100 ? "100 km" : String(k), { anchor: k === 0 ? "start" : k === 100 ? "middle" : "middle", size: 18, ls: 1 }));
}

// ---------------------------------------------------------------- the country: folders
const span = (name) => { const t = DATA.towns.find((x) => x[0] === name); return [rx(t[1]), rx(t[2])]; };
const bracket = (a, b, y) => path_(`M${P(a + 1.5, y - 8)}L${P(a + 1.5, y)}L${P(b - 1.5, y)}L${P(b - 1.5, y - 8)}`);
for (const [name, at] of [["Documentation", "start"], ["arch", "late"], ["drivers"], ["fs"], ["include"], ["net"], ["sound"], ["tools"]]) {
  const [a, b] = span(name);
  det.push(bracket(a, b, B + 112));
  lbl.push(note(at === "start" ? a - 1 : at === "late" ? (a + b) / 2 + 46 : (a + b) / 2, B + 142, name, { anchor: at === "start" ? "start" : "middle", size: 27 }));
}
// the same road with no country around it, for 11, 15 and 17
writePlate("road-line", "The road alone, 103.5 km, to scale", { con, main: main.slice(0, 4), det: [path_(dash), path_(tuft)], acc: [], lbl: lbl.filter((t) => t.includes('class="mono"')) });
void centreLine; void circle; void km;
writePlate("road", "The whole change as a road, 103.5 km, to scale", { con, main, det, acc, lbl });
