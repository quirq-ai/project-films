// A pen that draws a thing in its own flat units and puts it on the plate through one transform, so
// that the same letter, window or sheet can be drawn facing us or turned, with every stroke at its
// full weight either way. All the shapes are affine, so curves stay curves.

import { P } from "./lib.mjs";

const K = 0.5523; // a quarter circle as one cubic

/** m: [a, b, c, d, x, y] as in SVG's matrix(). */
export function pen(m) {
  const [a, b, c, d, e, f] = m;
  const at = (x, y) => [e + a * x + c * y, f + b * x + d * y];
  const p = (x, y) => P(...at(x, y));
  const el = (dd, { w, k, x: extra } = {}) => `<path${k ? ` class="${k}"` : ""}${w ? ` stroke-width="${w}"` : ""}${extra ? " " + extra : ""} d="${dd}"/>`;
  const poly = (pts, close) => "M" + pts.map((q) => p(...q)).join("L") + (close ? "Z" : "");
  const box = (x, y, w, h, r = 0) => {
    if (!r) return poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true);
    const g = r * (1 - K), X = x + w, Y = y + h;
    return `M${p(x + r, y)}L${p(X - r, y)}C${p(X - g, y)} ${p(X, y + g)} ${p(X, y + r)}L${p(X, Y - r)}C${p(X, Y - g)} ${p(X - g, Y)} ${p(X - r, Y)}L${p(x + r, Y)}C${p(x + g, Y)} ${p(x, Y - g)} ${p(x, Y - r)}L${p(x, y + r)}C${p(x, y + g)} ${p(x + g, y)} ${p(x + r, y)}Z`;
  };
  const ring = (cx, cy, r, ry = r) =>
    `M${p(cx + r, cy)}C${p(cx + r, cy + ry * K)} ${p(cx + r * K, cy + ry)} ${p(cx, cy + ry)}C${p(cx - r * K, cy + ry)} ${p(cx - r, cy + ry * K)} ${p(cx - r, cy)}C${p(cx - r, cy - ry * K)} ${p(cx - r * K, cy - ry)} ${p(cx, cy - ry)}C${p(cx + r * K, cy - ry)} ${p(cx + r, cy - ry * K)} ${p(cx + r, cy)}Z`;
  /** Parallel strokes inside a box. */
  const shade = (x, y, w, h, gap = 9, angle = -45) => {
    const t = (angle * Math.PI) / 180, dx = Math.cos(t), dy = Math.sin(t), nx = -dy, ny = dx;
    const cx = x + w / 2, cy = y + h / 2, R = Math.hypot(w, h) / 2;
    let s = "";
    for (let o = -R; o <= R; o += gap) {
      const px = cx + nx * o, py = cy + ny * o;
      let t0 = -Infinity, t1 = Infinity;
      for (const [q, v, lo, hi] of [[px, dx, x, x + w], [py, dy, y, y + h]]) {
        if (Math.abs(v) < 1e-9) { if (q < lo || q > hi) { t0 = 1; t1 = 0; } } else {
          const u = (lo - q) / v, z = (hi - q) / v;
          t0 = Math.max(t0, Math.min(u, z)); t1 = Math.min(t1, Math.max(u, z));
        }
      }
      if (t1 > t0) s += `M${p(px + dx * t0, py + dy * t0)}L${p(px + dx * t1, py + dy * t1)}`;
    }
    return s;
  };
  /** Parallel strokes inside a ring. */
  const shadeRing = (cx, cy, r, gap = 8, angle = -45, from = -1, to = 1) => {
    const t = (angle * Math.PI) / 180, dx = Math.cos(t), dy = Math.sin(t), nx = -dy, ny = dx;
    let s = "";
    for (let o = -r + gap / 2; o < r; o += gap) {
      if (o < from * r || o > to * r) continue;
      const half = Math.sqrt(r * r - o * o), px = cx + nx * o, py = cy + ny * o;
      s += `M${p(px - dx * half, py - dy * half)}L${p(px + dx * half, py + dy * half)}`;
    }
    return s;
  };
  return {
    at, p, el, poly, box, ring, shade, shadeRing,
    matrix: m,
    /** A path written with points as [x, y] pairs: d("M", [0, 0], "C", [..], [..], [..]). */
    d: (...q) => q.map((v) => (typeof v === "string" ? v : p(...v) + " ")).join("").replace(/ (?=[A-Z]|$)/g, ""),
  };
}

/** Facing us: scale s, its own corner at (x, y). */
export const flat = (x, y, s = 1) => pen([s, 0, 0, s, x, y]);
