// shop: THE COUNTER OF A MADE-UP SHOP. Two parcels stand on it, one for each order, and beside
// them the shop's own record, a closed book, and a bell. Keyed parts: each parcel shut and open,
// the things in the first one, the mouse in the second (seen through the card, because nobody
// opened it), the hanging sign, and the book.
//
//   node assets/plates/src/shop.mjs

import { Sheet, writeSheet, hatch, ell, arc, bez } from "./engrave.mjs";
import { mono } from "./lib.mjs";
import { p, LEN, DEPTH, SLAB, FRONT, P1, P2, BOOK, BELL, PANELS, LABEL, THINGS, FLOOR, front, labelAt } from "./shop-geo.mjs";
import { shut, open } from "./parcel.mjs";
import { bottle, keyboard, camera, backpack, mouse } from "./things.mjs";

const sh = new Sheet();
// ---------------------------------------------------------------- the counter
// the front, its panels, and the shade under the slab
const a = 16, b = LEN - 16;
sh.stroke("main", [p(a, 0, -SLAB), p(a, 0, -FRONT), p(b, 0, -FRONT), p(b, 0, -SLAB)]);
sh.stroke("main", [p(b, 0, -FRONT), p(b, DEPTH - 20, -FRONT), p(b, DEPTH - 20, -SLAB)]);
sh.add("det", hatch([p(b, 0, -SLAB), p(b, DEPTH - 20, -SLAB), p(b, DEPTH - 20, -FRONT), p(b, 0, -FRONT)], 7, -64), 1);
sh.add("det", Array.from({ length: 264 }, (_, i) => [p(a + 4 + i * 6, 0, -SLAB), p(a + 4 + i * 6, 0, -SLAB - 7 - 3 * Math.sin(i * 1.7))]), 1);
for (const [x0, x1] of PANELS) {
  const r = (d, w, l = "det") => sh.stroke(l, [p(x0 + d, 0, -44 - d), p(x1 - d, 0, -44 - d), p(x1 - d, 0, -FRONT + 10 + d), p(x0 + d, 0, -FRONT + 10 + d)], true, w);
  r(0, 2, "main"); r(7, 1.1);
  for (const [x, z, s, t] of [[x0, -44, 1, -1], [x1, -44, -1, -1], [x0, -FRONT + 10, 1, 1], [x1, -FRONT + 10, -1, 1]]) sh.add("det", [[p(x, 0, z), p(x + 7 * s, 0, z + 7 * t)]], 1.1);
}
// ---------------------------------------------------------------- the slab, over the front
const top = [p(0, 0, 0), p(LEN, 0, 0), p(LEN, DEPTH, 0), p(0, DEPTH, 0)];
sh.face([p(0, 0, -SLAB), p(LEN, 0, -SLAB), p(LEN, DEPTH, -SLAB), p(LEN, DEPTH, 0), p(0, DEPTH, 0), p(0, 0, 0)]);
sh.stroke("main", top, true);
for (const y of [34, 70, 108, 142]) sh.stroke("det", [p(8, y, 0), p(LEN - 8, y, 0)], false, 0.8);
// what stands on it throws a little shade to the right
for (const b of [P1, P2]) sh.add("det", hatch([p(b.X + b.W, b.Y, 0), p(b.X + b.W + 78, b.Y, 0), p(b.X + b.W + 58, b.Y + b.D, 0), p(b.X + b.W, b.Y + b.D, 0)], 5.5, 0), 1);
sh.add("det", hatch([p(BOOK.X + BOOK.W, BOOK.Y, 0), p(BOOK.X + BOOK.W + 34, BOOK.Y, 0), p(BOOK.X + BOOK.W + 26, BOOK.Y + BOOK.D, 0), p(BOOK.X + BOOK.W, BOOK.Y + BOOK.D, 0)], 5.5, 0), 1);
// the slab's edge and its end
sh.stroke("main", [p(0, 0, 0), p(0, 0, -SLAB), p(LEN, 0, -SLAB), p(LEN, 0, 0)]);
sh.stroke("det", [p(3, 0, -6), p(LEN - 3, 0, -6)]);
sh.stroke("main", [p(LEN, 0, -SLAB), p(LEN, DEPTH, -SLAB), p(LEN, DEPTH, 0)]);
sh.add("det", hatch([p(LEN, 0, 0), p(LEN, DEPTH, 0), p(LEN, DEPTH, -SLAB), p(LEN, 0, -SLAB)], 5, -64), 1);
const lbl = [];
["ORDER W5490111", "ORDER W7387996", "THE SHOP'S RECORD"].forEach((t, i) => {
  const [x, y] = labelAt(i), w = LABEL.w, h = LABEL.h, q = [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]];
  sh.face(q); sh.stroke("main", q, true, 2);
  for (const s of [-1, 1]) sh.stroke("det", ell(x + s * (w / 2 - 12), y, 3, 3), false, 1.3);
  lbl.push(mono(x + 1.5, y + 7.5, t, { anchor: "middle", size: 21.5, ls: 3, weight: 500 }));
});
// ---------------------------------------------------------------- the bell
{
  const [x, y] = p(BELL.X, BELL.Y, 0);
  const base = ell(x, y, 44, 13), dome = [...arc(x, y - 12, 35, Math.PI, Math.PI * 2, 3), ...ell(x, y - 12, 35, 10, 0, Math.PI, 3)];
  sh.face(ell(x, y, 44, 16)); sh.stroke("main", base); sh.stroke("main", [...ell(x, y + 5, 44, 13, 0, Math.PI)], false, 1.6);
  sh.face(dome); sh.stroke("main", dome, true);
  sh.add("det", [[...ell(x, y - 18, 33.5, 9.4, 0.1, Math.PI - 0.1, 3)], ...[0.62, 0.72, 0.82].map((k) => bez([x + 33 * k, y - 8], [x + 35 * k, y - 26], [x + 26 * k, y - 40], [x + 14 * k, y - 45]))], 1.1);
  const btn = [[x - 5, y - 47], [x - 5, y - 56], [x + 5, y - 56], [x + 5, y - 47]];
  sh.face(btn); sh.stroke("main", btn, true, 1.8);
}
// ---------------------------------------------------------------- the record: a closed book
{
  const { X, Y, W, D, H } = BOOK, t = 6;
  const A = p(X, Y, 0), B = p(X + W, Y, 0), C = p(X + W, Y, H), E = p(X, Y, H), F = p(X, Y + D, H), G = p(X + W, Y + D, H), I = p(X + W, Y + D, 0);
  sh.face([A, B, I, G, F, E]);
  sh.stroke("main", [E, C, G, F], true);
  const cover = (z) => [p(X, Y, z), p(X + W, Y, z), p(X + W, Y + D, z)];
  sh.stroke("main", cover(0)); sh.stroke("main", cover(t), false, 1.6); sh.stroke("main", cover(H - t), false, 1.6);
  sh.stroke("main", [E, A]); sh.stroke("main", [C, p(X + W, Y, H - t)]); sh.stroke("main", [p(X + W, Y, t), B]); sh.stroke("main", [G, p(X + W, Y + D, H - t)]); sh.stroke("main", [p(X + W, Y + D, t), I]);
  sh.add("det", Array.from({ length: 9 }, (_, i) => [p(X + 16, Y, t + 4 + i * 3.6), p(X + W - 4, Y, t + 4 + i * 3.6), p(X + W - 4, Y + D - 3, t + 4 + i * 3.6)]), 0.9);
  sh.add("det", [[p(X + 16, Y, 0), p(X + 16, Y, H), p(X + 16, Y + D, H)], [p(X + 22, Y, H), p(X + 22, Y + D, H)]], 1.2);
  sh.stroke("det", [p(X + 78, Y + 26, H), p(X + W - 56, Y + 26, H), p(X + W - 56, Y + D - 26, H), p(X + 78, Y + D - 26, H)], true, 1.4);
  for (const y of [42, 54, 66]) sh.stroke("det", [p(X + 96, Y + y, H), p(X + W - (y === 66 ? 120 : 76), Y + y, H)], false, 1.1);
}
// ---------------------------------------------------------------- the keyed parts, each in a sheet of its own
const part = (fn) => { const s = new Sheet(); fn(s); return s.out(); };
// the counter's back edge is hidden behind both parcels in either state
const bodies = [P1, P2].map((b) => [p(b.X, b.Y, 0), p(b.X + b.W, b.Y, 0), p(b.X + b.W, b.Y + b.D, 0), p(b.X + b.W, b.Y + b.D, b.H), p(b.X, b.Y + b.D, b.H), p(b.X, b.Y, b.H)]);
bodies.forEach((f) => sh.face(f));
const K = {};
const take = (o) => { for (const [k, items] of Object.entries(o)) K[k] = { w: 2.6, items }; };
take(part((s) => shut(s, "shut1", p, P1)));
take(part((s) => shut(s, "shut2", p, P2)));
// the things are drawn in one sheet with the box, so that the walls leave them room
take(part((s) => open(s, "open1", p, P1, 1, (t) => {
  bottle(t, "bottle", THINGS.bottle, FLOOR, 1.02);
  backpack(t, "backpack", THINGS.backpack, FLOOR, 1);
  keyboard(t, "keyboard", THINGS.keyboard, FLOOR, 1);
  camera(t, "camera", THINGS.camera, FLOOR, 1);
})));
// the mouse, through the card of the second parcel
const [fx, fy] = front(P2);
take(part((s) => mouse(s, "mouse", fx + 120, fy + 172, 0.98)));
// the sign
{
  const s = new Sheet(), x = 800, y = 246, w = 350, h = 122, q = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  for (const cx of [x + 46, x + w - 46]) {
    const links = [];
    for (let i = 0; i < 5; i++) links.push(ell(cx, 203 + i * 9.4, i % 2 ? 2.2 : 4.4, 6.6, 0, Math.PI * 2, 3));
    s.add("sign", links, 1.5);
  }
  s.face(q); s.stroke("sign", q, true);
  s.stroke("sign", [[x + 8, y + 8], [x + w - 8, y + 8], [x + w - 8, y + h - 8], [x + 8, y + h - 8]], true, 1.2);
  s.add("sign", [[x + 46, y + 4], [x + w - 46, y + 4]].map(([a, b]) => ell(a, b, 3.4, 3.4)), 1.5);
  take(s.out());
}
writeSheet("shop", "The counter of a made-up shop, with two parcels and a closed record", sh, { lbl, over: K });
