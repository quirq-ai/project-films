// The things that come back from plate to plate, so that they are the same thing each time:
// the notebook (the file), the lamp (the program), the three wheels (the check), the easel that
// holds a window, the page, and small files. Each returns SVG strings per layer.

import { line, circle, rect, path_, hatch, hatchCircle, writing, P } from "./lib.mjs";

export const join = (...parts) => {
  const all = { con: [], main: [], det: [], acc: [], lbl: [] };
  for (const p of parts) for (const k of Object.keys(all)) if (p[k]) all[k].push(...p[k]);
  return all;
};

/** The file: a notebook that faces us, bound at the left, its name on a label at the top.
 *  rows: how many ruled lines, from y `top`, `pitch` apart. */
export function notebook(x, y, w, h, { rows = 0, top = 0, pitch = 30, label = 72, mark = true } = {}) {
  const b = Math.max(18, Math.min(42, w * 0.075)), con = [], main = [], det = [];
  main.push(rect(x, y, w, h, 9), line(x + b, y, x + b, y + h));
  // the pages under it
  det.push(path_(`M${P(x + w + 5, y + 12)}L${P(x + w + 5, y + h + 5)}L${P(x + 14, y + h + 5)}`), path_(`M${P(x + w + 10, y + 18)}L${P(x + w + 10, y + h + 10)}L${P(x + 20, y + h + 10)}`));
  // the rings
  const n = Math.max(4, Math.round(h / 42));
  for (let i = 0; i < n; i++) {
    const yy = y + (h * (i + 0.5)) / n, r = Math.min(5, b * 0.13), hx = x + b * 0.56;
    main.push(path_(`M${P(hx, yy - r)}C${P(hx - b * 0.2, yy - r * 3)} ${P(x - b * 0.36, yy - r * 2.8)} ${P(x - b * 0.36, yy + r * 0.2)}C${P(x - b * 0.36, yy + r * 2.4)} ${P(x - b * 0.1, yy + r * 2.4)} ${P(x, yy + r * 2)}`));
    det.push(circle(hx, yy, r));
  }
  if (label) {
    const lx = x + b + w * 0.035, lw = w - b - w * 0.07, ly = y + Math.max(9, h * 0.025);
    main.push(rect(lx, ly, lw, label, 5));
    det.push(rect(lx + 5, ly + 5, lw - 10, label - 10, 3));
  }
  for (let i = 0; i < rows; i++) con.push(line(x + b + 16, top + i * pitch, x + w - 16, top + i * pitch));
  // a ribbon, so that it can be told apart from a plain sheet
  if (mark) { const rx = x + w - Math.max(26, w * 0.085), rw = Math.max(7, w * 0.018), ry = y + h; det.push(path_(`M${P(rx, ry)}L${P(rx, ry + rw * 2)}L${P(rx + rw / 2, ry + rw * 1.4)}L${P(rx + rw, ry + rw * 2)}L${P(rx + rw, ry)}`)); }
  return { con, main, det };
}

/** The program: a desk lamp standing at (bx, by). dir 1 shines to the right, -1 to the left.
 *  Returns the layers, and where its mouth is, for the light. */
