// glasses: YOU, the other reader. They lie on the file, in the corner no line ever reaches.
//
//   node assets/plates/src/glasses.mjs

import { circle, path_, writePlate } from "./lib.mjs";
import { onScreen } from "./stage-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const L = [596, 512], R = [700, 498], r = 41; // the two lenses, a little turned
// the arms, folded behind
main.push(path_(`M${R[0] + 39},${R[1] - 12}C${R[0] + 52},${R[1] - 30} ${R[0] + 34},${R[1] - 56} ${R[0] - 6},${R[1] - 52}L${L[0] + 6},${L[1] - 60}C${L[0] - 14},${L[1] - 61} ${L[0] - 22},${L[1] - 52} ${L[0] - 14},${L[1] - 44}`));
main.push(path_(`M${R[0] + 33},${R[1] - 22}C${R[0] + 38},${R[1] - 36} ${R[0] + 24},${R[1] - 47} ${R[0] - 6},${R[1] - 45}L${R[0] - 30},${R[1] - 46}`));
main.push(path_(`M${L[0] - 39},${L[1] - 10}C${L[0] - 44},${L[1] - 30} ${L[0] - 24},${L[1] - 48} ${L[0] + 2},${L[1] - 49}L${L[0] + 46},${L[1] - 47}`));
for (const [x, y] of [L, R]) {
  con.push(`<circle class="S" cx="${x}" cy="${y}" r="${r}"/>`);
  main.push(circle(x, y, r));
  main.push(circle(x, y, r - 7));
  det.push(path_(`M${x - 22},${y + 2}L${x - 2},${y - 22}`), path_(`M${x - 14},${y + 9}L${x + 12},${y - 22}`));
  det.push(path_(`M${x - 12},${y + 28}Q${x + 14},${y + 34} ${x + 27},${y + 10}`));
}
// the bridge, with its two pads
main.push(path_(`M${L[0] + 40},${L[1] - 11}Q${(L[0] + R[0]) / 2},${L[1] - 38} ${R[0] - 40},${R[1] - 3}`));
main.push(path_(`M${L[0] + 38},${L[1] - 2}Q${(L[0] + R[0]) / 2},${L[1] - 27} ${R[0] - 39},${R[1] + 7}`));

writePlate("glasses", "Your glasses, on the file", { con, main, det, acc, lbl });
onScreen("glasses");
