// trays: A WORD, A NUMBER, OR A YES OR NO. Three sorting trays; every piece of the file goes into one.
// Their names are the scene's: each lands on its word.
//
//   node assets/plates/src/trays.mjs

import { line, circle, rect, path_, hatch, writePlate } from "./lib.mjs";
import { TRAY, onScreen } from "./stage-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const { xs, w, front, b, back } = TRAY;
for (const x of xs) {
  // the inside, seen from a little above
  con.push(`<path class="F" d="M${x},${front}L${x + 26},${back}H${x + w - 26}L${x + w},${front}Z"/>`);
  main.push(path_(`M${x},${front}L${x + 26},${back}L${x + w - 26},${back}L${x + w},${front}`));
  det.push(line(x + 26, back, x + 26, front), line(x + w - 26, back, x + w - 26, front));
  det.push(hatch(x + 8, front - 24, 17, 23, 6, -55), hatch(x + w - 25, front - 24, 17, 23, 6, 55));
  // the front, with its label holder
  con.push(`<path class="F" d="M${x},${front}H${x + w}V${b}H${x}Z"/>`);
  main.push(rect(x, front, w, b - front, 4));
  const l = x + 62, r = x + w - 62, t = front + 18, u = b - 17;
  main.push(rect(l, t, r - l, u - t, 5));
  det.push(rect(l + 5, t + 5, r - l - 10, u - t - 10, 3));
  for (const q of [x + 31, x + w - 31]) { det.push(circle(q, (t + u) / 2, 5), line(q - 3.4, (t + u) / 2 - 3.4, q + 3.4, (t + u) / 2 + 3.4)); }
  det.push(hatch(x + 6, b - 13, w - 12, 9, 8, -50));
}
writePlate("trays", "A word, a number, or a yes or no", { con, main, det, acc, lbl });
onScreen("trays");
