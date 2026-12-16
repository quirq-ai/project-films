// desk: THE DESK, in the same office. A window on the street at the left, four shelves at the right,
// the desk along the bottom. Keyed groups: street, rain, out (the owner outside, under her
// umbrella, between the houses and the window's bars), bars (the window's frame, in front of her),
// cal (the calendar, which 13 takes off the wall to make room for the scales).
// What moves (the cards, the hands, the umbrella on shelf 3) is drawn by the scenes.
//
//   node assets/plates/src/desk.mjs

import { Art, Sheet, line, poly, rect, rrect, circ, hatch, path_, rand, mono, disp } from "./ink.mjs";
import { houses, lamp, rain } from "./street.mjs";
import { G } from "./desk-geo.mjs";
import * as P from "./parts.mjs";

const s = new Sheet("desk", "The desk, the window and the shelves");
Object.assign(s.w, { street: 1.5, rain: 1.2, out: 2.2, bars: 2.4, cal: 2 });
const [wx, wy, ww, wh] = G.win;

// ---------------------------------------------------------------- the wall behind
s.add("con", [line(62, 640, G.sh.x - 14, 640), line(62, 648, G.sh.x - 14, 648)]);
s.add("con", Array.from({ length: 26 }, (_, i) => line(84 + i * 50, 648, 84 + i * 50, G.top)).filter((l) => l.pts[0][0] < G.sh.x - 20));

// ---------------------------------------------------------------- a calendar: the day in the record
{
  const [x, y, w, h] = G.cal, a = new Art();
  a.add("d2", [line(x + 4, y + h + 4, x + w + 4, y + h + 4), line(x + w + 4, y + 6, x + w + 4, y + h + 4)], { w: 1.2 });
  a.add("bf", rect(x, y, w, h), { w: 2 });
  a.add("o", line(x, y + 34, x + w, y + 34), { w: 1.6 });
  a.add("d2", hatch(rect(x, y, w, 34), 5, -50), { w: 1.2 });
  a.add("bf", [circ(x + 28, y - 1, 5), circ(x + w - 28, y - 1, 5)], { w: 1.6 });
  s.put(a.svg() + disp(x + w / 2, y + 106, "16", { a: "middle", size: 78 }) + mono(x + w / 2, y + 134, "DECEMBER", { a: "middle", size: 15, ls: 2, weight: 500 }), "cal");
}

// ---------------------------------------------------------------- the shelves
{
  const { x, w, rows, h } = G.sh;
  s.add("main", [line(x, rows[0] - h + 4, x, G.top), line(x + 10, rows[0] - h + 4, x + 10, G.top), line(x + w, rows[0] - h + 4, x + w, G.top), line(x + w - 10, rows[0] - h + 4, x + w - 10, G.top)], { w: 2 });
  s.add("main", rect(x - 8, rows[0] - h - 4, w + 16, 8), { w: 2 });
  rows.forEach((y, i) => {
    if (i < 3) { s.add("main", [line(x + 10, y, x + w - 10, y), line(x + 10, y + 8, x + w - 10, y + 8)], { w: 2 }); s.add("det", line(x + 14, y + 13, x + w - 14, y + 13)); }
    s.add("det", hatch(rect(x + w - 34, y - h + 16, 24, h - 24), 7, -45), { w: 0.9 });
  });
  const on = (i) => rows[i] - 1;
  P.hat(s, x + 118, on(0), 1.02); P.books(s, x + 226, on(0), 1.15); P.bottle(s, x + 322, on(0), 1.08);
  P.bear(s, x + 112, on(1), 1.08); P.bag(s, x + 238, on(1), 1.12); P.glove(s, x + 348, on(1), 1.02);
  P.skateboard(s, x + 142, on(3) - 3, 1.12); P.scarf(s, x + 306, on(3) - 3, 1.2);
  rows.forEach((y, i) => { s.solid("main", rrect(x + 20, y - h + 22, 30, 34, 4), { w: 1.6 }); s.put(mono(x + 35, y - h + 46, i + 1, { a: "middle", size: 20, weight: 600 }), "lbl"); });
}

