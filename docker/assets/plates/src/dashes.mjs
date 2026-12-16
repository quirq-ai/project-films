// Dashed lines as real geometry: the film draws a stroke on with its own dash pattern, so a
// dashed outline has to be many short strokes.
import { P, path_ } from "./lib.mjs";

/** Points along a rounded rectangle, clockwise from the top left. */
export function roundRect(x, y, w, h, r, n = 8) {
  const out = [];
  for (const [cx, cy, a0] of [[x + w - r, y + r, -Math.PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, Math.PI / 2], [x + r, y + r, Math.PI]])
    for (let i = 0; i <= n; i++) { const a = a0 + (i / n) * (Math.PI / 2); out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  out.push(out[0]);
  return out;
}
/** A polyline cut into dashes, as path items of at most `per` dashes each. */
export function dashed(pts, on = 13, off = 9, per = 14) {
  const out = [];
  let d = "", n = 0, left = on, pen = true, cur = [pts[0]];
  const flush = () => { if (cur.length > 1) { d += `M${cur.map((p) => P(...p)).join("L")}`; if (++n >= per) { out.push(path_(d)); d = ""; n = 0; } } };
  for (let i = 1; i < pts.length; i++) {
    let [ax, ay] = pts[i - 1];
    const [bx, by] = pts[i];
    let L = Math.hypot(bx - ax, by - ay);
    while (L > left) {
      const k = left / L;
      ax += (bx - ax) * k; ay += (by - ay) * k; L -= left;
      if (pen) { cur.push([ax, ay]); flush(); cur = []; } else cur = [[ax, ay]];
      pen = !pen; left = pen ? on : off;
    }
    left -= L;
    if (pen) cur.push([bx, by]);
  }
  if (pen) flush();
  if (d) out.push(path_(d));
  return out;
}
