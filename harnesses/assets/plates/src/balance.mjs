// A pair of scales that cannot say which letter is better (frame 15): one page on the left pan,
// eighteen on the right, and a dial with no hand. Drawn one to one (mount ONE). Keyed parts:
// dial, hand (a dashed place where a hand would be), and the two piles as in "piles".
import { P, circle, line, path_, rect, writePlate } from "./lib.mjs";
import { on } from "./model-geo.mjs";
import { appendKeyed } from "./keyed.mjs";
import { BALANCE as B } from "./balance-geo.mjs";
import { pile } from "./piles.mjs";

const OX = 160, OY = 40, X = (x) => x - OX, Y = (y) => y - OY;
const R = (x, y, w, h, r) => rect(X(x), Y(y), w, h, r);
const l = (a, b, c, d) => line(X(a), Y(b), X(c), Y(d));
const p = (d) => path_(d);
const main = [], det = [], con = [];
const cx = B.cx;
con.push(l(cx - 320, 674, cx + 320, 674));
// the foot
main.push(R(cx - 240, 612, 480, 40), R(cx - 256, 652, 512, 12), R(cx - 226, 664, 50, 10), R(cx + 176, 664, 50, 10));
det.push(l(cx - 240, 621, cx + 240, 621));
for (let i = 0; i < 34; i++) det.push(l(cx + 60 + i * 5, 648 - i * 0.2, cx + 64 + i * 5, 628 - i * 0.2));
// the house of the dial: an arch
const [dx, dy, dr] = B.dial;
main.push(p(`M${P(X(dx - dr), Y(612))}V${Y(dy)}A${dr},${dr} 0 0 1 ${P(X(dx + dr), Y(dy))}V${Y(612)}`));
// the arms, the stems and the pans
for (const s of [-1, 1]) {
  const px = cx + s * B.pan;
  main.push(s < 0 ? R(px - 14, 583, cx - dr - px + 14, 12) : R(cx + dr, 583, px + 14 - cx - dr, 12));
  main.push(l(px - 7, 583, px - 7, 512), l(px + 7, 583, px + 7, 512));
  main.push(l(px - 100, B.panY + 1, px + 100, B.panY + 1), p(`M${P(X(px - 88), Y(B.panY + 1))}C${P(X(px - 66), Y(514))} ${P(X(px + 66), Y(514))} ${P(X(px + 88), Y(B.panY + 1))}`));
  det.push(l(px - 13, 530, px + 13, 530), l(px + 3, 534, px + 3, 580));
  for (let i = 0; i < 8; i++) det.push(l(px + 20 + i * 8, 496, px + 14 + i * 8, 506 - i * 0.9));
}
writePlate("balance", "Scales with one page on one side, eighteen on the other, and no hand on the dial", { con, main, det });
const dial = [];
for (let i = 0; i <= 12; i++) {
  const a = 210 + i * 10, [x0, y0] = on(X(dx), Y(dy), dr - 12, a), [x1, y1] = on(X(dx), Y(dy), dr - (i % 6 === 0 ? 32 : 22), a);
  dial.push(line(x0, y0, x1, y1));
}
dial.push(circle(X(dx), Y(dy + 14), 8));
const hand = [];
for (let y = dy + 2; y > dy - 62; y -= 13) hand.push(l(dx, y, dx, y - 7));
const a = pile(cx - B.pan, B.panY, 1.1, { t: B.t, seed: 7 }), b = pile(cx + B.pan, B.panY, 18.1, { t: B.t, seed: 4 });
const K = { dial: { w: 2, items: dial }, hand: { w: 2.4, items: hand } };
[a, b].forEach((q, i) => {
  K[`z${i}`] = { w: 0, items: [q.face] };
  K[`p${i}`] = { w: 1.4, items: q.pages };
  K[`t${i}`] = { w: 2.2, items: q.top };
  K[`f${i}`] = { w: 1.2, items: q.fine };
  K[`s${i}`] = { w: 3.4, items: q.sent };
});
appendKeyed("balance", K);
