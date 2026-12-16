// street: the row of houses outside, seen through the tram's window and the office's. Drawn into a
// keyed group with the window as its clip, so that a scene can move it.
import { Sheet, line, poly, rect, rrect, circ, arc, hatch, path_, rand, r1 } from "./ink.mjs";

const dOf = (shapes) => [shapes].flat(3).map((q) => "M" + q.pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join("L") + (q.closed ? "Z" : "")).join("");
/** Houses along a street that stands at y, from x on, as markup: one path of outlines, one of detail. */
export function houses(x, y, n, s = 1, seed = 1) {
  const t = new Sheet("t", "t"), A = (l, sh) => t.add(l, sh);
  let cx = x;
  for (let i = 0; i < n; i++) {
    const w = (92 + Math.floor(rand(i, seed) * 4) * 18) * s, h = (150 + Math.floor(rand(i, seed + 2) * 4) * 24) * s, top = y - h, kind = Math.floor(rand(i, seed + 4) * 3);
    A("m", line(cx, y, cx, top)); A("m", line(cx + w, y, cx + w, top));
    if (kind === 0) A("m", [poly([[cx - 4 * s, top], [cx + w / 2, top - 44 * s], [cx + w + 4 * s, top]], true)]);
    else if (kind === 1) A("m", poly([[cx, top], [cx + 12 * s, top], [cx + 12 * s, top - 14 * s], [cx + 26 * s, top - 14 * s], [cx + 26 * s, top - 28 * s], [cx + w - 26 * s, top - 28 * s], [cx + w - 26 * s, top - 14 * s], [cx + w - 12 * s, top - 14 * s], [cx + w - 12 * s, top], [cx + w, top]]));
    else A("m", [line(cx - 4 * s, top, cx + w + 4 * s, top), line(cx - 4 * s, top - 6 * s, cx + w + 4 * s, top - 6 * s)]);
    const cols = Math.max(2, Math.floor(w / (36 * s))), rows = Math.floor((h - 44 * s) / (42 * s)), gx = w / cols;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const wx = cx + gx * (c + 0.5) - 8 * s, wy = top + 12 * s + r * 42 * s;
      A("d", rect(wx, wy, 16 * s, 25 * s)); A("d", line(wx + 8 * s, wy, wx + 8 * s, wy + 25 * s));
      if (rand(i * 17 + r * 5 + c, seed) > 0.62) A("d", hatch(rect(wx, wy, 16 * s, 25 * s), 4 * s, -60));
    }
    A("d", rect(cx + w / 2 - 10 * s, y - 32 * s, 20 * s, 32 * s));
    cx += w;
  }
  const g = (l) => dOf(t.items.filter((q) => q.layer === l).map((q) => q.sh));
  return `<path d="${g("m")}" stroke-width="1.5"/><path class="d2" d="${g("d")}" stroke-width=".9"/>`;
}
/** A street lamp standing at (x, y). */
export const lamp = (x, y, s = 1) => `<path stroke-width="1.8" d="${dOf(path_("M-3 0L-3 -150L3 -150L3 0ZM-9 0L9 0M-10 -176L-7 -150L7 -150L10 -176ZM-12 -176L12 -176L0 -188ZM-18 -138L18 -138", { x, y, s }))}"/>`;
/** Rain over a box: short slanted strokes, with more of them above, so that it can fall. */
export const rain = (x, y, w, h, n, seed = 3) => `<path class="d2" stroke-width="1.2" d="${dOf(Array.from({ length: n }, (_, i) => { const a = x + rand(i, seed) * (w + 140), b = y - h + rand(i, seed + 1) * h * 2, L = 16 + rand(i, seed + 2) * 16; return line(a, b, a - L * 0.32, b + L); }))}"/>`;
