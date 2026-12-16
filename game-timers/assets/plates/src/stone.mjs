// How this film draws stone, roofs, wood and cloth. Plain functions that return path data or SVG
// text, used by the castle, the tower, the dial and the cannon, so that all of them look cut by the
// same hand. The viewer's eye is at EYE: level lines above it bend up in the middle, below it down.
import { P, r1, rand } from "./lib.mjs";

export const EYE = 700;
export const L = (d, w, cls = "") => `<path${cls ? ` class="${cls}"` : ""} stroke-width="${w}" d="${d}"/>`;
export const C = (x, y, r, w, cls = "") => `<circle${cls ? ` class="${cls}"` : ""} stroke-width="${w}" cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"/>`;

/** The bend of a round tower's level line at height y. */
export const bend = (y, r) => ((EYE - y) / 1000) * r * 0.62;
/** Height of that line at a place across the tower (u from -1 to 1). */
const onRound = (y, r, u) => y - bend(y, r) * Math.sqrt(Math.max(0, 1 - u * u));
/** A whole level line across a round tower, as a curve from left to right. */
export const ring = (cx, y, r, move = true) => {
  const b = bend(y, r), k = 0.5523;
  return `${move ? `M${P(cx - r, y)}` : `L${P(cx - r, y)}`}C${P(cx - r, y - b * k)} ${P(cx - r * k, y - b)} ${P(cx, y - b)}C${P(cx + r * k, y - b)} ${P(cx + r, y - b * k)} ${P(cx + r, y)}`;
};
/** The same line from right to left, to close a shape. */
export const ringBack = (cx, y, r) => {
  const b = bend(y, r), k = 0.5523;
  return `L${P(cx + r, y)}C${P(cx + r, y - b * k)} ${P(cx + r * k, y - b)} ${P(cx, y - b)}C${P(cx - r * k, y - b)} ${P(cx - r, y - b * k)} ${P(cx - r, y)}`;
};

