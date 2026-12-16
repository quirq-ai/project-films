// A sheet is a plate drawn in the film's own pixels: 1920x1080, mounted at the frame's corner.
// So the house, the yard and everything beside them share one set of numbers, and nothing moves
// between scenes. writeSheet takes the five layers of lib.mjs and any keyed groups.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { writePlate, path_, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

export function writeSheet(id, title, layers, groups = {}) {
  writePlate(id, title, layers);
  const f = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", `${id}.svg`);
  fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace('viewBox="0 0 1600 1000"', 'viewBox="0 0 1920 1080"'));
  if (Object.keys(groups).length) appendKeyed(id, groups);
}

export const L = (...p) => path_("M" + p.map(([x, y]) => P(x, y)).join("L"));
export const Z = (...p) => path_("M" + p.map(([x, y]) => P(x, y)).join("L") + "Z");
/** Many short strokes as one path, so that they draw on together. */
export const many = (list) => path_(list.map(([x1, y1, x2, y2]) => `M${P(x1, y1)}L${P(x2, y2)}`).join(""));
/** A shape that hides what stands behind it (the scene's CSS fills .solid with the paper). */
export const solid = (s) => s.replace(/^<(path|rect|circle|ellipse) /, '<$1 class="solid" ');
export const thin = (w, ...items) => `<g stroke-width="${w}">${items.join("")}</g>`;
/** Parallel strokes inside a polygon, at an angle: an engraver's shade. */
export function shade(poly, step = 7, deg = 55, pad = 1) {
  const a = (deg * Math.PI) / 180, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx, out = [];
  const pr = poly.map(([x, y]) => x * nx + y * ny), lo = Math.min(...pr), hi = Math.max(...pr);
  for (let o = lo + step / 2; o < hi; o += step) {
    const t = [];
    for (let i = 0; i < poly.length; i++) {
      const [x1, y1] = poly[i], [x2, y2] = poly[(i + 1) % poly.length];
      const p1 = x1 * nx + y1 * ny - o, p2 = x2 * nx + y2 * ny - o;
      if ((p1 <= 0) === (p2 <= 0)) continue;
      const k = p1 / (p1 - p2);
      t.push((x1 + (x2 - x1) * k) * dx + (y1 + (y2 - y1) * k) * dy);
    }
    t.sort((p, q) => p - q);
    for (let i = 0; i + 1 < t.length; i += 2) if (t[i + 1] - t[i] > 2 * pad + 2) out.push([nx * o + dx * (t[i] + pad), ny * o + dy * (t[i] + pad), nx * o + dx * (t[i + 1] - pad), ny * o + dy * (t[i + 1] - pad)]);
  }
  return many(out);
}
/** A round of leaves or cloud: bumps of radius about r along an ellipse from angle a0 to a1. */
export function bumps(cx, cy, rx, ry, n, a0 = 0, a1 = Math.PI * 2, seed = 1) {
  const rnd = (i) => ((Math.sin(i * 91.7 + seed * 47.3) * 43758.5453) % 1 + 1) % 1;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * (i + (i && i < n ? (rnd(i) - 0.5) * 0.35 : 0))) / n;
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
  });
  let d = `M${P(...pts[0])}`;
  for (let i = 1; i < pts.length; i++) {
    const c = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]), r = c * (0.56 + 0.1 * rnd(i + 40));
    d += `A${P(r, r)} 0 0 1 ${P(...pts[i])}`;
  }
  return { d, pts };
}