export function lamp(bx, by, { k = 1, dir = 1, tilt = 40, reach = [-30, 250, 96, 486] } = {}) {
  const main = [], det = [];
  const [jx, jy, tx, ty] = reach.map((v) => v * k), X = (v) => bx + dir * v, Y = (v) => by - v;
  // foot
  main.push(path_(`M${P(X(-56 * k), by)}L${P(X(56 * k), by)}L${P(X(50 * k), Y(13 * k))}Q${P(X(36 * k), Y(30 * k))} ${P(X(11 * k), Y(34 * k))}L${P(X(-11 * k), Y(34 * k))}Q${P(X(-36 * k), Y(30 * k))} ${P(X(-50 * k), Y(13 * k))}Z`));
  det.push(line(X(-50 * k), Y(13 * k), X(50 * k), Y(13 * k)));
  let h = "";
  for (let i = 0; i < 9; i++) h += `M${P(X((8 + i * 5) * k), Y(3 * k))}L${P(X((10 + i * 4.6) * k), Y(10 * k))}`;
  det.push(path_(h));
  // two arms, each a pair of rods, and their joints
  const rods = (x1, y1, x2, y2, g) => {
    const L = Math.hypot(x2 - x1, y2 - y1), nx = (-(y2 - y1) / L) * g, ny = ((x2 - x1) / L) * g;
    main.push(line(X(x1) + nx, Y(y1) + ny, X(x2) + nx, Y(y2) + ny), line(X(x1) - nx, Y(y1) - ny, X(x2) - nx, Y(y2) - ny));
  };
  rods(0, 34 * k, jx, jy - 13 * k, 4.2 * k);
  rods(jx + 4 * k, jy + 12 * k, tx - 4 * k, ty - 12 * k, 3.6 * k);
  main.push(circle(X(jx), Y(jy), 12 * k), circle(X(tx), Y(ty), 9.5 * k));
  det.push(circle(X(jx), Y(jy), 4.5 * k), circle(X(tx), Y(ty), 3.5 * k));
  // the spring along the upper arm
  let z = "";
  for (let i = 0; i <= 16; i++) {
    const t = 0.1 + (0.36 * i) / 16, px = jx + (tx - jx) * t, py = jy + (ty - jy) * t, o = (i % 2 ? 1 : -1) * 6 * k + 13 * k;
    z += `${i ? "L" : "M"}${P(X(px + o), Y(py - 2))}`;
  }
  det.push(path_(z));
  // the shade, pointing `tilt` degrees below the horizon
  const a = (tilt * Math.PI) / 180, ux = Math.cos(a), uy = -Math.sin(a), nx = -uy, ny = ux; // in lamp space, y up
  const at = (d, o) => [X(tx + ux * d + nx * o), Y(ty + uy * d + ny * o)];
  const neck = 24 * k, len = 92 * k, r0 = 16 * k, r1 = 53 * k;
  const p = (d, o) => P(...at(d, o));
  main.push(path_(`M${p(8 * k, -r0 * 0.8)}L${p(8 * k, r0 * 0.8)}L${p(neck, r0)}L${p(neck, -r0)}Z`));
  main.push(path_(`M${p(neck, -r0)}C${p(neck + 22 * k, -r0 * 1.5)} ${p(len - 34 * k, -r1 * 0.94)} ${p(len, -r1)}L${p(len, r1)}C${p(len - 34 * k, r1 * 0.94)} ${p(neck + 22 * k, r0 * 1.5)} ${p(neck, r0)}Z`));
  det.push(path_(`M${p(len - 7 * k, -r1 * 0.98)}L${p(len - 7 * k, r1 * 0.98)}`));
  // engraved shading on the side away from the light
  let s = "";
  for (let i = 1; i < 11; i++) { const t = i / 11, d0 = neck + (len - neck) * t, w = r0 + (r1 - r0) * Math.pow(t, 0.8); s += `M${p(d0 - 2 * k, w * 0.9)}L${p(d0 + 3 * k, w * (0.18 + 0.3 * (1 - t)))}`; }
  det.push(path_(s));
  const bulb = at(len + 3 * k, 0);
  det.push(path_(`M${P(...at(len, -11 * k))}C${P(...at(len + 17 * k, -13 * k))} ${P(...at(len + 17 * k, 13 * k))} ${P(...at(len, 11 * k))}`));
  return { main, det, mouth: { a: at(len, -r1), b: at(len, r1), bulb, r: 24 * k, ux: dir * ux, uy: -uy } };
}

/** A wheel with teeth. r is where two wheels meet. */
export function gear(cx, cy, r, n = 14, phase = 0) {
  const ro = r + r * 0.13, ri = r - r * 0.15, step = (2 * Math.PI) / n, main = [], det = [];
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = phase + i * step;
    for (const [q, o] of [[ri, -0.28], [ro, -0.15], [ro, 0.15], [ri, 0.28]]) d += `${d ? "L" : "M"}${P(cx + q * Math.cos(a + o * step), cy + q * Math.sin(a + o * step))}`;
  }
  main.push(path_(d + "Z"), circle(cx, cy, r * 0.2));
  det.push(circle(cx, cy, r * 0.66), circle(cx, cy, r * 0.07));
  for (let i = 0; i < 5; i++) {
    const a = phase + (i * 2 * Math.PI) / 5;
    for (const o of [-0.1, 0.1]) det.push(line(cx + r * 0.2 * Math.cos(a + o * 3), cy + r * 0.2 * Math.sin(a + o * 3), cx + r * 0.66 * Math.cos(a + o), cy + r * 0.66 * Math.sin(a + o)));
  }
  // one dot, so that the turning can be seen
  det.push(circle(cx + r * 0.46 * Math.cos(phase + 0.63), cy + r * 0.46 * Math.sin(phase + 0.63), r * 0.06));
  return { main, det };
}

/** Three wheels in a row that mesh, along (dx, dy). */
export const gears = (cx, cy, r, { n = 14, dx = 1, dy = 0 } = {}) =>
  [0, 1, 2].map((i) => ({ cx: cx + dx * 2 * r * i, cy: cy + dy * 2 * r * i, ...gear(cx + dx * 2 * r * i, cy + dy * 2 * r * i, r, n, (dy ? Math.PI / 2 : 0) + (i % 2 ? Math.PI / n : 0)) }));

