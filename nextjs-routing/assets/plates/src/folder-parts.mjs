// Folders and page files, engraved one way for both folder plates.
import { line, rect, path_, hatch, writing, P, mono } from "./lib.mjs";

/** A folder seen from the front: its outline with the tab at the top left, a second sheet behind it, shade at its foot. */
export function bigFolder({ x, y, w, h, tab = 180, th = 46 }) {
  const main = [path_(`M${P(x, y + th + 10)}L${P(x, y + h - 8)}Q${P(x, y + h)} ${P(x + 8, y + h)}L${P(x + w - 8, y + h)}Q${P(x + w, y + h)} ${P(x + w, y + h - 8)}L${P(x + w, y + th + 8)}Q${P(x + w, y + th)} ${P(x + w - 8, y + th)}L${P(x + tab + 24, y + th)}L${P(x + tab, y + 6)}Q${P(x + tab - 5, y)} ${P(x + tab - 14, y)}L${P(x + 12, y)}Q${P(x, y)} ${P(x, y + 12)}L${P(x, y + th + 10)}`)];
  // thinner than the outline, whatever group it is put in
  const det = ['<g stroke-width="1.3">' + [
    path_(`M${P(x + tab + 30, y + th - 8)}L${P(x + w - 14, y + th - 8)}Q${P(x + w + 8, y + th - 8)} ${P(x + w + 8, y + th + 12)}L${P(x + w + 8, y + h - 14)}`),
    path_(`M${P(x + 12, y + h - 12)}L${P(x + w - 12, y + h - 12)}`),
    hatch(x + 12, y + h - 11, w - 24, 10, 8, -45),
  ].join("") + "</g>"];
  return { main, det };
}
/** Its name on the tab. */
export const tabName = ({ x, y }, s, size = 32) => mono(x + 20, y + 35, s, { size, ls: 0, weight: 500 });

/** A page file: a sheet with a folded corner, a head line and some writing. */
export function sheet(x, y, w, h, seed = 2) {
  const f = w * 0.26;
  return [
    path_(`M${P(x, y)}L${P(x + w - f, y)}L${P(x + w, y + f)}L${P(x + w, y + h)}L${P(x, y + h)}ZM${P(x + w - f, y)}L${P(x + w - f, y + f)}L${P(x + w, y + f)}`),
    '<g stroke-width="1.4">' + line(x + w * 0.16, y + f * 1.1, x + w * 0.56, y + f * 1.1) +
      writing(x + w * 0.16, y + f * 1.1 + h * 0.13, w * 0.68, Math.max(2, Math.floor((h - f * 1.6) / (h * 0.13)) - 1), h * 0.13, seed) + "</g>",
  ];
}
/** Short strokes along a closed line: the place where something was. */
export const dashes = (pts, on = 13, off = 10) => {
  let d = "";
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], L = Math.hypot(x2 - x1, y2 - y1);
    for (let t = 0; t < L; t += on + off) {
      const e = Math.min(L, t + on);
      d += `M${P(x1 + ((x2 - x1) * t) / L, y1 + ((y2 - y1) * t) / L)}L${P(x1 + ((x2 - x1) * e) / L, y1 + ((y2 - y1) * e) / L)}`;
    }
  }
  return path_(d);
};
/** The outline of a folder, as points. */
export const outline = ({ x, y, w, h, tab = 180, th = 46 }) => [[x, y], [x + tab - 4, y], [x + tab + 22, y + th], [x + w, y + th], [x + w, y + h], [x, y + h], [x, y]];
