// shop: THE WHOLE PLACE, seen from the street. The shop with the kettle in its window (and the
// lamp, which is sold later), the server in the middle with a glass tube for each listener, and
// the three listeners. Pneumatic post joins them: along the ceiling from the shop, under the
// floor to the desks. Keyed groups: shop, kettle, up (the pipe from the shop), mid, b1 b2 b3 (the
// listeners, each with its own pipe).
//
//   node assets/plates/src/shop.mjs

import { Sheet, line, poly, rect, rrect, circ, arc, path_, hatch, ticks, writing, dashes, arrow, mono, disp, ital } from "./ink.mjs";
import { kettle, lamp, clock, tube, plaque, pipe, earth } from "./parts.mjs";
import { SHOP as G } from "./shop-geo.mjs";

const s = new Sheet("shop", "The shop, the server in the middle, and three listeners");
const { ground } = G;
Object.assign(s.w, { shopx: 1.2, midx: 1.2, up: 2.2, kettle: 2.6, b1: 2.2, b2: 2.2, b3: 2.2 });

// ---------------------------------------------------------------- floor and earth
s.add("con", line(110, ground, 1810, ground));
earth(s, 112, 1808, ground + 4, 880);

// ---------------------------------------------------------------- the pipes under the floor
const down = G.tubes.map((x, i) => [[x, ground - 4], [x, G.depth[i]], [G.risers[i], G.depth[i]], [G.risers[i], G.tray]]);
// the middle's own, drawn first so that what stands in front covers them
for (const i of [2, 1, 0]) {
  const pts = down[i];
  pipe(s, pts, 14, { m: `b${i + 1}`, d: `b${i + 1}`, bend: 12, wm: 2, collars: [[(pts[1][0] + pts[2][0]) / 2 - 60 + i * 40, pts[1][1]]] });
}

// ---------------------------------------------------------------- the pipe from the shop
pipe(s, [[G.up.x0, 360], [G.up.x0, G.up.y], [G.up.x1, G.up.y], [G.up.x1, 330]], 22, { m: "up", d: "up", bend: 20, collars: [[560, G.up.y], [730, G.up.y]] });

// ---------------------------------------------------------------- the shop
const sx = 122, sw = 396;
const front = rect(sx, 342, sw, ground - 342);
s.solid("shop", front);
// depth: the side wall in shade
const side = poly([[sx + sw, 342], [sx + sw + 26, 330], [sx + sw + 26, ground], [sx + sw, ground]], true);
s.solid("shop", side);
s.add("shopx", hatch(side, 7, -62));
s.add("shop", poly([[sx, 342], [sx + 26, 330], [sx + sw + 26, 330]]));
// cornice and sign
s.add("shop", rect(sx - 10, 342, sw + 20, 12)); s.add("shop", rect(sx + 18, 364, sw - 36, 52));
s.add("shopx", [line(sx - 6, 348, sx + sw + 6, 348), rect(sx + 24, 370, sw - 48, 40)]);
// the awning: stripes, every other one in tone, and a scalloped edge
const ax0 = sx - 14, ax1 = sx + sw + 14, n = 12, aw = (ax1 - ax0) / n;
const awn = poly([[sx + 10, 424], [sx + sw - 10, 424], [ax1, 474], [ax0, 474]], true);
s.cover(awn); s.add("shop", awn);
for (let i = 0; i <= n; i++) {
  const t = i / n, xt = sx + 10 + (sw - 20) * t, xb = ax0 + (ax1 - ax0) * t;
  if (i && i < n) s.add("shopx", line(xt, 424, xb, 474));
  if (i < n) {
    const a = arc(xb + aw / 2, 474, aw / 2, 15, Math.PI, 0);
    s.cover({ pts: a.pts }); s.add("shop", a, { w: 2 });
    if (i % 2 === 0) {
      const xt2 = sx + 10 + ((sw - 20) * (i + 1)) / n;
      s.add("shopx", hatch([[xt, 424], [xt2, 424], [xb + aw, 474], [xb, 474]], 5.5, 88));
      s.add("shopx", hatch(a.pts, 5.5, 88));
    }
  }
}
// the window, with the things for sale
const win = rect(sx + 22, 504, 242, 196);
s.solid("shop", win); s.add("shopx", rect(sx + 29, 511, 228, 182));
s.add("shop", line(sx + 22, 664, sx + 264, 664), { w: 1.8 });
s.add("shopx", [line(sx + 40, 540, sx + 66, 514), line(sx + 40, 560, sx + 86, 514), line(sx + 232, 650, sx + 254, 628)]);
s.add("shopx", hatch(rect(sx + 30, 668, 226, 25), 6, -45));
// panelling under the window
s.add("shopx", [rect(sx + 34, 716, 66, 66), rect(sx + 110, 716, 66, 66), rect(sx + 186, 716, 66, 66)]);
s.add("shopx", [rect(sx + 41, 723, 52, 52), rect(sx + 117, 723, 52, 52), rect(sx + 193, 723, 52, 52)]);
// the door
const door = rect(sx + 286, 504, 92, ground - 504);
s.solid("shop", door);
s.add("shopx", [rect(sx + 298, 518, 68, 156), line(sx + 332, 518, sx + 332, 674), line(sx + 298, 596, sx + 366, 596), rect(sx + 298, 690, 68, 92), rect(sx + 306, 698, 52, 76)]);
s.add("shop", circ(sx + 290 + 78, 682, 4.5), { w: 1.8 });
s.add("shop", rect(sx + 276, ground - 8, 112, 8), { w: 1.8 });
s.put(disp(sx + sw / 2, 405, "SHOP", { a: "middle", size: 40, ls: 12 }), "shop");
lamp(s, sx + 206, 664, 0.92, { m: "shop", d: "shopx", w: 1.8 });
kettle(s, G.kettle.x, G.kettle.y, G.kettle.s, { m: "kettle", d: "kettle", dw: 1.1, w: 2.4 });

