// till: THE MOMENT A CHAT IS CHARGED FOR. An old cash register with its flag up. The flag's price
// is set by the scene in frame 05; it is the only part that moves.
//
//   node assets/plates/src/till.mjs

import { Sheet, writeSheet, view, hatch, ell, arc, bez, circ } from "./engrave.mjs";

const p = view(1240, 838, 1);
const sh = new Sheet();
const W = 420, D = 250;
// the drawer and its base
const box = (x, y, z, w, d, h, layer = "main", wd) => {
  const A = p(x, y, z), B = p(x + w, y, z), C = p(x + w, y, z + h), E = p(x, y, z + h), F = p(x, y + d, z + h), G = p(x + w, y + d, z + h), I = p(x + w, y + d, z);
  sh.face([A, B, I, G, F, E]);
  sh.stroke(layer, [A, B, C, E], true, wd).stroke(layer, [E, F, G, C], false, wd).stroke(layer, [G, I, B], false, wd);
  return { A, B, C, E, F, G, I };
};
// a shade on the ground
sh.add("det", hatch([p(W + 24, -10, 0), p(W + 92, -10, 0), p(W + 70, D, 0), p(W + 24, D, 0)], 6, 0), 1);
const base = box(-14, -10, 0, W + 28, D + 20, 18);
sh.add("det", hatch([base.B, base.I, base.G, base.C], 6, -64), 1);
const dr = box(0, 0, 18, W, D, 92);
sh.add("det", hatch([dr.B, dr.I, dr.G, dr.C], 7, -64), 1);
sh.stroke("main", [p(18, 0, 32), p(W - 18, 0, 32), p(W - 18, 0, 98), p(18, 0, 98)], true, 1.8);
sh.stroke("det", [p(26, 0, 39), p(W - 26, 0, 39), p(W - 26, 0, 91), p(26, 0, 91)], true, 1.1);
{ const [x, y] = p(W / 2, 0, 65); sh.stroke("main", ell(x, y, 46, 15), false, 1.8); sh.stroke("det", ell(x, y, 38, 10), false, 1.1); sh.stroke("main", bez([x - 24, y], [x - 20, y + 20], [x + 20, y + 20], [x + 24, y]), false, 3); }
// the body: a curved front, drawn as a profile pushed along X
const prof = [...bez([0, 110], [4, 190], [44, 236], [112, 250], 14).map(([y, z]) => [y, z]), [128, 296], [222, 296], [230, 110]];
const at = (x) => prof.map(([y, z]) => p(x, y, z));
const L = 12, R = W - 12;
sh.face([...at(L).slice(0, 17), ...at(R).slice(14).reverse().slice(0, 0), ...at(R).slice(0, 18).reverse()]);
const left = at(L), right = at(R);
sh.face([...left.slice(0, 17), ...right.slice(0, 17).reverse()]);
sh.face(right);
sh.stroke("main", right, true); sh.add("det", hatch(right, 7, -64), 1);
sh.stroke("main", left.slice(0, 17));
for (const i of [0, 14, 15, 16]) sh.stroke("main", [left[i], right[i]], false, i === 14 ? 1.8 : undefined);
// scrollwork: a frame that follows the curve, and the keys on it
const on = (u, v) => { const i = v * 14, a = Math.floor(i), f = i - a, q = prof[a], r = prof[Math.min(a + 1, 14)]; return p(L + (R - L) * u, q[0] + (r[0] - q[0]) * f, q[1] + (r[1] - q[1]) * f); };
const strip = (u0, v0, u1, v1) => [...Array.from({ length: 11 }, (_, i) => on(u0 + ((u1 - u0) * i) / 10, v0)), ...Array.from({ length: 11 }, (_, i) => on(u1, v0 + ((v1 - v0) * i) / 10)), ...Array.from({ length: 11 }, (_, i) => on(u1 - ((u1 - u0) * i) / 10, v1)), ...Array.from({ length: 11 }, (_, i) => on(u0, v1 - ((v1 - v0) * i) / 10))];
sh.stroke("det", strip(0.03, 0.07, 0.97, 0.95), true, 1.2);
for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) {
  const [x, y] = on(0.15 + c * 0.117, 0.2 + r * 0.25);
  sh.stroke("det", [[x, y + 13], [x, y + 4]], false, 1.6);
  sh.face(ell(x, y, 15, 10)); sh.stroke("main", ell(x, y, 15, 10), false, 1.7); sh.stroke("det", ell(x, y - 1, 10, 6), false, 1);
}
// the crank
{
  const [x, y] = p(W - 12, 120, 190);
  sh.face(ell(x + 5, y, 10, 13)); sh.stroke("main", ell(x + 5, y, 10, 13), false, 2);
  const arm = [[x + 8, y - 7], [x + 70, y - 72], [x + 80, y - 64], [x + 16, y + 6]];
  sh.face(arm); sh.stroke("main", arm, true, 2);
  const kn = [[x + 67, y - 74], [x + 64, y - 116], [x + 88, y - 118], [x + 90, y - 72]];
  sh.face([...kn]); sh.stroke("main", [...arc(x + 76, y - 116, 12, Math.PI, Math.PI * 2, 3), [x + 90, y - 72], [x + 66, y - 72]], true, 2);
}
// the window on top, where the flags stand up
const win = { x: 60, w: W - 120, y: 150, d: 50, z: 296, h: 124 };
const W0 = p(win.x, win.y, win.z), W1 = p(win.x + win.w, win.y, win.z + win.h);
const [wx, wy] = [W0[0], W1[1]], ww = W1[0] - W0[0], wh = W0[1] - W1[1];
const frame = [...bez([wx, wy + 40], [wx, wy - 6], [wx + 44, wy - 26], [wx + ww / 2, wy - 30], 10), ...bez([wx + ww / 2, wy - 30], [wx + ww - 44, wy - 26], [wx + ww, wy - 6], [wx + ww, wy + 40], 10), [wx + ww, wy + wh], [wx, wy + wh]];
const off = [win.d * 0.3, -win.d * 0.62];
sh.stroke("main", [frame[2], ...frame.slice(2, 23).map(([x, y]) => [x + off[0], y + off[1]])]);
sh.stroke("main", [[wx + ww, wy + wh], [wx + ww + off[0], wy + wh + off[1]]]);
sh.face(frame); sh.stroke("main", frame, true);
const inner = [...bez([wx + 14, wy + 46], [wx + 14, wy + 10], [wx + 54, wy - 8], [wx + ww / 2, wy - 12], 10), ...bez([wx + ww / 2, wy - 12], [wx + ww - 54, wy - 8], [wx + ww - 14, wy + 10], [wx + ww - 14, wy + 46], 10), [wx + ww - 14, wy + wh - 14], [wx + 14, wy + wh - 14]];
sh.stroke("main", inner, true, 1.6);
sh.add("det", hatch(inner, 9, 90), 0.7);
writeSheet("till", "A cash register, its price window empty", sh, {});
console.log("window", [wx, wy, ww, wh].map((n) => Math.round(n)).join(" "));