// ---------------------------------------------------------------- the desk
s.add("main", [line(62, G.top, 1857, G.top), line(62, G.face, 1857, G.face), line(62, G.base, 1857, G.base)], { w: 2.4 });
s.add("det", [line(62, G.top + 5, 1857, G.top + 5), line(62, G.base - 7, 1857, G.base - 7)]);

// ---------------------------------------------------------------- the window
s.put(`<defs><clipPath id="dw"><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}"/></clipPath></defs>`, "street");
s.put(`<g clip-path="url(#dw)">${houses(wx - 60, wy + wh - 34, 7, 1.22, 9)}${lamp(wx + 78, wy + wh - 8, 1.5)}<path stroke-width="1.6" d="M${wx} ${wy + wh - 32}H${wx + ww}M${wx} ${wy + wh - 18}H${wx + ww}"/></g>`, "street");
s.put(`<g clip-path="url(#dw)"><g class="fall">${rain(wx - 10, wy, ww + 20, wh, 230, 8)}</g></g>`, "rain");
{
  // the owner, walking away under it
  const a = new Art(), x = wx + ww * 0.6, y = wy + wh - 148, k = 0.86;
  const q = (d, o) => path_(d, { x: x - 18, y: y + 8, s: k, ...o });
  a.add("bf", q("M-18 92L-18 150L-28 156L-4 156L-4 92ZM6 92L6 150L-2 156L22 156L20 92Z"), { w: 1.8 });
  a.add("bf", q("M-24 -44C-34 -40 -36 -20 -38 10C-42 50 -46 80 -48 104C-20 114 26 114 50 104C46 70 42 30 36 -8C34 -30 32 -40 22 -44C8 -50 -10 -50 -24 -44Z"), { w: 2.2 });
  a.add("d2", q("M0 -46L2 108M-30 30C-20 34 -10 34 0 32M2 32C14 34 28 32 38 28M-22 -36C-26 -10 -28 10 -30 34"), { w: 1.2 });
  a.add("bf", q("M16 -38C30 -34 40 -18 34 -4C30 6 22 4 18 -2L10 -14"), { w: 2 });
  // her head, seen from behind: hair, a bun, a collar
  a.add("bf", q("M-6 -44L-5 -56L9 -56L10 -44Z"), { w: 1.8 });
  a.add("bf", [circ(x - 16.5, y - 52, 15.5, 17.5)], { w: 2 });
  a.add("bf", [circ(x - 16.5, y - 70, 7.5, 6)], { w: 1.8 });
  a.add("d2", q("M-12 -72C-8 -60 -6 -58 -4 -54M15 -72C12 -62 10 -58 8 -54M2 -84L2 -58M-24 -42C-14 -36 14 -36 24 -42"), { w: 1.1 });
  const t = new Art();
  P.open(t, x, y - 8, 0.66, { m: "a", d: "a", f: "kf", f2: "af", w: 2.2, dw: 1.2 });
  s.put(`<g clip-path="url(#dw)"><g class="walk">${a.svg()}${t.svg()}</g></g>`, "out");
}
{
  const a = new Art(), m = 14;
  a.raw(`<path class="bf" fill-rule="evenodd" d="M${wx - m} ${wy - m}H${wx + ww + m}V${wy + wh + m}H${wx - m}ZM${wx} ${wy}V${wy + wh}H${wx + ww}V${wy}Z"/>`);
  for (const x of [wx + ww / 3, wx + (2 * ww) / 3]) a.add("bf", rect(x - 3.5, wy, 7, wh), { w: 1.7 });
  a.add("bf", rect(wx, wy + wh * 0.34, ww, 7), { w: 1.7 });
  a.add("d2", [rect(wx - m + 5, wy - m + 5, ww + 2 * m - 10, wh + 2 * m - 10)], { w: 1.1 });
  a.add("bf", rect(wx - m - 16, wy + wh + m, ww + 2 * m + 32, 12), { w: 2 });
  a.add("d2", line(wx - m - 8, wy + wh + m + 5, wx + ww + m + 8, wy + wh + m + 5), { w: 1.1 });
  s.put(a.svg(), "bars");
}
s.save();
