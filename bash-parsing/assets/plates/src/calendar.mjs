// calendar: TODAY'S DATE. The block calendar that the command in the brackets reads: what it
// answers on the day of the lab, 16 Dec, is on its top leaf.
//
//   node assets/plates/src/calendar.mjs

import { line, circle, rect, path_, hatch, display, mono, writePlate } from "./lib.mjs";
// the month over the day, set close: the check counts their boxes, not their ink
const close = (t) => t.replace("<text ", '<text data-layout-allow-overlap="" ');
import { onScreen } from "./stage-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const A = 682, B = 898, T = 636, F = 836; // the top leaf

con.push(path_(`M${A - 40},${F + 30}L${B + 50},${F + 30}`));
// the block behind the leaf, and its board
con.push(`<path class="F" d="M${A - 12},${T - 22}H${B + 24}V${F + 24}H${A - 12}Z"/>`);
main.push(rect(A - 12, T - 22, B - A + 36, F - T + 46, 6));
for (let i = 1; i <= 4; i++) det.push(path_(`M${A + i * 3},${F + i * 3}L${B + i * 3},${F + i * 3}L${B + i * 3},${T + i * 3 + 6}`));
// the leaf, with its corner lifting
con.push(`<path class="F leaf" d="M${A},${T}H${B}V${F - 34}L${B - 34},${F}H${A}Z"/>`);
main.push(path_(`M${A},${T}L${B},${T}L${B},${F - 34}L${B - 34},${F}L${A},${F}Z`));
main.push(path_(`M${B},${F - 34}Q${B - 22},${F - 32} ${B - 30},${F - 28}Q${B - 32},${F - 16} ${B - 34},${F}`));
det.push(hatch(B - 27, F - 27, 16, 14, 4, -45));
main.push(line(A, T + 46, B, T + 46));
det.push(line(A, T + 51, B, T + 51));
// two rings
for (const x of [A + 48, B - 48]) {
  main.push(path_(`M${x - 5},${T + 12}L${x - 5},${T - 30}Q${x},${T - 38} ${x + 5},${T - 30}L${x + 5},${T + 12}`));
  det.push(circle(x, T + 15, 6.5));
}
lbl.push(close(mono((A + B) / 2, T + 34, "Dec", { anchor: "middle", size: 26, ls: 4, weight: 600 })));
lbl.push(close(display((A + B) / 2, F - 30, "16", { anchor: "middle", size: 150 })));

writePlate("calendar", "Today's date, as the command in the brackets finds it", { con, main, det, acc, lbl });
onScreen("calendar");
