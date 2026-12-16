// trip: THE TRIP A PAGE MAKES. Your browser at the left, a server far away at the right, and a
// wire over the round earth between them. The screen and the server's bay stay empty: the scene
// puts the real page and what happens there.
//
//   node assets/plates/src/trip.mjs

import { line, circle, rect, path_, hatch, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { LAPTOP as L, SCREEN as S, RACK, BAY, TRIP, ground } from "./trip-geo.mjs";
import { rack, road, shelves } from "./trip-parts.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- the laptop
main.push(rect(L.x, L.y, L.w, L.h, 16), rect(S.x, S.y, S.w, S.h, 4));
det.push(circle(L.x + L.w / 2, L.y + 7, 2.4));
const b = L.y + L.h, f = 112; // the keyboard, seen from the front
const deck = (t) => [L.x + 6 - 46 * t, L.x + L.w - 6 + 46 * t, b + 8 + f * t];
const [a0, a1, ay] = deck(0), [c0, c1, cy] = deck(1);
main.push(path_(`M${P(a0, ay)}L${P(a1, ay)}L${P(c1, cy)}L${P(c0, cy)}Z`));
main.push(path_(`M${P(c0, cy)}L${P(c0 + 6, cy + 10)}L${P(c1 - 6, cy + 10)}L${P(c1, cy)}`));
main.push(path_(`M${P(L.x + 60, b)}L${P(L.x + 60, b + 8)}M${P(L.x + L.w - 60, b)}L${P(L.x + L.w - 60, b + 8)}`));
// keys: five rows in perspective
for (let r = 0; r < 5; r++) {
  const t0 = 0.08 + r * 0.115, t1 = t0 + 0.085, [l0, r0, y0] = deck(t0), [l1, r1, y1] = deck(t1), n = 14;
  let d = "";
  for (let i = 0; i < n; i++) {
    const u0 = 0.07 + (0.86 * i) / n + 0.006, u1 = 0.07 + (0.86 * (i + 1)) / n - 0.006;
    d += `M${P(l0 + (r0 - l0) * u0, y0)}L${P(l0 + (r0 - l0) * u1, y0)}L${P(l1 + (r1 - l1) * u1, y1)}L${P(l1 + (r1 - l1) * u0, y1)}Z`;
  }
  det.push(path_(d));
}
{
  const [l0, r0, y0] = deck(0.7), [l1, r1, y1] = deck(0.94);
  det.push(path_(`M${P(l0 + (r0 - l0) * 0.36, y0)}L${P(l0 + (r0 - l0) * 0.64, y0)}L${P(l1 + (r1 - l1) * 0.65, y1)}L${P(l1 + (r1 - l1) * 0.35, y1)}Z`));
}
// its shadow on the table
det.push(hatch(c0 + 14, cy + 12, c1 - c0 - 28, 9, 7, -30));
main.push(line(-46, cy + 22, 540, cy + 22));

// ---------------------------------------------------------------- the road, and the server
const x1 = RACK.x - 26, gy = ground(x1, TRIP.g);
const R = road(TRIP, 540, x1);
con.push(...R.con);
main.push(...R.main);
det.push(...R.det);
const K = rack(RACK, BAY);
main.push(...K.main);
det.push(...K.det);
main.push(line(x1, gy, 1646, gy));
det.push(hatch(RACK.x + 4, RACK.y + RACK.h + 16, RACK.w + 50, 10, 7, -30));

writePlate("trip", "The trip a page makes", { con, main, det, acc, lbl });
const F = shelves(BAY);
// the wire lights up as something travels on it, there and back
appendKeyed("trip", { there: { w: 3.6, items: [R.wire] }, back: { w: 3.6, items: [R.back] }, shelf: { w: 2, items: F.rest }, hit: { w: 2, items: [F.hit] } });
