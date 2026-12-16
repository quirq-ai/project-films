// The one stage of this film, in screen pixels: a square with ten shops round it, seen from above its
// open side, and a round hut in the middle with a lens on its roof. Every frame from 04 to 15 takes
// its places from here, so a shop can never stand somewhere else in another frame.
//
// The world: X runs along the right row of shops, Y along the left one, Z is up. The back corner of
// the square is at (0, 0). A shop's own measures are u (along its front, left to right as you face
// it), v (up) and o (out of the wall, towards the square).
import { r1 } from "./lib.mjs";

export const CX = 960, CY = 368, M = 0.36, SIDE = 750;
/** World to screen. */
export const at = (X, Y, Z = 0) => [CX + X - Y, CY + M * (X + Y) - Z];
export const pt = (p) => `${r1(p[0])},${r1(p[1])}`;
/** A path through points: M L L ... Z */
export const poly = (ps, close = true) => ps.map((p, i) => (i ? "L" : "M") + pt(p)).join("") + (close ? "Z" : "");

/** Where each shop stands: its row, where its front begins on the row, how wide and how high it is. */
export const DEPTH = 96;
const row = (side, list) => {
  let a = 30;
  return list.map(([name, w, h]) => { const s = { name, side, a, w, h }; a += w; return s; });
};
// from the corner outwards; read from left to right on the screen they are in the order of the alphabet
const LEFT = row("left", [["florist", 140, 112], ["cinema", 150, 138], ["bookshop", 142, 118], ["bike-repair", 146, 104], ["bakery", 142, 112]]);
const RIGHT = row("right", [["library", 154, 112], ["post-office", 142, 124], ["school", 142, 110], ["tailor", 134, 128], ["tea-shop", 148, 112]]);
export const SHOPS = [...LEFT, ...RIGHT];
export const shop = (name) => SHOPS.find((s) => s.name === name);

/** A point of a shop, from its own measures to the screen. */
export const on = (s) => (s.side === "right" ? (u, v, o = 0) => at(s.a + u, o, v) : (u, v, o = 0) => at(o, s.a + s.w - u, v));
/** A house outside the square, behind the left row, where the light of the lens never falls (frame 14). */
export const AWAY = { name: "away", w: 112, h: 66, depth: 62, X: -300, Y: 382 };
export const onAway = (u, v, o = 0) => at(AWAY.X + o, AWAY.Y + AWAY.w - u, v);
/** The same shop looked at straight on (frame 02): scale k, its left foot at x, y. */
export const facing = (s, x, y, k = 1) => (u, v, o = 0) => [x + k * (u - 0.28 * o), y - k * (v - 0.3 * o)];

// ---------------------------------------------------------------- the hut
export const HUT = { X: SIDE / 2, Y: SIDE / 2, R: 62, h: 92, eave: 76, top: 150, lens: 186, barrel: 21 };
/** A point of the hut: an angle in the world (0 along X, 90 along Y), a radius and a height. */
export const hutAt = (deg, r, z) => at(HUT.X + r * Math.cos((deg * Math.PI) / 180), HUT.Y + r * Math.sin((deg * Math.PI) / 180), z);
/** A level circle round the hut, as a path (its ellipse on the screen). from and to in world degrees. */
export function ring(r, z, from = 0, to = 360, n = 48) {
  const ps = [];
  for (let i = 0; i <= n; i++) ps.push(hutAt(from + ((to - from) * i) / n, r, z));
  return poly(ps, to - from >= 360);
}
export const LENS = at(HUT.X, HUT.Y, HUT.lens);

/** The angle of the lens that looks at the middle of a shop's front, in world degrees (135 to 315). */
export function bearing(s) {
  const c = s.a + s.w / 2, [x, y] = s.side === "right" ? [c, 0] : [0, c];
  const d = (Math.atan2(y - HUT.Y, x - HUT.X) * 180) / Math.PI;
  return (d + 360) % 360;
}
/** The shops in the order the turning lens passes them: from the far left round to the far right. */
export const ORDER = [...SHOPS].sort((a, b) => bearing(a) - bearing(b)).map((s) => s.name);
