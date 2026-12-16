// rack: A SMALL PILE, THEN DROP THE REST. One house up close, at night, with a rack of 32 places for
// a neighbour that is slow. Keyed groups: sky, win (the lit window), cards (one <g class="cd">
// each), fall (what does not fit, one <g class="fa"> each, the kettle among them). The score board
// is drawn in the scene.
//
//   node assets/plates/src/rack.mjs

import { Sheet, line, poly, rect, rrect, circ, arc, hatch, path_, rand, mono, disp, r1 } from "./ink.mjs";
import { kettleArt } from "./kettle-art.mjs";
import { R, slot } from "./rack-geo.mjs";

const s = new Sheet("rack", "One computer's rack of 32 places for a slow neighbour");
Object.assign(s.w, { sky: 1.6, win: 2.2, cards: 1.8, fall: 2 });
const G = R.ground;
s.add("con", poly(Array.from({ length: 64 }, (_, i) => [110 + i * 20.2, G + 2.5 * Math.sin(i / 4)])), { w: 1.4 });
s.add("con", poly(Array.from({ length: 64 }, (_, i) => [110 + i * 20.2, 700 + 12 * Math.sin(i / 9 + 1)])), { w: 1.2 });
s.put(Array.from({ length: 18 }, (_, i) => { const x = r1(120 + rand(i, 21) * 1260), y = r1(206 + rand(i, 22) * 60); if ((x > 596 && x < 960) || x > 1150) return ""; return rand(i, 23) < 0.4 ? `<path d="M${r1(x - 5)} ${y}H${r1(x + 5)}M${x} ${r1(y - 5)}V${r1(y + 5)}"/>` : `<circle cx="${x}" cy="${y}" r="${r1(1 + rand(i, 24))}"/>`; }), "sky");

// ---------------------------------------------------------------- the house
const hx = 150, hw = 390, ht = 512, ap = 296;
s.solid("main", poly([[hx, G], [hx, ht], [hx + hw / 2, ap], [hx + hw, ht], [hx + hw, G]], true));
s.add("det", Array.from({ length: 26 }, (_, i) => { const y = ht + 14 + i * 13; return line(hx + 8, y, hx + hw - 8, y); }), { w: 0.9 });
const roof = poly([[hx - 36, ht + 30], [hx + hw / 2, ap - 18], [hx + hw + 36, ht + 30], [hx + hw + 18, ht + 48], [hx + hw / 2, ap + 22], [hx - 18, ht + 48]], true);
s.solid("main", roof);
s.add("det", hatch(roof, 8, 90));
const ch = poly([[hx + 292, 376], [hx + 292, 268], [hx + 340, 268], [hx + 340, 424]], true);
s.solid("main", ch); s.solid("main", rect(hx + 284, 258, 64, 14)); s.add("det", hatch(ch, 10, 0)); 
// the window, with its computer, lit
const wx = hx + 62, wy = 566, ww = 190, wh = 152;
s.solid("main", rect(wx - 10, wy - 10, ww + 20, wh + 20)); s.add("main", rect(wx, wy, ww, wh), { w: 1.8 });
s.add("main", rect(wx - 22, wy + wh + 10, ww + 44, 12), { w: 2 });
s.put(`<path class="lf2" stroke="none" d="M${wx + 2} ${wy + 2}H${wx + ww - 2}V${wy + wh - 2}H${wx + 2}Z"/><path class="bf" d="M${wx + 38} ${wy + 26}H${wx + 152}V${wy + 104}H${wx + 38}Z"/><path class="a" stroke-width="1.8" d="M${wx + 50} ${wy + 44}H${wx + 118}M${wx + 50} ${wy + 58}H${wx + 134}M${wx + 50} ${wy + 72}H${wx + 100}M${wx + 50} ${wy + 86}H${wx + 124}"/><path class="bf" d="M${wx + 82} ${wy + 104}V${wy + 120}H${wx + 60}V${wy + 130}H${wx + 130}V${wy + 120}H${wx + 108}V${wy + 104}"/>`, "win");
// the door
const dx = hx + 292;
s.solid("main", rect(dx, 668, 76, G - 668)); s.add("det", [rect(dx + 10, 680, 56, 70), rect(dx + 10, 762, 56, 78)]); s.add("main", circ(dx + 64, 758, 3.5), { w: 1.8 });

// ---------------------------------------------------------------- the rack
const { x, y, cw, ch: h, cols, rows } = R, W = cols * cw, H = rows * h;
for (const px of [x + 40, x + W - 58]) { s.solid("main", rect(px, y + H, 18, G - y - H)); s.add("det", [line(px + 6, y + H + 4, px + 6, G - 2), line(px + 12, y + H + 4, px + 12, G - 2)]); }
s.solid("main", rect(x - 14, y - 14, W + 28, H + 28));
s.solid("main", rect(x, y, W, H), { w: 1.8 });
const sd = poly([[x + W + 14, y - 14], [x + W + 30, y - 22], [x + W + 30, y + H + 6], [x + W + 14, y + H + 14]], true);
s.solid("main", sd); s.add("det", hatch(sd, 6, -62)); s.add("main", poly([[x - 14, y - 14], [x + 2, y - 22], [x + W + 30, y - 22]]));
s.add("main", [...Array.from({ length: cols - 1 }, (_, i) => line(x + (i + 1) * cw, y, x + (i + 1) * cw, y + H)), ...Array.from({ length: rows - 1 }, (_, i) => line(x, y + (i + 1) * h, x + W, y + (i + 1) * h))], { w: 1.8 });
s.add("det", Array.from({ length: cols * rows }, (_, i) => { const a = x + (i % cols) * cw, b = y + Math.floor(i / cols) * h; return [line(a + 6, b + 4, a + 6, b + h - 6), line(a + 10, b + 4, a + 10, b + h - 10)]; }));
s.put(Array.from({ length: cols * rows }, (_, i) => { const [a, b] = slot(i), t = (rand(i, 3) - 0.5) * 5; return `<g class="cd"><path class="sf" transform="rotate(${r1(t)} ${a} ${b})" d="M${a - 27} ${b - 17}H${a + 27}V${b + 27}H${a - 27}Z"/><path transform="rotate(${r1(t)} ${a} ${b})" stroke-width="1.3" d="M${a - 18} ${b - 5}H${a + 18}M${a - 18} ${b + 5}H${a + 10}M${a - 18} ${b + 15}H${a + 14}"/></g>`; }), "cards");

// ---------------------------------------------------------------- what does not fit, on the grass
const fallen = [[716, 846, -9], [774, 850, 6], [748, 806, 13], [1008, 848, -5]];
s.put(fallen.map(([a, b, t]) => `<g class="fa"><g transform="rotate(${t} ${a} ${b})"><path class="sf" d="M${a - 27} ${b - 34}H${a + 27}V${b + 8}H${a - 27}Z"/><path stroke-width="1.3" d="M${a - 18} ${b - 23}H${a + 18}M${a - 18} ${b - 13}H${a + 10}M${a - 18} ${b - 3}H${a + 14}"/></g></g>`).concat(`<g class="fa kf1"><g transform="rotate(-13 884 800)"><path class="sf" d="M812 722H956V852H812Z"/>${kettleArt(878, 838, 0.72, { w: 2.4, dw: 1.1, fill: "kf" })}</g></g>`), "fall");
s.save();
