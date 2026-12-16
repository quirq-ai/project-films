// The fireproof safe of 17 (and, small, of 20): the body with its shelves, and the door on its
// hinges at the right. The door is drawn shut. Open, its inner face shows, turned about the hinge.
import { Art, circ, hatch, line, path_, rect, rrect } from "../../assets/plates/src/ink.mjs";

export const SF = { x: 1262, y: 246, w: 420, h: 430, in: 34, hinge: 1648, cx: 1508, cy: 462 };
const { x, y, w, h, in: m, cx, cy } = SF;
const ix = x + m, iy = y + m, iw = w - 2 * m, ih = h - 2 * m - 16;

export const safeBody = (id) => {
  const a = new Art();
  for (const f of [x + 26, x + w - 70]) { a.add("bf", rrect(f, y + h - 4, 44, 18, 5), { w: 2.2 }); a.add("d2", line(f + 6, y + h + 7, f + 38, y + h + 7), { w: 1.2 }); }
  a.add("bf", rrect(x - 8, y - 14, w + 16, 20, 4), { w: 2.4 });
  a.add("d2", line(x - 2, y - 7, x + w + 2, y - 7), { w: 1.2 });
  a.add("bf", rrect(x, y, w, h, 8), { w: 2.6 });
  a.add("d2", [rrect(x + 9, y + 9, w - 18, h - 18, 5), line(x + 9, y + h - 34, x + w - 9, y + h - 34)], { w: 1.2 });
  a.add("d2", hatch(rect(x + w - 30, y + 12, 18, h - 50), 8, -45), { w: 1 });
  // inside
  a.add("in", rect(ix, iy, iw, ih), { w: 2.2 });
  a.add("d2", [rect(ix + 14, iy + 14, iw - 28, ih - 28), line(ix, iy, ix + 14, iy + 14), line(ix + iw, iy, ix + iw - 14, iy + 14), line(ix, iy + ih, ix + 14, iy + ih - 14), line(ix + iw, iy + ih, ix + iw - 14, iy + ih - 14), ...hatch(rect(ix + 14, iy + 14, 60, ih - 28), 9, -45, { from: 0, to: 1 })], { w: 1 });
  for (const s of [112, 236]) a.add("bf", rect(ix + 6, iy + s, iw - 12, 9), { w: 1.9 });
  for (const d of [52, 224]) a.add("bf", rrect(ix + iw, iy + d, 13, 48, 4), { w: 2 });
  return `<g id="${id}">${a.svg()}</g>`;
};
export const safeDoor = (id) => {
  const a = new Art(), b = new Art();
  a.add("bf", rrect(ix, iy, iw, ih, 5), { w: 2.6 });
  a.add("o", rrect(ix + 18, iy + 18, iw - 36, ih - 36, 12), { w: 1.9 });
  a.add("d2", [rrect(ix + 26, iy + 26, iw - 52, ih - 52, 8)], { w: 1.2 });
  a.add("d2", hatch(rect(ix + iw - 62, iy + 34, 28, ih - 68), 9, -45), { w: 1 });
  for (const [p, q] of [[9, 9], [iw - 9, 9], [9, ih - 9], [iw - 9, ih - 9], [iw / 2, 9], [iw / 2, ih - 9], [9, ih / 2], [iw - 9, ih / 2]]) a.add("bf", circ(ix + p, iy + q, 3.6), { w: 1.4 });
  // the dial
  a.add("bf", circ(ix + 92, cy, 33), { w: 2.2 });
  a.add("d2", Array.from({ length: 20 }, (_, i) => { const t = (i * Math.PI) / 10; return line(ix + 92 + 25 * Math.cos(t), cy + 25 * Math.sin(t), ix + 92 + 31 * Math.cos(t), cy + 31 * Math.sin(t)); }), { w: 1.3 });
  a.add("bf", circ(ix + 92, cy, 15), { w: 1.9 });
  // the wheel
  for (let i = 0; i < 5; i++) { const t = -Math.PI / 2 + (i * 2 * Math.PI) / 5, p = (r, o) => [cx + r * Math.cos(t) - o * Math.sin(t), cy + r * Math.sin(t) + o * Math.cos(t)]; b.add("bf", path_(`M${p(10, -4).join(" ")}L${p(56, -4).join(" ")}L${p(56, 4).join(" ")}L${p(10, 4).join(" ")}Z`), { w: 1.8 }); b.add("bf", circ(...p(64, 0), 8.5), { w: 2 }); }
  b.add("o", circ(cx, cy, 45), { w: 7 }); b.add("rim", circ(cx, cy, 45), { w: 3 });
  b.add("bf", circ(cx, cy, 15), { w: 2.2 }); b.add("dk", circ(cx, cy, 5));
  return `<g id="${id}">${a.svg()}<g id="${id}w">${b.svg()}</g></g>`;
};
/** The inner face of the door, with the bolts on its free side. */
export const safeInner = (id) => {
  const a = new Art();
  for (const d of [46, 128, 210, 292]) a.add("bf", rrect(ix - 16, iy + d - 10, 30, 20, 3), { w: 2.4 });
  a.add("bf", rrect(ix, iy, iw, ih, 5), { w: 2.6 });
  a.add("o", rect(ix + 30, iy + 22, iw - 60, ih - 44), { w: 2.4 });
  a.add("d2", [line(ix + 78, iy + 40, ix + 78, iy + ih - 40), ...[46, 128, 210, 292].map((d) => line(ix + 40, iy + d, ix + 78, iy + d)), ...hatch(rect(ix + iw - 110, iy + 40, 62, ih - 80), 10, -45)], { w: 1.8 });
  return `<g id="${id}">${a.svg()}</g>`;
};
export const safeCss = (sc) => `
${sc} .over .in { fill: color-mix(in oklab, var(--ink) 9%, var(--bg)); } ${sc} .over .rim { stroke: var(--bg); }
`;