/** The easel a window stands on: two legs from (cx, top) to the desk, and a ledge at `ledge`. */
export function easel(cx, top, foot, spread, ledge, half) {
  const main = [], det = [];
  for (const s of [-1, 1]) {
    const L = Math.hypot(spread, foot - top), nx = ((foot - top) / L) * 5, ny = (spread / L) * 5;
    for (const o of [-1, 1]) main.push(line(cx + s * 8 + o * s * nx, top + 10 - o * ny, cx + s * spread + o * s * nx, foot));
  }
  main.push(rect(cx - 21, top - 6, 42, 26, 5), circle(cx, top + 7, 5));
  main.push(rect(cx - half, ledge, half * 2, 15, 4));
  det.push(path_(`M${P(cx - half + 8, ledge + 10)}L${P(cx + half - 8, ledge + 10)}`));
  for (const s of [-1, 1]) { const x = cx + s * (spread * (ledge + 7 - top)) / (foot - top); det.push(circle(x, ledge + 7, 4)); }
  // the bar that keeps the legs apart
  const y = top + (foot - top) * 0.36, w = (spread * (y - top)) / (foot - top);
  main.push(line(cx - w, y - 4, cx + w, y - 4), line(cx - w, y + 4, cx + w, y + 4));
  // the middle post goes down to that bar only: the space under it is left for a number
  main.push(line(cx - 4, top + 20, cx - 4, y - 4), line(cx + 4, top + 20, cx + 4, y - 4));
  return { main, det };
}

/** The desk: its top edge at y, from x0 to x1. */
export function desk(x0, x1, y, th = 24) {
  const main = [line(x0, y, x1, y), path_(`M${P(x0, y)}L${P(x0, y + th - 6)}Q${P(x0, y + th)} ${P(x0 + 6, y + th)}L${P(x1 - 6, y + th)}Q${P(x1, y + th)} ${P(x1, y + th - 6)}L${P(x1, y)}`)], det = [];
  const w = x1 - x0;
  for (let i = 0; i < 3; i++) {
    const yy = y + 6 + i * 5.5;
    let d = `M${P(x0 + 10 + i * 34, yy)}`;
    for (let s = 1; s <= 8; s++) { const a = x0 + 10 + i * 34 + ((w - 60 - i * 70) * s) / 8; d += `Q${P(a - w / 16, yy + (s % 2 ? 1.6 : -1.6))} ${P(a, yy)}`; }
    det.push(path_(d));
  }
  return { main, det };
}

/** A small file with a folded corner and a few lines of writing. */
export function smallFile(x, y, w, h, seed = 1, rows = 3) {
  const f = w * 0.3;
  return {
    main: [path_(`M${P(x, y)}L${P(x + w - f, y)}L${P(x + w, y + f)}L${P(x + w, y + h)}L${P(x, y + h)}ZM${P(x + w - f, y)}L${P(x + w - f, y + f)}L${P(x + w, y + f)}`)],
    det: rows ? [writing(x + w * 0.18, y + h * 0.5, w * 0.62, rows, h * 0.15, seed)] : [],
  };
}

/** The shade inside a folded corner: strokes square to the fold, none of them past it. (x, y) is
 *  the corner's own top left, f its side. */
export function foldHatch(x, y, f, step = 7.5, gap = 3) {
  const g = gap * Math.SQRT1_2;
  let d = "";
  for (let t = step * 1.6; t < 2 * f - step * 0.8; t += step * Math.SQRT2) {
    const a = t <= f ? [0, t] : [t - f, f], b = [t / 2, t / 2];
    if (b[0] - a[0] > 2 * g + 1) d += `M${P(x + a[0] + g, y + a[1] - g)}L${P(x + b[0] - g, y + b[1] + g)}`;
  }
  return path_(d);
}

/** Dashes along a path of points: the place of something that is not there. */
export function dashes(pts, on = 15, off = 10) {
  let d = "";
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], L = Math.hypot(x2 - x1, y2 - y1);
    for (let t = 0; t < L; t += on + off) d += `M${P(x1 + ((x2 - x1) * t) / L, y1 + ((y2 - y1) * t) / L)}L${P(x1 + ((x2 - x1) * Math.min(L, t + on)) / L, y1 + ((y2 - y1) * Math.min(L, t + on)) / L)}`;
  }
  return path_(d);
}
export const dashedBox = (x, y, w, h, on, off) => dashes([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], on, off);

export { hatch, hatchCircle };
