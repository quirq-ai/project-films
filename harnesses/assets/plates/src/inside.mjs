// The instrument again, from close up, at its left side: your folder outside, the ring as a wall
// with its slot and its gate, and the model at the far right. Between the wall and the ball is
// the only place where anything happens: the letter goes one way, the answer comes back.
// Drawn for the mount PL. Keyed parts: wall, walld, slot, gate, folder, sheet, sight.
import { P, centreLine, circle, hatch, line, path_, r1, rect, writePlate } from "./lib.mjs";
import { arc, ball, on } from "./model-geo.mjs";
import { appendKeyed } from "./keyed.mjs";
import { INSIDE as G } from "./inside-geo.mjs";

const { cx, cy, r, a, b, slotY, slotH, gateY, gateH, top, bot } = G;
const bl = ball(cx, cy, r, 22);
// the struts that hold the ball, running out of the frame
for (const [d, s] of [[-32, 1], [32, 1]]) {
  const [x0, y0] = on(cx, cy, r, d), [x1, y1] = on(cx, cy, r + 74, d), nx = -Math.sin((d * Math.PI) / 180) * 12, ny = Math.cos((d * Math.PI) / 180) * 12;
  bl.main.push(line(x0 + nx, y0 + ny, x1 + nx, y1 + ny), line(x0 - nx, y0 - ny, x1 - nx, y1 - ny), line(x0 + nx * 1.9, y0 + ny * 1.9, x0 - nx * 1.9, y0 - ny * 1.9));
}
writePlate("inside", "Your folder, the harness as a wall, and the model behind it", { con: [centreLine(cx - r + 14, cy, cx + r + 40, cy), centreLine(cx, cy - r - 50, cx, cy + r + 50)], main: bl.main, det: bl.det });

const deg = (y, rr) => 180 - (Math.asin((y - cy) / rr) * 180) / Math.PI; // the angle at height y on the left side
const wall = [], walld = [];
const cuts = [[slotY - slotH / 2, slotY + slotH / 2], [gateY - gateH / 2, gateY + gateH / 2]];
const spans = [[top, cuts[0][0]], [cuts[0][1], cuts[1][0]], [cuts[1][1], bot]];
const xa = (y, rr) => cx - Math.sqrt(rr * rr - (y - cy) * (y - cy));
for (const [y0, y1] of spans) {
  for (const rr of [a, b]) wall.push(arc(cx, cy, rr, deg(y0, rr), deg(y1, rr)));
  for (const y of [y0, y1]) if (y !== top && y !== bot) wall.push(line(xa(y, b) - 10, y, xa(y, a) + 10, y));
  // bolts, and a shaded inner edge
  for (let y = y0 + (y1 === bot ? 78 : 26); y < y1 - 12; y += 52) walld.push(circle(xa(y, (a + b) / 2), y, 6.5));
  for (let j = 1; j <= 3; j++) walld.push(arc(cx, cy, a + j * 5.5, deg(y0 + 4 + j * 8, a), deg(y1 - 4 - j * 8, a)));
}
// the wall goes on past the frame: a broken edge at each end
for (const [y, s] of [[top, -1], [bot, 1]]) {
  const x0 = xa(y, b) - 12, x1 = xa(y, a) + 12, w = x1 - x0;
  wall.push(path_(`M${P(x0, y)}l${r1(w * 0.36)},${s * 5}l${r1(w * 0.1)},${-s * 15}l${r1(w * 0.14)},${s * 22}l${r1(w * 0.1)},${-s * 12}L${P(x1, y)}`));
}
const gx0 = xa(gateY, (a + b) / 2);
const gate = [circle(gx0, gateY + gateH / 2 + 16, 9), line(gx0, gateY + gateH / 2 + 16, gx0, gateY - gateH / 2 + 4)];
const slot = [line(xa(slotY, b) - 24, slotY - slotH / 2, xa(slotY, a) + 24, slotY - slotH / 2), line(xa(slotY, b) - 24, slotY + slotH / 2, xa(slotY, a) + 24, slotY + slotH / 2)];
// your folder, and hello.py standing in front of it
const { fx, fy, fw, fh, sx, sy, sw, sh } = G;
const tab = 108;
const folder = [path_(`M${P(fx, fy + 30)}V${fy + fh}H${fx + fw}V${fy + 30}H${fx + tab + 26}L${P(fx + tab, fy)}H${fx + 10}Q${P(fx, fy)} ${P(fx, fy + 10)}Z`), line(fx, fy + 58, fx + fw, fy + 58)];
const c = 34;
const sheet = [path_(`M${P(sx, sy)}H${sx + sw - c}L${P(sx + sw, sy + c)}V${sy + sh}H${sx}Z`), path_(`M${P(sx + sw - c, sy)}V${sy + c}H${sx + sw}`)];
// where the model would look, if it could: a line from the ball that stops at the wall
let sight = "";
for (let x = cx - r - 16; x > xa(cy, a) + 34; x -= 26) sight += `M${P(x, cy)}L${P(x - 15, cy)}`;
appendKeyed("inside", {
  folder: { w: 2.4, items: folder },
  sheet: { w: 2.6, items: sheet },
  wall: { w: 2.8, items: wall },
  walld: { w: 1.3, items: walld },
  slot: { w: 3, items: slot },
  gate: { w: 3.4, items: gate },
  sight: { w: 2, items: [path_(sight)] },
  stop: { w: 5, items: [line(xa(cy, a) + 20, cy - 40, xa(cy, a) + 20, cy + 40)] },
});
