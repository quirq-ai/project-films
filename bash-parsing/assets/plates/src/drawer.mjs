// drawer: WHAT file STANDS FOR. One small drawer with a slot on top. The slip with the value on it
// is the scene's: it comes up out of the slot at y SLOT.
//
//   node assets/plates/src/drawer.mjs

import { line, circle, rect, path_, hatch, mono, writePlate } from "./lib.mjs";
import { onScreen } from "./stage-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const A = 130, B = 528, T = 664, F = 806, D = 26; // left, right, top and foot of the front; depth

con.push(`<path class="F" d="M${A},${T}L${A + D},${T - D}H${B + D}V${F - D}L${B},${F}H${A}Z"/>`);
main.push(rect(A, T, B - A, F - T, 3));
main.push(path_(`M${A},${T}L${A + D},${T - D}L${B + D},${T - D}L${B},${T}`), path_(`M${B + D},${T - D}L${B + D},${F - D}L${B},${F}`));
// the slot the slip comes out of
main.push(path_(`M${A + 20},${T - D / 2 - 4}L${B + 2},${T - D / 2 - 4}L${B - 4},${T - D / 2 + 4}L${A + 14},${T - D / 2 + 4}Z`));
// the drawer itself
main.push(rect(A + 18, T + 16, B - A - 36, F - T - 32, 3));
det.push(rect(A + 25, T + 23, B - A - 50, F - T - 46, 2));
main.push(rect(A + 124, T + 34, 150, 46, 3));
det.push(circle(A + 132, T + 57, 2.6), circle(A + 266, T + 57, 2.6));
main.push(circle((A + B) / 2, F - 36, 9));
det.push(circle((A + B) / 2, F - 36, 4));
// shade: the side and the foot
for (let i = 1; i < 15; i++) det.push(path_(`M${B + 5},${T + i * 9.4 - 3}L${B + D - 4},${T - D + 5 + i * 9.4}`));
det.push(hatch(A + 30, T + 86, 84, 26, 8, -45), hatch(B - 114, T + 86, 84, 26, 8, -45));
main.push(path_(`M${A + 14},${F}L${A + 14},${F + 12}L${A + 50},${F + 12}L${A + 50},${F}M${B - 50},${F}L${B - 50},${F + 12}L${B - 14},${F + 12}L${B - 14},${F}`));
det.push(line(A - 12, F + 14, B + D, F + 14));
lbl.push(mono((A + B) / 2, T + 68, "file", { anchor: "middle", size: 31, ls: 1, weight: 600 }));

writePlate("drawer", "The drawer called file: what $file stands for is kept here", { con, main, det, acc, lbl });
onScreen("drawer");
