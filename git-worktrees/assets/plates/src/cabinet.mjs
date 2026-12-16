// cabinet: THE HISTORY. The Git film's card cabinet (git/assets/plates/src/cabinet.mjs), drawn
// again at the size of the room: 16 x 16 drawers, row = first digit of a commit's name, column =
// second. The drawers of the lab's own commits are keyed parts (K-d-<pair>), filled in the accent.
//
//   node assets/plates/src/cabinet.mjs

import { CAB, CABH, CABW, FIVE, FLOOR, JOINS, ONE, SHOP, drawer } from "./stage-geo.mjs";
import { cls, line, mono, part, path_, poly, rect, writeStage, P } from "./stage.mjs";

const { x, y, dw, dh } = CAB, W = CABW, H = CABH, e = 8, D = 24, U = 13; // e: frame, D and U: the side's depth
const L = x - e, R = x + W + e, T = y - e, B = y + H + e, C = 36; // C: the cornice with the name on it

const m = [], d = [];
// feet, side, top, front
m.push(cls("f", rect(L + 4, B, 26, FLOOR - B, 1)), cls("f", rect(R - 30, B, 26, FLOOR - B, 1)));
m.push(cls("f", poly([[R, T - C], [R + D, T - C - U], [R + D, B - U], [R, B]])));
m.push(cls("f", poly([[L - 5, T - C], [L - 5 + D, T - C - U], [R + D + 5, T - C - U], [R + 5, T - C]])));
m.push(cls("f", rect(L, T, W + 2 * e, H + 2 * e, 1)));
m.push(cls("f", rect(L - 5, T - C, W + 2 * e + 10, C, 1)));
let side = "";
for (let i = 1; i < 40; i++) { const yy = T + ((B - T) * i) / 40; side += `M${P(R + 3, yy - 2)}L${P(R + D - 3, yy - 2 - U * 0.78)}`; }
d.push(path_(side));

// the drawers: one path of lines, one of label holders and knobs for each row
const grid = [];
for (let i = 0; i <= 16; i++) grid.push(line(x + i * dw, y, x + i * dw, y + H), line(x, y + i * dh, x + W, y + i * dh));
const rows = [];
for (let r = 0; r < 16; r++) {
  let hold = "", knob = "";
  for (let c = 0; c < 16; c++) {
    const X = x + c * dw, Y = y + r * dh;
    hold += `M${P(X + 5.5, Y + 5)}L${P(X + dw - 5.5, Y + 5)}L${P(X + dw - 5.5, Y + 9)}L${P(X + 5.5, Y + 9)}Z`;
    knob += `M${P(X + dw / 2 - 1.6, Y + 14.4)}a1.6,1.6 0 1 0 3.2,0a1.6,1.6 0 1 0 -3.2,0`;
  }
  rows.push(path_(hold), path_(knob));
}

const parts = {
  body: part({ m, d, w: 2.3 }),
  grid: `<g class="m" stroke-width="1.5">${grid.join("")}</g><g class="d" stroke-width="0.9">${rows.join("")}</g>`,
  name: part({ t: [mono(x + W / 2 + 4, T - C / 2 + 7, "HISTORY", { anchor: "middle", size: 20, ls: 9, weight: 600 })] }),
};
// the drawers in use: filled, with their knob left out
const used = [...new Set([SHOP, ...Object.values(ONE), ...Object.values(FIVE), ...JOINS].map((id) => id.slice(0, 2)))];
for (const h of used) { const [a, b] = drawer(h); parts["d-" + h] = `<g class="a" stroke-width="2">${cls("lit", rect(a + 1.5, b + 1.5, dw - 3, dh - 3, 1.5))}</g>`; }
writeStage("cabinet", "The history: 256 drawers, one for each first pair of digits of a commit's name", parts);