/** Courses of a flat wall: stones here and there, the way an engraver hints at them. */
export function courses(x, y, w, h, { rh = 10, bw = 22, s = 1, keep = 0.55, free = () => true } = {}) {
  let d = "";
  for (let r = 1; r * rh < h - 2; r++) {
    const yy = y + r * rh;
    for (let bx = x - (r % 2) * bw * 0.5, i = 0; bx < x + w; bx += bw, i++) {
      const a = Math.max(x + 2.5, bx + 1.6), b = Math.min(x + w - 2.5, bx + bw - 1.6);
      if (b - a > 4 && rand(i + r * 31, s) < keep && free((a + b) / 2, yy)) d += `M${P(a, yy)}H${r1(b)}`;
      if (bx > x + 4 && bx < x + w - 4 && rand(i + r * 17, s + 2) < keep * 0.85 && free(bx, yy - rh / 2)) d += `M${P(bx, yy - rh + 1.6)}V${r1(yy - 1.6)}`;
    }
  }
  return d;
}
/** Courses of a round tower: the stones get narrower towards the edges, and the lines bend. */
export function roundCourses(cx, y, r, h, { rh = 10, n = 9, s = 1, keep = 0.55, free = () => true } = {}) {
  let d = "";
  const at = (i, off) => Math.sin((((i + off) / n) * 2 - 1) * (Math.PI / 2));
  for (let row = 1; row * rh < h - 2; row++) {
    const yy = y + row * rh, off = (row % 2) * 0.5;
    for (let i = -1; i <= n; i++) {
      const c = (v) => Math.max(-1, Math.min(1, v)), u0 = c((i + off) / n < 0 ? -1 : at(i, off)), u1 = c((i + 1 + off) / n > 1 ? 1 : at(i + 1, off)), x0 = cx + r * u0, x1 = cx + r * u1;
      if (x1 - x0 > 3 && rand(i + row * 29, s) < keep && free((x0 + x1) / 2, yy)) d += `M${P(x0 + 1.2, onRound(yy, r, u0))}L${P(x1 - 1.2, onRound(yy, r, u1))}`;
      if (Math.abs(u0) < 0.97 && rand(i + row * 13, s + 2) < keep * 0.85 && free(x0, yy - rh / 2)) d += `M${P(x0, onRound(yy - rh, r, u0) + 1.6)}L${P(x0, onRound(yy, r, u0) - 1.6)}`;
    }
  }
  return d;
}
/** The side away from the light: upright strokes, closer together towards the right edge. */
export function shade(x, y, w, h, { n = 7, s = 1, part = 0.3 } = {}) {
  let d = "";
  for (let i = 0; i < n; i++) {
    const q = i / n, xx = x + w - 2.4 - part * w * q * (0.6 + 0.4 * q), a = y + 3 + rand(i, s) * h * 0.05, b = y + h - 3 - h * (0.1 + 0.5 * q) * rand(i, s + 4);
    d += `M${P(xx, a)}V${r1(b)}`;
  }
  return d;
}
/** Slanting strokes, like a cast shadow on a flat wall. */
export function slant(x, y, w, h, gap = 6, q = 1) {
  let d = "";
  for (let o = gap; o < w + h; o += gap) {
    const x0 = Math.max(x, x + o - h), y0 = y + Math.min(h, o), x1 = Math.min(x + w, x + o), y1 = y + Math.max(0, o - w);
    if (q >= 1 || rand(Math.round(o), 3) < q) d += `M${P(x0, y0)}L${P(x1, y1)}`;
  }
  return d;
}
/** The top of a flat wall: n teeth, mh high, from x to x + w. Returns the outline, going right. */
export function teeth(x, y, w, n, mh, fill = 0.56) {
  const step = w / (n - 1 + fill), m = step * fill;
  let d = `M${P(x, y)}`;
  for (let i = 0; i < n; i++) d += `V${r1(y - mh)}h${r1(m)}V${r1(y)}${i < n - 1 ? `h${r1(step - m)}` : ""}`;
  return d;
}
/** Small arches on consoles, under a wall walk that sticks out. */
export function consoles(x, y, w, n, h) {
  const s = w / n;
  let d = "";
  for (let i = 0; i < n; i++) { const a = x + i * s; d += `M${P(a + 1.5, y)}V${r1(y + h)}h${r1(s * 0.26)}V${r1(y + h * 0.42)}Q${P(a + s * 0.63, y - h * 0.12)} ${P(a + s - 1.5, y + h * 0.42)}V${r1(y + h)}`; }
  return d;
}
/** A window: round head, dark inside, a stone sill. */
export const slit = (x, y, w, h) => [L(`M${P(x - w / 2, y + h)}V${r1(y + w / 2)}A${r1(w / 2)},${r1(w / 2)} 0 0 1 ${P(x + w / 2, y + w / 2)}V${r1(y + h)}Z`, 1.5, "dark"), L(`M${P(x - w / 2 - 4, y + h + 2)}h${w + 8}`, 1.8)];
/** A cone of tiles: eaves at yE, half width R, point at yA. */
export function cone(cx, yA, yE, R, s = 1, rows = 8) {
  const out = [];
  out.push(L(`M${P(cx, yA)}L${P(cx - R, yE)}${ring(cx, yE, R, false).replace(/^L[^C]*/, "")}Z`, 2.2, "roof"));
  let tiles = "", dark = "";
  for (let j = 1; j < rows; j++) {
    const t = (j / rows) ** 0.92, y = yA + (yE - yA) * t, r = R * t, n = Math.max(3, Math.round(3 + t * 8));
    for (let i = 0; i < n; i++) {
      const u = (k) => Math.sin(((k / n) * 2 - 1) * (Math.PI / 2)), a = u(i), b = u(i + 1), xa = cx + r * a, xb = cx + r * b, ya = onRound(y, r, a), yb = onRound(y, r, b);
      tiles += `M${P(xa, ya)}Q${P((xa + xb) / 2, (ya + yb) / 2 + Math.min(5, (xb - xa) * 0.5))} ${P(xb, yb)}`;
    }
  }
  // the side away from the light: strokes that run from the point to the eaves, inside the edge
  for (let i = 0; i < 12; i++) {
    const u = 0.97 - i * 0.048, t0 = 0.2 + i * 0.03 + rand(i, s) * 0.14, t1 = 0.97 - rand(i, s + 1) * 0.06 * (1 + i * 0.7), at = (t) => P(cx + R * t * u, yA + (yE - yA) * t - bend(yE, R) * t * Math.sqrt(1 - u * u));
    if (t1 > t0 + 0.08) dark += `M${at(t0)}L${at(t1)}`;
  }
  out.push(L(tiles, 0.9), L(dark, 0.8));
  return out;
}
/** A pennant that hangs from (x, y) and blows to the right. */
export const pennant = (x, y, w, h) => `M${P(x, y)}C${P(x + w * 0.3, y - h * 0.16)} ${P(x + w * 0.5, y + h * 0.3)} ${P(x + w, y + h * 0.36)}C${P(x + w * 0.56, y + h * 0.62)} ${P(x + w * 0.34, y + h * 0.78)} ${P(x, y + h)}Z`;
/** Grass: tufts of two or three blades between x0 and x1, on the line y(x). */
export function grass(x0, x1, y, n, s = 1, size = 1) {
  let d = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + (x1 - x0) * ((i + rand(i, s)) / n), yy = typeof y === "function" ? y(x) : y, h = (4 + rand(i, s + 1) * 6) * size, l = (rand(i, s + 2) - 0.5) * 4 * size;
    d += `M${P(x, yy)}q${P(l - 1, -h * 0.6)} ${P(l * 1.6 - 2, -h)}M${P(x + 2.6 * size, yy)}q${P(l * 0.4, -h * 0.7)} ${P(l + 1, -h * 1.15)}`;
    if (rand(i, s + 3) > 0.5) d += `M${P(x + 5 * size, yy)}q${P(l + 1, -h * 0.5)} ${P(l + 3, -h * 0.8)}`;
  }
  return d;
}
