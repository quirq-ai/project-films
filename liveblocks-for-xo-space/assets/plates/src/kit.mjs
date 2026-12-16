// Drawing tools for this film's sheets. Everything is written in screen pixels (1920 x 1080), so a
// sheet is mounted at 0, 0 and its parts can be drawn at any size with lines of one weight.
//
// What is built is drawn in solid lines. What is only proposed is drawn in dashes: a dashed line is
// one path of many short strokes, so that it can still be drawn on (src/runtime.js, plan).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const r1 = (n) => Math.round(n * 10) / 10;
export const pt = (p) => `${r1(p[0])} ${r1(p[1])}`;
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** A place for a drawing: its own origin, size and turn. at(x, y)(px, py) gives screen pixels. */
export const at = (x = 0, y = 0, s = 1, deg = 0, flip = 1) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), n = Math.sin(a);
  const f = (px, py) => [x + s * (px * flip * c - py * n), y + s * (px * flip * n + py * c)];
  f.s = s;
  f.deg = deg;
  return f;
};
export const ME = at();

// ---------------------------------------------------------------- solid lines
/** One path. d is written with M L Q C Z and absolute numbers; the place maps every pair. */
export const map = (f, d) => d.replace(/(-?\d*\.?\d+)[ ,]+(-?\d*\.?\d+)/g, (_, x, y) => pt(f(+x, +y)));
export const p = (f, d, w = 1.6, cls = "") => `<path${cls ? ` class="${cls}"` : ""} stroke-width="${w}" d="${map(f, d)}"/>`;
export const poly = (f, ps, w = 1.6, cls = "", shut = true) => p(f, "M" + ps.map((q) => q.join(" ")).join("L") + (shut ? "Z" : ""), w, cls);
export const box = (f, x, y, wd, h, w = 1.6, cls = "") => poly(f, [[x, y], [x + wd, y], [x + wd, y + h], [x, y + h]], w, cls);
/** A box with round corners. */
export const rbox = (f, x, y, wd, h, r, w = 1.6, cls = "") => {
  const k = r * 0.45, X = x + wd, Y = y + h;
  return p(f, `M${x + r} ${y}L${X - r} ${y}C${X - k} ${y} ${X} ${y + k} ${X} ${y + r}L${X} ${Y - r}C${X} ${Y - k} ${X - k} ${Y} ${X - r} ${Y}L${x + r} ${Y}C${x + k} ${Y} ${x} ${Y - k} ${x} ${Y - r}L${x} ${y + r}C${x} ${y + k} ${x + k} ${y} ${x + r} ${y}Z`, w, cls);
};
export const ring = (f, x, y, rx, ry, w = 1.6, cls = "") => {
  const a = rx * 0.5523, b = (ry ?? rx) * 0.5523, R = ry ?? rx;
  return p(f, `M${x - rx} ${y}C${x - rx} ${y - b} ${x - a} ${y - R} ${x} ${y - R}C${x + a} ${y - R} ${x + rx} ${y - b} ${x + rx} ${y}C${x + rx} ${y + b} ${x + a} ${y + R} ${x} ${y + R}C${x - a} ${y + R} ${x - rx} ${y + b} ${x - rx} ${y}Z`, w, cls);
};

