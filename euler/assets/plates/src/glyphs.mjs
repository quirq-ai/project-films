// Small engraved glyphs shared by Euler's plates: a browser window, a gear (a prepared
// runtime), a stack of built files, a git line of commits. Each returns SVG strings for the
// lib's layers; they carry no colour (currentColor) and no text.

import { P, circle, line, path_, rect, file } from "./lib.mjs";

/** A browser window: outline (main), title bar and dots, address field (det). */
export function browser(x, y, w, h) {
  return {
    main: [rect(x, y, w, h, 12)],
    det: [
      line(x, y + 30, x + w, y + 30),
      circle(x + 18, y + 15, 4.2),
      circle(x + 32, y + 15, 4.2),
      circle(x + 46, y + 15, 4.2),
      rect(x + 16, y + 42, w - 32, 30, 8),
    ],
  };
}

/** A gear: a ring of teeth around a hub. Teeth are short separate strokes, so they draw in turn. */
export function gear(cx, cy, r, teeth = 10) {
  const det = [];
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const ca = Math.cos(a), sa = Math.sin(a);
    d += `M${P(cx + ca * r, cy + sa * r)}L${P(cx + ca * (r + 9), cy + sa * (r + 9))}`;
  }
  det.push(path_(d));
  det.push(circle(cx, cy, r * 0.38));
  return { main: [circle(cx, cy, r)], det };
}

/** Three files fanned like a stack of built output. */
export function stack(x, y, w, h, off = 9) {
  return { main: [file(x + off * 2, y, w, h)], det: [file(x + off, y + off, w, h), file(x, y + off * 2, w, h)] };
}

/** A git line: `n` commits from x1 to x2 at y, joined by short rules that stop at each ring;
 *  returns the commits' x positions. */
export function gitLine(x1, x2, y, n, r = 8) {
  const xs = Array.from({ length: n }, (_, i) => x1 + ((x2 - x1) * i) / (n - 1));
  const det = [line(x1 - 16, y, xs[0] - r, y)];
  for (let i = 0; i < n - 1; i++) det.push(line(xs[i] + r, y, xs[i + 1] - r, y));
  det.push(line(xs[n - 1] + r, y, x2 + 24, y));
  return { xs, det, main: xs.map((x) => circle(x, y, r)) };
}
