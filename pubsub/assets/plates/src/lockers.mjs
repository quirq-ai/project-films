// lockers: SEVEN DAYS. A left-luggage cabinet with a locker for each day; the kettle moves along it
// behind the windows, and after the seventh it is out. Keyed groups: kettle (inside, in a moving
// <g class="kx">), out (the kettle once it is out), chute, more (the days you can ask for), coins
// (one <g class="cn"> for each day with rent), free.
//
//   node assets/plates/src/lockers.mjs

import { Sheet, line, poly, rect, rrect, circ, arc, hatch, dashes, mono, disp, ital, r1 } from "./ink.mjs";
import { kettleArt } from "./kettle-art.mjs";
import { K7 as G, day } from "./lockers-geo.mjs";

const s = new Sheet("lockers", "Seven lockers, one for each day a message is kept");
Object.assign(s.w, { kettle: 2.4, out: 2.4, chute: 2.2, more: 2, coins: 2, free: 2 });
const { x, y, w, n, h, win, floor } = G, x1 = x + n * w;
s.add("con", line(110, floor, 1390, floor));

// ---------------------------------------------------------------- the cabinet
s.solid("main", rect(x, y, n * w, floor - y));
const side = poly([[x1, y], [x1 + 24, y - 11], [x1 + 24, floor], [x1, floor]], true);
s.solid("main", side); s.add("det", hatch(side, 7, -62));
s.add("main", poly([[x, y], [x + 24, y - 11], [x1 + 24, y - 11]]));
s.solid("main", rect(x - 10, y, n * w + 20, 14)); s.add("det", line(x - 5, y + 7, x1 + 5, y + 7));
s.add("main", line(x, y + h + 24, x1, y + h + 24));
s.solid("main", rect(x - 8, floor - 14, n * w + 16, 14));
s.add("det", hatch(rect(x + 12, y + h + 34, n * w - 24, floor - y - h - 58), 8, 90));
for (let i = 0; i < n; i++) {
  const a = x + i * w;
  s.add("main", rect(a + 8, y + 24, w - 16, h - 10), { w: 2 });
  s.add("det", rect(a + 13, y + 29, w - 26, h - 20));
  // number, window, handle, vents
  s.put(mono(a + w / 2, y + 60, `DAY ${i + 1}`, { a: "middle", size: 20, ls: 3, weight: 600 }));
  s.add("main", rect(a + win[0], y + win[1], win[2], win[3]), { w: 2.2 });
  s.add("det", [line(a + win[0] + 10, y + win[1] + 34, a + win[0] + 34, y + win[1] + 10), line(a + win[0] + 10, y + win[1] + 50, a + win[0] + 50, y + win[1] + 10)]);
  s.add("main", circ(a + w - 34, y + 234, 10), { w: 2 }); s.add("det", [circ(a + w - 34, y + 234, 4), line(a + w - 34, y + 238, a + w - 34, y + 244)]);
  s.add("det", [0, 1, 2, 3, 4].map((r) => line(a + 30, y + 262 + r * 11, a + w - 30, y + 262 + r * 11)));
  s.add("det", [rect(a + 4, y + 50, 8, 26), rect(a + 4, y + 250, 8, 26)]);
}

// ---------------------------------------------------------------- the kettle, behind the windows
const [kx, ky] = day(0);
s.put(`<defs><clipPath id="lockers-win"><path d="${Array.from({ length: n }, (_, i) => `M${x + i * w + win[0] + 2} ${y + win[1] + 2}h${win[2] - 4}v${win[3] - 4}h${-(win[2] - 4)}z`).join("")}"/></clipPath></defs><g clip-path="url(#lockers-win)"><g class="kx">${kettleArt(kx - 7, ky + 49, 0.54, { w: 2.4, dw: 1.1, fill: "kf" })}</g></g>`, "kettle");
// the chute at the end, and the kettle falling out of it
s.put(`<path class="sf" d="M${x1 + 24} ${y + 170}L${x1 + 24} ${y + 226}L${x1 + 92} ${y + 262}L${x1 + 92} ${y + 206}Z"/><path stroke-width="1.3" class="d2" d="M${x1 + 34} ${y + 186}L${x1 + 84} ${y + 212}M${x1 + 34} ${y + 202}L${x1 + 84} ${y + 228}"/>`, "chute");
s.put(`<g class="ko">${kettleArt(x1 + 122, y + 262, 0.56, { w: 2.4, dw: 1.1, fill: "kf" })}</g>`, "out");

// ---------------------------------------------------------------- the days you can ask for
const mx = x1 + 40, mw = 1376 - mx;
s.add("more", dashes(rect(mx, y, mw, floor - y), 12, 9));
s.add("more", [1, 2].flatMap((i) => dashes(line(mx + (mw / 3) * i, y, mx + (mw / 3) * i, floor), 12, 9)), { w: 1.4 });

// ---------------------------------------------------------------- the rent
const ry = 792;
s.put(`<rect class="sf" x="${x + 24}" y="${ry - 22}" width="${w - 48}" height="44" rx="8"/>${disp(x + w / 2, ry + 11, "free", { a: "middle", size: 34 })}`, "free");
s.put(Array.from({ length: n - 1 }, (_, i) => { const cx = x + (i + 1) * w + w / 2; return `<g class="cn"><circle class="af" cx="${cx}" cy="${ry}" r="32"/><circle class="a" cx="${cx}" cy="${ry}" r="25" stroke-width="1.4"/>${disp(cx, ry + 13, "$", { a: "middle", size: 38, cls: "ta" })}</g>`; }), "coins");
s.save();