// ---------------------------------------------------------------- dashes
const along = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** The d of a dashed line through the points, each side starting and ending with a dash. on and off in pixels. */
export function dashD(ps, on = 11, off = 7) {
  let d = "";
  for (let i = 1; i < ps.length; i++) {
    const a = ps[i - 1], b = ps[i], n = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const c = Math.max(1, Math.round((n + off) / (on + off))), step = (n + off) / c, run = step - off;
    if (n < on * 1.4 || run <= 2) { d += `M${pt(a)}L${pt(b)}`; continue; }
    for (let j = 0; j < c; j++) d += `M${pt(along(a, b, (j * step) / n))}L${pt(along(a, b, (j * step + run) / n))}`;
  }
  return d;
}
/** Dashes along a curve: the points are close together, the dashes run on from one to the next. */
export function dashC(ps, on = 11, off = 7) {
  let d = "", left = 0, pen = true, start = true;
  for (let i = 1; i < ps.length; i++) {
    const a = ps[i - 1], b = ps[i], n = Math.hypot(b[0] - a[0], b[1] - a[1]);
    for (let t = 0; t < n - 1e-6; ) {
      const run = Math.min((pen ? on : off) - left, n - t);
      if (pen) { if (start) d += `M${pt(along(a, b, t / n))}`; d += `L${pt(along(a, b, (t + run) / n))}`; start = false; }
      left += run;
      t += run;
      if (left >= (pen ? on : off) - 1e-6) { left = 0; pen = !pen; start = true; }
    }
  }
  return d;
}
export const raw = (d, w = 1.6, cls = "") => `<path${cls ? ` class="${cls}"` : ""} stroke-width="${w}" d="${d}"/>`;
export const dpoly = (f, ps, w = 1.6, cls = "", shut = true, on, off) => { const q = ps.map((x) => f(...x)); return raw(dashD(shut ? [...q, q[0]] : q, on, off), w, cls); };
export const dbox = (f, x, y, wd, h, w = 1.6, cls = "", on, off) => dpoly(f, [[x, y], [x + wd, y], [x + wd, y + h], [x, y + h]], w, cls, true, on, off);
export const dring = (f, x, y, r, w = 1.6, cls = "", on = 7, off = 5, ry = r) => {
  const n = 64, len = Math.PI * (r + ry) * f.s, c = Math.max(5, Math.round(len / (on + off))), k = len / c;
  return raw(dashC(Array.from({ length: n + 1 }, (_, i) => f(x + r * Math.cos((i / n) * 2 * Math.PI), y + ry * Math.sin((i / n) * 2 * Math.PI))), k * (on / (on + off)), k * (off / (on + off))), w, cls);
};
/** Points on a curve, from its d (one M, then L Q C): for dashes, chains and lights along it. */
export function points(f, d, n = 24) {
  const t = d.match(/[MLQCZ]|-?\d*\.?\d+/g), out = [];
  let i = 0, c = [0, 0], op = "";
  const q = () => [+t[i++], +t[i++]];
  while (i < t.length) {
    if (/[A-Z]/.test(t[i])) op = t[i++];
    if (op === "M" || op === "L") { c = q(); out.push(c); if (op === "M") op = "L"; }
    else if (op === "Q") { const a = q(), b = q(), s = c; for (let j = 1; j <= n; j++) { const u = j / n, v = 1 - u; out.push([v * v * s[0] + 2 * v * u * a[0] + u * u * b[0], v * v * s[1] + 2 * v * u * a[1] + u * u * b[1]]); } c = b; }
    else if (op === "C") { const a = q(), b = q(), e = q(), s = c; for (let j = 1; j <= n; j++) { const u = j / n, v = 1 - u; out.push([0, 1].map((m) => v * v * v * s[m] + 3 * v * v * u * a[m] + 3 * v * u * u * b[m] + u * u * u * e[m])); } c = e; }
    else break;
  }
  return out.map((x) => f(...x));
}
export const dcurve = (f, d, w = 1.6, cls = "", on = 11, off = 7) => raw(dashC(points(f, d), on, off), w, cls);
/** n places along a line of points, evenly spaced, with the direction there (degrees). */
export function walk(ps, n, inset = 0) {
  const L = [0];
  for (let i = 1; i < ps.length; i++) L.push(L[i - 1] + Math.hypot(ps[i][0] - ps[i - 1][0], ps[i][1] - ps[i - 1][1]));
  const total = L[L.length - 1];
  return Array.from({ length: n }, (_, j) => {
    const t = inset + ((total - 2 * inset) * j) / Math.max(1, n - 1);
    let i = 1;
    while (i < L.length - 1 && L[i] < t) i++;
    const u = (t - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
    return [...along(ps[i - 1], ps[i], u), (Math.atan2(ps[i][1] - ps[i - 1][1], ps[i][0] - ps[i - 1][0]) * 180) / Math.PI];
  });
}

// ---------------------------------------------------------------- shading
/** Parallel lines inside a shape (given in screen pixels), as one path. */
export function hatch(ps, gap = 8, deg = -45) {
  const a = (deg * Math.PI) / 180, ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux;
  const os = ps.map((q) => q[0] * nx + q[1] * ny), lo = Math.min(...os), hi = Math.max(...os);
  let d = "";
  for (let o = Math.ceil(lo / gap) * gap; o < hi; o += gap) {
    const ts = [];
    for (let i = 0; i < ps.length; i++) {
      const A = ps[i], B = ps[(i + 1) % ps.length], oa = A[0] * nx + A[1] * ny - o, ob = B[0] * nx + B[1] * ny - o;
      if ((oa <= 0 && ob > 0) || (ob <= 0 && oa > 0)) { const u = oa / (oa - ob); ts.push((A[0] + (B[0] - A[0]) * u) * ux + (A[1] + (B[1] - A[1]) * u) * uy); }
    }
    ts.sort((x, y) => x - y);
    for (let i = 0; i + 1 < ts.length; i += 2) if (ts[i + 1] - ts[i] > 1.2) d += `M${pt([ux * ts[i] + nx * o, uy * ts[i] + ny * o])}L${pt([ux * ts[i + 1] + nx * o, uy * ts[i + 1] + ny * o])}`;
  }
  return d;
}
export const shade = (f, ps, gap = 8, deg = -45, w = 1, cls = "") => raw(hatch(ps.map((q) => f(...q)), gap, deg), w, cls);
export const shadeBox = (f, x, y, wd, h, gap, deg, w, cls) => shade(f, [[x, y], [x + wd, y], [x + wd, y + h], [x, y + h]], gap, deg, w, cls);

// ---------------------------------------------------------------- words
const text = (cls, f, x, y, s, size, o) => { const [X, Y] = f(x, y), turn = (o.deg ?? 0) + f.deg; return `<text class="${cls}${o.cls ? " " + o.cls : ""}" x="${r1(X)}" y="${r1(Y)}" font-size="${r1(size)}"${o.anchor ? ` text-anchor="${o.anchor}"` : ""}${o.ls ? ` letter-spacing="${o.ls}"` : ""}${o.weight ? ` font-weight="${o.weight}"` : ""}${turn ? ` transform="rotate(${r1(turn)} ${r1(X)} ${r1(Y)})"` : ""}>${esc(s)}</text>`; };
export const mono = (f, x, y, s, size = 17, o = {}) => text("mono", f, x, y, s, size, o);
export const serif = (f, x, y, s, size = 24, o = {}) => text("serif", f, x, y, s, size, o);
export const note = (f, x, y, s, size = 24, o = {}) => text("serif-i", f, x, y, s, size, o);
export const display = (f, x, y, s, size = 48, o = {}) => text("display", f, x, y, s, size, o);

// ---------------------------------------------------------------- the sheet
export const g = (cls, items, more = "") => `<g class="${cls}"${more}>\n${[items].flat(9).join("\n")}\n</g>`;
/** Write a sheet: named parts in painting order. Each is a group K-<name> that a scene brings in on a word. */
export function writeSheet(id, title, parts, { w = 1920, h = 1080 } = {}) {
  const body = Object.entries(parts).map(([n, items]) => g(`K K-${n}`, items)).join("\n");
  const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", `${id}.svg`);
  fs.writeFileSync(out, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" data-plate="${id}" aria-label="${esc(title)}">\n${body}\n</svg>\n`);
  console.log(`${id}.svg  ${(body.length / 1024).toFixed(1)} KB, parts: ${Object.keys(parts).join(" ")}`);
}
