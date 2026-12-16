// The one stage of this film, in screen pixels: a hill town of twelve workshops on four terraces,
// seen from the side, and the sheet with the same twelve marks (the tool's map). Every frame takes
// its places from here, so a house, a path or a mark can never sit somewhere else in another frame.
// The plates are mounted at 0,0 and full size: a plate's numbers are the screen's numbers.
//
// Who uses whom is the lab's own shop (lab/make-shop.mjs), read from there and never typed.
import { PARTS } from "../../../lab/make-shop.mjs";
import { P } from "./lib.mjs";

/** Where the houses stand: the street of each terrace, from the foot to the top. */
export const STREET = [866, 706, 546, 386];
const at = (row, x, o = {}) => ({ row, x, w: 100, wall: 44, roof: 34, ...o });
export const HOUSE = {
  tax: at(0, 222, { w: 112, wall: 46, roof: 38, big: true }),
  money: at(0, 408),
  colors: at(0, 606),
  dates: at(0, 806),
  price: at(1, 390, { w: 116, wall: 46, roof: 38, big: true }),
  button: at(1, 618),
  calendar: at(1, 822),
  product: at(2, 400),
  cart: at(2, 562),
  receipt: at(2, 722),
  delivery: at(2, 882),
  shop: at(3, 700, { w: 148, wall: 66, roof: 42 }),
};
export const IDS = Object.keys(PARTS);
if (IDS.some((id) => !HOUSE[id]) || IDS.length !== 12) throw new Error("the town and the lab's shop do not have the same parts");
for (const [id, h] of Object.entries(HOUSE)) {
  h.id = id;
  h.y = STREET[h.row]; // the ground it stands on
  h.ridge = h.y - h.wall - h.roof;
}
/** What the tax reaches, worked out from the lists: the tax itself and everything above it. */
export const REACHED = IDS.filter(function up(id) { return id === "tax" || PARTS[id][0].some(up); });
export const OTHERS = IDS.filter((id) => !REACHED.includes(id));

/** Every path: from the part that is used, up to the part that uses it. s and e are small steps
 *  sideways, so that paths which share a house do not lie on top of each other. */
const STEP = {
  "tax>price": [16, -20], "money>price": [0, 18], "colors>button": [-8, 4], "colors>calendar": [22, -18], "dates>calendar": [16, 10],
  "price>product": [-22, -10], "price>cart": [2, -18], "price>receipt": [24, -18], "button>product": [-24, 22], "button>cart": [-2, 14],
  "button>delivery": [24, -18], "calendar>delivery": [12, 12], "dates>receipt": [-14, 12],
  "product>shop": [12, -48], "cart>shop": [6, -20], "receipt>shop": [0, 10], "delivery>shop": [-12, 42],
};
export const PATHS = IDS.flatMap((to) => PARTS[to][0].map((from) => ({ id: `${from}>${to}`, key: `${from}-${to}`, from, to })));
if (PATHS.length !== 17 || PATHS.some((p) => !STEP[p.id])) throw new Error("a path has no place");

/** The line of a path through a mapping m(x, y), from (x0, y0) up to (x1, y1). */
const climb = (m, x0, y0, x1, y1, a = 0.56, b = 0.56) => `C${P(...m(x0, y0 - (y0 - y1) * a))} ${P(...m(x1, y1 + (y0 - y1) * b))} ${P(...m(x1, y1))}`;
/** On the ground: it leaves behind the lower house's roof and ends at the upper house's street. */
export function lane(p) {
  const m = (x, y) => [x, y], f = HOUSE[p.from], t = HOUSE[p.to], [s, e] = STEP[p.id];
  const x0 = f.x + s, y0 = f.ridge + 16, x1 = t.x + e, y1 = t.y + 4;
  if (p.id === "dates>receipt") return `M${P(x0, y0)}${climb(m, x0, y0, 716, 704)}L716,646${climb(m, 716, 646, x1, y1)}`;
  return `M${P(x0, y0)}${climb(m, x0, y0, x1, y1)}`;
}

