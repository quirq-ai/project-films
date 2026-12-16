// Plate "home": a desk at home at night, a shelf with nothing on it yet, the file and the open code
// that anyone can copy, and Chrome's own shelf (frame 16).
//
//   node assets/plates/src/home.mjs

import { rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { flat } from "./pen.mjs";
import { code, hatch, jar, laptop, list } from "./parts.mjs";
import { BULB, COPY, H16, LAP, ORIG, REPO, TABLE, WALL } from "./home-geo.mjs";

const q = flat(0, 0, 1), group = (p, w = 1.4) => [...p.main, `<g stroke-width="${w}">${p.det.join("")}</g>`];

// a window, and the moon in it
const wx = 150, wy = 222, ww = 236, wh = 226, star = (x, y, r) => q.poly([[x - r, y], [x + r, y]]) + q.poly([[x, y - r], [x, y + r]]);
const pane = [
  q.el(q.box(wx, wy, ww, wh, 3), { k: "surf" }), q.el(q.box(wx + 12, wy + 12, ww - 24, wh - 24), { k: "paper" }),
  q.el(q.d("M", [wx + 178, wy + 42], "C", [wx + 150, wy + 40], [wx + 144, wy + 82], [wx + 176, wy + 88], "C", [wx + 158, wy + 78], [wx + 160, wy + 52], [wx + 178, wy + 42], "Z"), { k: "surf" }),
  q.el(star(wx + 44, wy + 46, 4.5) + star(wx + 86, wy + 78, 3.5) + star(wx + 58, wy + 140, 3.5) + star(wx + 168, wy + 150, 4.5) + star(wx + 206, wy + 176, 3), { w: 1.6 }),
  q.el(q.poly([[wx + ww / 2 - 4, wy + 12], [wx + ww / 2 - 4, wy + wh - 12]]) + q.poly([[wx + ww / 2 + 4, wy + 12], [wx + ww / 2 + 4, wy + wh - 12]]) + q.poly([[wx + 12, wy + wh / 2 - 4], [wx + ww - 12, wy + wh / 2 - 4]]) + q.poly([[wx + 12, wy + wh / 2 + 4], [wx + ww - 12, wy + wh / 2 + 4]]), { w: 1.4 }),
  q.el(q.box(wx - 14, wy + wh, ww + 28, 12, 2), { k: "surf" }),
];

// the desk and its lamp
let grain = "";
for (let i = 0; i < 17; i++) grain += q.poly([[TABLE.x + 16 + i * 52 + 10 * rand(i, 1), TABLE.y + 5 + 5 * rand(i, 2)], [TABLE.x + 40 + i * 52 + 12 * rand(i, 3), TABLE.y + 5 + 5 * rand(i, 2)]]);
const table = [
  q.el(q.poly([[TABLE.x + 60, TABLE.y + 14], [TABLE.x + 76, TABLE.y + 14], [TABLE.x + 70, TABLE.y + 62], [TABLE.x + 60, TABLE.y + 62]], true), { k: "surf" }),
  q.el(q.poly([[TABLE.x + TABLE.w - 76, TABLE.y + 14], [TABLE.x + TABLE.w - 60, TABLE.y + 14], [TABLE.x + TABLE.w - 60, TABLE.y + 62], [TABLE.x + TABLE.w - 70, TABLE.y + 62]], true), { k: "surf" }),
  q.el(q.box(TABLE.x, TABLE.y, TABLE.w, 16, 3), { k: "surf" }), q.el(grain, { w: 1.1 }),
];
const n = 0.7071, wide = 41, near = 14, from = [BULB.x - 44 * n - 6, BULB.y - 44 * n - 6];
const lamp = [
  q.el(q.box(158, TABLE.y - 14, 98, 14, 7), { k: "surf" }),
  q.el(q.poly([[207, TABLE.y - 14], [164, 664]]) + q.poly([[213, TABLE.y - 14], [170, 662]])),
  q.el(q.poly([[164, 660], [from[0] - 4, from[1] + 2]]) + q.poly([[170, 664], [from[0] + 2, from[1] + 8]])),
  q.el(q.ring(167, 662, 7), { k: "surf" }),
  q.el(q.ring(BULB.x + 4, BULB.y + 4, 17), { k: "surf" }),
  q.el(q.d("M", [from[0] - near * n, from[1] + near * n], "L", [BULB.x - wide * n, BULB.y + wide * n], "L", [BULB.x + wide * n, BULB.y - wide * n], "L", [from[0] + near * n, from[1] - near * n], "C", [from[0] - 4, from[1] - 18], [from[0] - 18, from[1] - 4], [from[0] - near * n, from[1] + near * n], "Z"), { k: "surf" }),
  q.el([0.25, 0.5, 0.75].map((u) => { const r = near + (wide - near) * u, cx = from[0] + (BULB.x - from[0]) * u, cy = from[1] + (BULB.y - from[1]) * u; return q.poly([[cx + r * n * 0.2, cy - r * n * 0.2], [cx + r * n, cy - r * n]]); }).join(""), { w: 1.3 }),
];
const rays = [];
for (let i = 0; i < 13; i++) {
  const a = ((6 + i * 6.9) * Math.PI) / 180, r0 = 46 + 10 * (i % 2), r1 = 150 + 90 * rand(i, 4);
  const end = Math.min(r1, (TABLE.y - 8 - BULB.y) / Math.max(0.05, Math.sin(a)));
  if (end > r0 + 20) rays.push(q.el(q.poly([[BULB.x + r0 * Math.cos(a), BULB.y + r0 * Math.sin(a)], [BULB.x + end * Math.cos(a), BULB.y + end * Math.sin(a)]])));
}
const glow = q.el(q.poly([[BULB.x - wide * n, BULB.y + wide * n], [BULB.x - 60, TABLE.y], [TABLE.x + TABLE.w - 30, TABLE.y], [BULB.x + wide * n, BULB.y - wide * n]], true), { k: "light", x: 'stroke="none"' });

// a shelf of one's own: places, and nothing on them
const wl = WALL, wall = [], holes = [];
for (const r of [0, 1]) {
  const y = wl.y + (r + 1) * wl.py;
  wall.push(q.el(q.box(wl.x - 8, y, wl.cols * wl.px + 16, 11, 2), { k: "surf" }));
  for (const u of [wl.x + 20, wl.x + wl.cols * wl.px - 20]) wall.push(q.el(q.d("M", [u - 7, y + 11], "L", [u + 7, y + 11], "L", [u, y + 27], "Z"), { k: "surf", w: 1.5 }));
  for (let c = 0; c < wl.cols; c++) {
    const j = jar(flat(wl.x + c * wl.px + (wl.px - wl.w) / 2, y - wl.h, 1), wl.w, wl.h, { full: 0, label: false });
    holes.push(`<g class="h">${j.main.map((s) => s.replace('class="surf"', 'class="gone"')).join("")}</g>`);
  }
}

// the file, and the code that it points to; the blue line is PDFium's, and so is the blue code
const orig = list(q, ORIG, 17, 11);
const X1 = ORIG.x + ORIG.w - 6;
const wire = (v, [x, y]) => q.el(q.d("M", [X1 + 4, v], "C", [X1 + 44, v], [x - 50, y + 52], [x - 8, y + 52]));
const wires = [wire(orig.hot - 102, REPO[0]), wire(orig.hot, REPO[3])];
const repo = REPO.map(([x, y], i) => `<g class="r${i === 3 ? " blue" : ""}">${group(code(flat(x, y, 0.92)), 1.2).join("")}</g>`);
const chrome = hatch(q, H16, { seed: 1, mine: -1 });

writePlate("home", "A desk at home, at night", {});
appendKeyed("home", {
  glow: { w: 0, items: [glow] },
  pane: { w: 2, items: pane },
  wall: { w: 2, items: wall },
  holes: { w: 2, items: holes },
  table: { w: 2.2, items: table },
  rays: { w: 1.4, items: rays },
  lamp: { w: 2.2, items: lamp },
  laptop: { w: 2.4, items: group(laptop(flat(LAP.x, LAP.y, LAP.s))) },
  file: { w: 2.2, items: group(orig, 1.2) },
  wires: { w: 1.8, items: wires },
  repo: { w: 1.9, items: repo },
  fileCopy: { w: 1.9, items: group(list(q, COPY.file, 11, 5), 1) },
  codeCopy: { w: 1.9, items: group(code(flat(COPY.code.x, COPY.code.y, 1)), 1.2) },
  in: { w: 1.9, items: chrome.inside },
  front: { w: 2.2, items: chrome.front },
});