// ---------------------------------------------------------------- the server in the middle
const mx = G.mid.x, mw = G.mid.w, my = G.mid.y;
const body = rect(mx, my, mw, ground - my);
s.solid("mid", body);
const mside = poly([[mx + mw, my], [mx + mw + 24, my - 11], [mx + mw + 24, ground], [mx + mw, ground]], true);
s.solid("mid", mside); s.add("midx", hatch(mside, 7, -62));
s.add("mid", poly([[mx, my], [mx + 24, my - 11], [mx + mw + 24, my - 11]]));
s.solid("mid", rect(mx - 8, my, mw + 16, 12));
s.add("midx", line(mx - 4, my + 6, mx + mw + 4, my + 6));
plaque(s, mx + mw / 2, my + 48, mw - 40, 54, { m: "mid", d: "midx" });
// the glass: a dark panel behind three tubes
const pane = rect(mx + 22, my + 92, mw - 44, 262);
s.add("mid", pane); s.add("midx", hatch(pane, 7, 90));
for (const x of G.tubes) tube(s, x, my + 116, my + 336, 74, { m: "mid", d: "midx", collar: 13, lip: 8 });
// the base: louvres, feet
s.add("mid", line(mx, my + 372, mx + mw, my + 372));
s.add("midx", Array.from({ length: 5 }, (_, i) => line(mx + 34, my + 388 + i * 10, mx + mw - 34, my + 388 + i * 10)));
s.add("midx", [circ(mx + 16, my + 386, 3.5), circ(mx + mw - 16, my + 386, 3.5), circ(mx + 16, my + 426, 3.5), circ(mx + mw - 16, my + 426, 3.5)]);
s.solid("mid", rect(mx - 10, ground - 14, mw + 20, 14));

// ---------------------------------------------------------------- the three listeners
const signs = ["RECEIPT", "BOX", "REPORT"];
G.booths.forEach((bx, i) => {
  const K = `b${i + 1}`, w = G.bw, x0 = bx - w / 2, y0 = G.by;
  // a hood with its sign, two posts and a counter
  const hood = poly([[x0 - 6, y0 + 46], [x0 + 8, y0], [x0 + w - 8, y0], [x0 + w + 6, y0 + 46]], true);
  s.solid(K, hood); s.add(K, line(x0 - 6, y0 + 40, x0 + w + 6, y0 + 40), { w: 1.2 });
  s.put(mono(bx, y0 + 29, signs[i], { a: "middle", size: 17, ls: 3, weight: 600 }), K);
  s.add(K, [line(x0, y0 + 46, x0, ground), line(x0 + w, y0 + 46, x0 + w, ground)]);
  s.add(K, [line(x0 + 5, y0 + 46, x0 + 5, ground), line(x0 + w - 5, y0 + 46, x0 + w - 5, ground)], { w: 1.2 });
  const top = 706;
  s.solid(K, rect(x0 - 4, top, w + 8, 10));
  s.add(K, [rect(x0 + 14, top + 22, w - 28, 62)], { w: 1.2 });
  s.add(K, hatch(rect(x0 + 14, top + 22, w - 28, 62), 8, -45, { from: 0.5 }), { w: 1.1 });
  // the mouth of the pipe, on the counter
  const tx = G.risers[i];
  s.solid(K, poly([[tx - 7, top], [tx - 14, top - 18], [tx + 14, top - 18], [tx + 7, top]], true), { w: 2 });
  const ox = bx + [20, 12, 10][i], oy = top;
  if (i === 0) { // an envelope, with the receipt in it
    const e = rect(ox - 42, oy - 58, 92, 58);
    s.add(K, poly([[ox - 30, oy - 58], [ox - 30, oy - 104], [ox + 38, oy - 104], [ox + 38, oy - 58]]), { w: 2 });
    s.add(K, writing(ox - 22, oy - 92, 50, 3, 11, 4), { w: 1.3 });
    s.solid(K, e, { w: 2.2 });
    s.add(K, poly([[ox - 42, oy - 58], [ox + 4, oy - 24], [ox + 50, oy - 58]]), { w: 1.8 });
  } else if (i === 1) { // a box, taped
    s.solid(K, rect(ox - 42, oy - 70, 88, 70), { w: 2.2 });
    s.solid(K, poly([[ox - 42, oy - 70], [ox - 26, oy - 88], [ox + 62, oy - 88], [ox + 46, oy - 70]], true), { w: 2 });
    const r = poly([[ox + 46, oy - 70], [ox + 62, oy - 88], [ox + 62, oy - 16], [ox + 46, oy]], true);
    s.solid(K, r, { w: 2 }); s.add(K, hatch(r, 6, -60), { w: 1.1 });
    s.add(K, [line(ox - 8, oy - 70, ox + 8, oy - 88), line(ox + 4, oy - 70, ox + 20, oy - 88), line(ox - 8, oy - 70, ox - 8, oy - 44), line(ox + 4, oy - 70, ox + 4, oy - 44), line(ox - 8, oy - 44, ox + 4, oy - 44)], { w: 1.4 });
  } else { // the report, on a stand, and its lamp
    const pg = poly([[ox - 18, oy - 2], [ox - 8, oy - 106], [ox + 60, oy - 106], [ox + 50, oy - 2]], true);
    s.solid(K, pg, { w: 2.2 });
    for (let r = 0; r < 7; r++) s.add(K, line(ox - 2 - r * 1.1, oy - 88 + r * 12, ox + 46 - r * 1.1 - (r === 6 ? 26 : 0), oy - 88 + r * 12), { w: 1.3 });
  }
});
s.save();