/** The sheet: the same marks in the same places, at about three quarters of the size. */
const Q = 0.77;
export const SHEET = { x: 1150, y: 300, w: 640, h: 566, s: Q, x0: 1150 + 52 - 200 * Q, y0: 300 + 140 - 386 * Q };
export const onSheet = (x, y) => [SHEET.x0 + x * SHEET.s, SHEET.y0 + y * SHEET.s];
export const MARK = { w: 88, h: 29, roof: 13 };
export function mark(id) {
  const h = HOUSE[id], [x, y] = onSheet(h.x, h.y), k = h.big ? 1.12 : 1;
  return { x, y, w: MARK.w * k, h: MARK.h * k, roof: MARK.roof * k, top: y - (MARK.h + MARK.roof) * k, big: !!h.big };
}
/** On the sheet: from the roof of the lower mark to the foot of the upper one. */
export function inked(p, dx = 0) {
  const m = (x, y) => [x, y], f = mark(p.from), t = mark(p.to), [s, e] = STEP[p.id], q = SHEET.s;
  const x0 = f.x + s * q + dx, y0 = f.y - f.h - f.roof * (1 - Math.min(1, Math.abs(s * q) / (f.w / 2))) - 2, x1 = t.x + e * q + dx, y1 = t.y + 4;
  if (p.id === "dates>receipt") {
    const [gx, g0] = onSheet(716, 704), [, g1] = onSheet(716, 646);
    return `M${P(x0, y0)}${climb(m, x0, y0, gx + dx, g0)}L${P(gx + dx, g1)}${climb(m, gx + dx, g1, x1, y1)}`;
  }
  return `M${P(x0, y0)}${climb(m, x0, y0, x1, y1)}`;
}

/** The price tag: one, large, always here. Its string goes to the lamp in the shop's window. */
export const TAG = { x: 786, y: 212, w: 328, h: 188, hole: [810, 306] };

// ---------------------------------------------------------------- the houses
// Each has its own walls, chimney, door and window, so that a house is known by its looks, too.
const KIND = {
  tax: { wall: "stone", tile: "slate", chim: 0.8, door: 0.2, win: 0.62, ww: 40, arch: true },
  money: { wall: "brick", tile: "scale", chim: 0.22, door: 0.76, win: 0.34, ww: 34 },
  colors: { wall: "plank", tile: "slate", chim: 0.78, door: 0.2, win: 0.6, ww: 42 },
  dates: { wall: "timber", tile: "scale", chim: 0.2, door: 0.78, win: 0.36, ww: 34 },
  price: { wall: "timber", tile: "scale", chim: 0.2, door: 0.8, win: 0.38, ww: 44 },
  button: { wall: "stone", tile: "slate", chim: 0.8, door: 0.22, win: 0.62, ww: 32, arch: true },
  calendar: { wall: "brick", tile: "slate", chim: 0.22, door: 0.78, win: 0.36, ww: 38 },
  product: { wall: "plank", tile: "scale", chim: 0.22, door: 0.8, win: 0.4, ww: 36 },
  cart: { wall: "brick", tile: "slate", chim: 0.78, door: 0.2, win: 0.62, ww: 36 },
  receipt: { wall: "timber", tile: "scale", chim: 0.78, door: 0.22, win: 0.64, ww: 32 },
  delivery: { wall: "stone", tile: "slate", chim: 0.2, door: 0.76, win: 0.34, ww: 36, arch: true },
  shop: { wall: "stone", tile: "scale", chim: 0.2, door: 0.17, win: 0.64, ww: 70, wh: 40 },
};
/** Where things are on a house, for the stage: chimney mouth, window, door, name board. */
export function parts(id) {
  const h = HOUSE[id], k = KIND[id], x0 = h.x - h.w / 2, top = h.y - h.wall;
  const ww = k.ww, wh = k.wh ?? 23, wx = x0 + h.w * k.win - ww / 2, wy = top + (k.wh ? 12 : 8);
  const dw = h.big ? 23 : 20, dh = h.row === 3 ? 48 : h.wall - 11, dx = x0 + h.w * k.door - dw / 2;
  const fs = h.big ? 23 : h.row === 3 ? 20 : 15.5, bw = id.length * fs * 0.6 + (h.big ? 18 : 14), bh = h.big ? 27 : h.row === 3 ? 25 : 20;
  return { h, k, x0, top, chimney: [x0 + h.w * k.chim, h.ridge - 17], win: [wx, wy, ww, wh], door: [dx, h.y - dh, dw, dh], board: [h.x - bw / 2, top - h.roof / 2 - bh / 2 + 0.5, bw, bh], fs };
}
