// drawers: THE SAME WALL, CLOSE. One cabinet's corner, drawer by drawer, each with the name of the
// file in it. Keyed groups: home (the front of drawer 1042, which comes out), in (the inside it
// leaves behind), names (the files' names), hook (what the umbrella hangs on).
//
//   node assets/plates/src/drawers.mjs

import { Sheet, line, poly, rect, rrect, circ, arc, hatch, path_, rand, r1, mono } from "./ink.mjs";
import { D, HOME, front, tagAt } from "./close-geo.mjs";

const s = new Sheet("drawers", "One corner of the wall: a drawer for every file");
Object.assign(s.w, { home: 2.2, in: 2, hook: 2.2, homex: 1.3 });
const R = D.right, B = D.bottom, L0 = 62;

// ---------------------------------------------------------------- the beam above, the pilaster at the left
s.add("main", [line(L0, D.y - 8, R, D.y - 8)], { w: 2.6 });
s.add("det", [line(L0, D.y - 14, R, D.y - 14)]);
s.add("main", [line(D.x - 8, D.y - 8, D.x - 8, B), line(D.x - 2, D.y - 2, D.x - 2, B), line(D.x - 2, D.y - 2, R, D.y - 2)], { w: 1.8 });
s.add("main", [line(L0, B, R, B)], { w: 2.6 });
s.add("det", [line(L0, B - 8, R, B - 8)].slice(0, 0));
// the pilaster's panel, and its grain
const pan = rect(92, D.y + 22, 200, B - D.y - 44);
s.add("main", pan, { w: 1.6 });
s.add("det", rect(100, D.y + 30, 184, B - D.y - 60));
s.add("det", [0, 1, 2].flatMap((i) => [line(306 + i * 5, D.y + 4, 306 + i * 5, B - 4)]));
for (let i = 0; i < 9; i++) {
  const x = 112 + i * 20, a = D.y + 40 + rand(i, 3) * 300, b = a + 70 + rand(i, 5) * 180;
  s.add("det", path_(`M${x} ${a}C${x + 5} ${a + 40} ${x - 5} ${b - 40} ${x + 2} ${Math.min(b, B - 40)}`), { w: 0.9 });
}

// ---------------------------------------------------------------- the drawers
const drawer = (lay, det, x, y, w, h, o = {}) => {
  s.add(lay, rect(x, y, w, h), { w: o.w ?? 1.8 });
  s.add(det, [line(x + 4, y + h - 4, x + w - 4, y + h - 4), line(x + w - 4, y + 4, x + w - 4, y + h - 4)], { w: 1.1 });
  // the label's frame
  const lw = 132, lh = 36, lx = x + (w - lw) / 2, ly = y + 16;
  s.add(lay, rrect(lx, ly, lw, lh, 5), { w: 1.6 });
  s.add(det, [circ(lx - 5, ly + lh / 2, 2), circ(lx + lw + 5, ly + lh / 2, 2)], { w: 1.1 });
  // the pull: a cup
  const cx = x + w / 2, cy = y + 74;
  s.add(lay, path_(`M${cx - 30} ${cy}L${cx + 30} ${cy}C${cx + 30} ${cy + 24} ${cx + 14} ${cy + 28} ${cx} ${cy + 28}C${cx - 14} ${cy + 28} ${cx - 30} ${cy + 24} ${cx - 30} ${cy}Z`), { w: 1.7 });
  s.add(det, [path_(`M${cx - 22} ${cy + 5}C${cx - 20} ${cy + 18} ${cx - 8} ${cy + 22} ${cx + 4} ${cy + 22}`), line(cx - 34, cy, cx + 34, cy), line(cx - 30, cy + 33, cx + 30, cy + 33)], { w: 1.1 });
};
for (let r = 0; r < D.rows; r++) for (let c = 0; c < D.cols; c++) {
  const [x, y, w, h] = front(c, r);
  if (x + w > R + 40) { // the last column runs on past the edge of the picture
    s.add("main", [line(x, y, R, y), line(x, y, x, y + h), line(x, y + h, R, y + h)], { w: 1.8 });
    continue;
  }
  if (c === HOME.c && r === HOME.r) continue;
  drawer("main", "det", x, y, w, h);
}
s.put(Array.from({ length: D.rows }, (_, r) => Array.from({ length: D.cols - 1 }, (_, c) => (c === HOME.c && r === HOME.r ? "" : mono(front(c, r)[0] + (D.w - 14) / 2, front(c, r)[1] + 41, `${tagAt(c, r)}.json`, { a: "middle", size: 19, weight: 500 })))).flat(), "names");

// ---------------------------------------------------------------- drawer 1042: shut, and what is behind it
{
  const [x, y, w, h] = front(HOME.c, HOME.r);
  s.put(`<path class="dk" d="M${x} ${y}H${x + w}V${y + h}H${x}Z"/>`, "in");
  s.add("in", [poly([[x, y], [x + 22, y + 22], [x + w - 22, y + 22], [x + w, y]]), line(x + 22, y + 22, x + 22, y + h), line(x + w - 22, y + 22, x + w - 22, y + h)], { w: 1.4, cls: "lt" });
}
// ---------------------------------------------------------------- a hook for the umbrella
s.add("hook", [rrect(176, 252, 30, 40, 4)], { w: 1.8 });
s.add("hook", path_("M191 270C191 292 172 296 168 280"), { w: 4 });
s.save();
