// strongbox: THE ACCOUNT THE AIRPORT IS PAID INTO. A box with a slit in its lid, a dial and a name plate.
// The coin is the scene's.
//
//   node assets/plates/src/strongbox.mjs

import { line, circle, rect, path_, hatch, display, writePlate } from "./lib.mjs";
import { SAFE, onScreen } from "./stage-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const { x, y, w, h, dx, dy, slot } = SAFE, X = x + w, Y = y + h;
// lid, side and front
con.push(`<path class="F" d="M${x},${y}L${x + dx},${y - dy}H${X + dx}V${Y - dy}L${X},${Y}H${x}Z"/>`);
main.push(path_(`M${x},${y}L${x + dx},${y - dy}L${X + dx},${y - dy}L${X},${y}`), path_(`M${X + dx},${y - dy}L${X + dx},${Y - dy}L${X},${Y}`), rect(x, y, w, h, 3));
for (let i = 1; i < 12; i++) { const q = i / 12; det.push(line(X + dx * q, y - dy * q + 5, X + dx * q, Y - dy * q - 4)); }
// the slit
main.push(path_(`M${slot[0] - 58},${slot[1] + 5}L${slot[0] - 46},${slot[1] - 5}L${slot[0] + 58},${slot[1] - 5}L${slot[0] + 46},${slot[1] + 5}Z`));
det.push(path_(`M${slot[0] - 40},${slot[1]}L${slot[0] + 40},${slot[1]}`), path_(`M${slot[0] - 44},${slot[1] + 2.6}L${slot[0] + 36},${slot[1] + 2.6}`));
// two bands with rivets
for (const q of [x + 16, X - 42]) {
  det.push(line(q, y + 2, q, Y - 2), line(q + 26, y + 2, q + 26, Y - 2));
  for (let i = 0; i < 4; i++) main.push(circle(q + 13, y + 20 + i * 34, 3.6));
  det.push(line(q + 4, y - 4, q + 4 + dx - 6, y - dy + 3), line(q + 26, y - 2, q + 26 + dx - 6, y - dy + 3));
}
// the dial
const c = [x + 108, y + h / 2];
main.push(circle(...c, 45), circle(...c, 30), circle(...c, 7));
for (let i = 0; i < 24; i++) { const a = (i * Math.PI) / 12, l = i % 6 ? 39 : 35; det.push(line(c[0] + 43 * Math.cos(a), c[1] + 43 * Math.sin(a), c[0] + l * Math.cos(a), c[1] + l * Math.sin(a))); }
for (const a of [0.5, 2.6, 4.7]) main.push(line(c[0] + 7 * Math.cos(a), c[1] + 7 * Math.sin(a), c[0] + 27 * Math.cos(a), c[1] + 27 * Math.sin(a)));
// the name plate
main.push(rect(x + 172, y + 22, 170, h - 44, 4));
det.push(rect(x + 177, y + 27, 160, h - 54, 2));
lbl.push(display(x + 257, y + 62, "AIRPORT", { anchor: "middle", size: 34 }).replace("<text ", '<text letter-spacing="3" '));
det.push(line(x + 190, y + 74, x + 324, y + 74));
// the ground under it
main.push(path_(`M${x - 40},${Y}L${X + dx + 40},${Y}`));
det.push(hatch(x - 30, Y + 1, w + dx + 60, 6, 9, -50));

writePlate("strongbox", "The box the airport is paid into", { con, main, det, acc, lbl });
onScreen("strongbox");
