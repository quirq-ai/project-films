// A parcel, shut or open, as a box {X, Y, W, D, H} in the shop's space. The same drawing at every
// size: frames 02 to 12 show it on the counter, frame 14 small, once for every try.
import { hatch, bez } from "./engrave.mjs";

export function shut(sh, key, p, { X, Y, W, D, H }, k = 1) {
  const A = p(X, Y, 0), B = p(X + W, Y, 0), C = p(X + W, Y, H), E = p(X, Y, H), F = p(X, Y + D, H), G = p(X + W, Y + D, H), I = p(X + W, Y + D, 0);
  sh.face([A, B, I, G, F, E]);
  sh.stroke(key, [A, B, C, E], true).stroke(key, [E, F, G, C]).stroke(key, [G, I, B]);
  sh.add(key, hatch([B, I, G, C], 7 * Math.max(0.6, k), -64), 1.1);
  // tape over the top and a little way down the front
  const m = X + W * 0.36, t = 20 * k;
  sh.add(key, [[p(m - t, Y + D, H), p(m - t, Y, H), p(m - t, Y, H - 40 * k)], [p(m + t, Y + D, H), p(m + t, Y, H), p(m + t, Y, H - 34 * k)]], 1.4);
  const z = Array.from({ length: 7 }, (_, i) => p(m - t + (i * t) / 3, Y, H - (i % 2 ? 46 : 38) * k));
  sh.stroke(key, z, false, 1.4);
  // the string, twice round, and its bow
  const s = X + W * 0.72, zz = H * 0.56, e = 2.4 * k;
  for (const o of [-e, e]) {
    sh.add(key, [[p(s + o, Y, 0), p(s + o, Y, H), p(s + o, Y + D, H)]], 1.5);
    sh.add(key, [[p(X, Y, zz + o), p(X + W, Y, zz + o), p(X + W, Y + D, zz + o)]], 1.5);
  }
  const [cx, cy] = p(s, Y, zz), q = (a, b) => [cx + a * k, cy + b * k];
  for (const d of [-1, 1]) {
    const loop = [...bez(q(0, 0), q(d * 14, -34), q(d * 50, -32), q(d * 44, -10)), ...bez(q(d * 44, -10), q(d * 38, 10), q(d * 12, 6), q(0, 0))];
    sh.face(loop); sh.stroke(key, loop, true, 2);
    sh.stroke(key, bez(q(0, 2), q(d * 8, 16), q(d * 22, 22), q(d * 26, 42)), false, 2);
  }
  const knot = [q(-7, -6), q(7, -6), q(8, 6), q(-8, 6)];
  sh.face(knot); sh.stroke(key, knot, true, 2);
}

/** Open: the flaps are up and the front is cut away, so that we see in. `fill` puts the things in. */
export function open(sh, key, p, { X, Y, W, D, H }, k = 1, fill) {
  const q = (x, y, z) => p(X + x, Y + y, z);
  const f = 84 * k, u = 46 * k;
  // the back flap, then the back wall, the left wall and the floor
  const bf = [q(0, D, H), q(W, D, H), q(W - 14 * k, D + 26 * k, H + 60 * k), q(14 * k, D + 26 * k, H + 60 * k)];
  sh.face(bf); sh.stroke(key, bf, true, 2);
  const back = [q(0, D, 0), q(W, D, 0), q(W, D, H), q(0, D, H)], left = [q(0, 0, 0), q(0, D, 0), q(0, D, H), q(0, 0, H)], floor = [q(0, 0, 0), q(W, 0, 0), q(W, D, 0), q(0, D, 0)];
  sh.face(back); sh.face(left); sh.face(floor);
  sh.add(key, hatch(back, 8 * Math.max(0.7, k), 90), 0.8);
  sh.add(key, hatch(left, 6 * Math.max(0.7, k), -64), 0.8);
  sh.stroke(key, back, true, 1.6); sh.stroke(key, left, true, 1.6);
  if (fill) fill(sh);
  // the right wall, seen from outside, and the two side flaps
  const side = [q(W, 0, 0), q(W, D, 0), q(W, D, H), q(W, 0, H)];
  sh.face(side); sh.stroke(key, side, true); sh.add(key, hatch(side, 7 * Math.max(0.6, k), -64), 1.1);
  const lf = [q(0, 0, H), q(0, D, H), q(-f, D, H + u), q(-f, 0, H + u)], rf = [q(W, 0, H), q(W, D, H), q(W + f, D, H + u), q(W + f, 0, H + u)];
  for (const g of [lf, rf]) { sh.face(g); sh.stroke(key, g, true, 2.2); }
  sh.add(key, hatch(lf, 9 * Math.max(0.7, k), 30), 0.8);
  // the edges of the cut front
  sh.stroke(key, [q(0, 0, H), q(0, 0, 0), q(W, 0, 0), q(W, 0, H)]);
  const lip = 13 * k;
  sh.stroke(key, [q(0, 0, lip), ...Array.from({ length: 13 }, (_, i) => q((W * (i + 0.5)) / 13, 0, lip + (i % 2 ? 4 : -3) * k)), q(W, 0, lip)], false, 1.4);
}
