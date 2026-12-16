// Taken over unchanged from the Kafka film of this series (kafka/assets/plates/src/engrave.mjs).
// engrave: the drawing engine behind this film's plates. A drawing is a list of strokes and faces,
// painted back to front in one oblique projection. A face hides whatever was drawn before it, the
// way an engraver leaves out the lines behind a box, so nothing needs a fill and every plate keeps
// the film's light and its draw-on. Plain Node, no dependencies, deterministic.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { P } from "./lib.mjs";

// ---------------------------------------------------------------- the one projection
// X runs right, Y runs away from us (drawn up and to the right), Z runs up.
export const A = 0.3;
export const B = 0.62;
/** A view: p(X, Y, Z) gives plate coordinates. (ox, oy) is where the world's origin lands. */
export const view = (ox, oy, s = 1) => Object.assign((X, Y = 0, Z = 0) => [ox + s * (X + A * Y), oy - s * (Z + B * Y)], { s, ox, oy });

// ---------------------------------------------------------------- curves, as points
export const arc = (cx, cy, r, a0, a1, step = 5) => {
  const n = Math.max(6, Math.ceil((Math.abs(a1 - a0) * r) / step));
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
};
export const ell = (cx, cy, rx, ry, a0 = 0, a1 = Math.PI * 2, step = 5) => {
  const n = Math.max(10, Math.ceil((Math.abs(a1 - a0) * Math.max(rx, ry)) / step));
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });
};
export const circ = (cx, cy, r, step = 5) => arc(cx, cy, r, 0, Math.PI * 2, step);
export const bez = (p0, p1, p2, p3, n = 18) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, u = 1 - t;
    return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]);
  });
export const spiral = (cx, cy, r0, r1, turns, a0 = 0, step = 5) => {
  const total = turns * Math.PI * 2, n = Math.ceil((total * (r0 + r1)) / 2 / step);
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, a = a0 + total * t, r = r0 + (r1 - r0) * t;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
};

// ---------------------------------------------------------------- polygons
const inPoly = ([x, y], poly) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const segDist = ([x, y], [x1, y1], [x2, y2]) => {
  const dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy;
  const t = L ? Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / L)) : 0;
  return Math.hypot(x - x1 - t * dx, y - y1 - t * dy);
};
const bbox = (pts) => pts.reduce((b, [x, y]) => [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)], [1e9, 1e9, -1e9, -1e9]);
const cross = (p, q, a, b) => {
  const rx = q[0] - p[0], ry = q[1] - p[1], sx = b[0] - a[0], sy = b[1] - a[1], d = rx * sy - ry * sx;
  if (Math.abs(d) < 1e-9) return null;
  const t = ((a[0] - p[0]) * sy - (a[1] - p[1]) * sx) / d, u = ((a[0] - p[0]) * ry - (a[1] - p[1]) * rx) / d;
  return t > 0 && t < 1 && u >= 0 && u <= 1 ? t : null;
};
const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];

/** Parallel strokes inside a polygon: the engraver's tone. Returns a list of two-point lines. */
export function hatch(poly, gap = 9, angle = -45, from = 0, to = 1) {
  const a = (angle * Math.PI) / 180, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
  const b = bbox(poly), cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, R = Math.hypot(b[2] - b[0], b[3] - b[1]) / 2 + 2;
  const out = [];
  for (let o = -R + 2 * R * from; o <= -R + 2 * R * to; o += gap) {
    const p = [cx + nx * o - dx * R, cy + ny * o - dy * R], q = [cx + nx * o + dx * R, cy + ny * o + dy * R];
    const ts = [];
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const t = cross(p, q, poly[j], poly[i]);
      if (t !== null) ts.push(t);
    }
    ts.sort((m, n) => m - n);
    for (let i = 0; i + 1 < ts.length; i += 2) if (ts[i + 1] - ts[i] > 0.002) out.push([lerp(p, q, ts[i]), lerp(p, q, ts[i + 1])]);
  }
  return out;
}

// ---------------------------------------------------------------- the sheet
const EPS = 0.7; // a line on the edge of a face is the edge, not behind it
const hides = (f, pt) => {
  const [x, y] = pt, b = f.box;
  if (x < b[0] || x > b[2] || y < b[1] || y > b[3] || !inPoly(pt, f.poly)) return false;
  for (let i = 0, j = f.poly.length - 1; i < f.poly.length; j = i++) if (segDist(pt, f.poly[j], f.poly[i]) < EPS) return false;
  return true;
};

function visible(pts, faces) {
  const runs = [];
  let run = null;
  for (let i = 0; i + 1 < pts.length; i++) {
    const p = pts[i], q = pts[i + 1], sb = bbox([p, q]), ts = [0, 1];
    const near = faces.filter((f) => !(f.box[0] > sb[2] || f.box[2] < sb[0] || f.box[1] > sb[3] || f.box[3] < sb[1]));
    for (const f of near) for (let k = 0, j = f.poly.length - 1; k < f.poly.length; j = k++) {
      const t = cross(p, q, f.poly[j], f.poly[k]);
      if (t !== null) ts.push(t);
    }
    ts.sort((m, n) => m - n);
    for (let k = 0; k + 1 < ts.length; k++) {
      if (ts[k + 1] - ts[k] < 1e-6) continue;
      if (near.some((f) => hides(f, lerp(p, q, (ts[k] + ts[k + 1]) / 2)))) { run = null; continue; }
      const end = lerp(p, q, ts[k + 1]);
      if (!run) { run = [lerp(p, q, ts[k]), end]; run.seg = i; runs.push(run); }
      else if (run.seg === i) run[run.length - 1] = end;
      else { run.push(end); run.seg = i; }
    }
  }
  return runs.filter((r) => r.length > 2 || Math.hypot(r[1][0] - r[0][0], r[1][1] - r[0][1]) > 1.2);
}
const dOf = (runs) => runs.map((r) => "M" + r.map(([x, y]) => P(x, y)).join("L")).join("");

export class Sheet {
  constructor() { this.items = []; }
  /** Lines that draw on together, as one path. layer: con, main, det, acc, or a key for a part
   *  that a scene reveals by itself. */
  add(layer, lines, w) { if (lines.length) this.items.push({ layer, lines, w }); return this; }
  stroke(layer, pts, closed = false, w) { return this.add(layer, [closed ? [...pts, pts[0]] : pts], w); }
  /** A face: hides everything drawn before it. */
  face(poly) { this.items.push({ poly, box: bbox(poly) }); return this; }
  /** SVG paths by layer, with the hidden lines taken out. */
  out() {
    const by = {};
    this.items.forEach((it, i) => {
      if (!it.lines) return;
      const faces = this.items.slice(i + 1).filter((x) => x.poly);
      const runs = it.lines.flatMap((l) => visible(l, faces));
      if (runs.length) (by[it.layer] ??= []).push(`<path${it.w ? ` stroke-width="${it.w}"` : ""} d="${dOf(runs)}"/>`);
    });
    return by;
  }
}

/** Write a plate. Layers draw on with k.drawPlate; every other key is a part a scene reveals
 *  itself, as <g class="K K-key">. `under` parts (light) sit below the lines. */
export function writeSheet(id, title, sheet, { lbl = [], under = {}, over = {}, weights = {} } = {}) {
  const by = sheet.out();
  const g = (cls, w, items) => `<g class="${cls}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">\n${(items ?? []).join("\n")}\n</g>`;
  const keyed = (o) => Object.entries(o).map(([key, { w = 2.4, items }]) => g(`K K-${key}`, w, items)).join("\n");
  const extra = Object.fromEntries(Object.entries(by).filter(([k]) => !["con", "main", "det", "acc"].includes(k)).map(([k, items]) => [k, { w: weights[k] ?? 2.4, items }]));
  for (const [k, v] of Object.entries(over)) extra[k] = extra[k] ? { w: v.w ?? extra[k].w, items: [...extra[k].items, ...v.items] } : v;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" fill="none" stroke="currentColor" data-plate="${id}" aria-label="${title}">
${keyed(under)}
${g("L-con", 1.2, by.con)}
${g("L-main", 2.6, by.main)}
${g("L-det", 1.3, by.det)}
${g("L-acc", 3.4, by.acc)}
<g class="L-lbl" stroke="none">
${lbl.join("\n")}
</g>
${keyed(extra)}
</svg>
`;
  const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", `${id}.svg`);
  fs.writeFileSync(out, svg);
  console.log(`${id}.svg  ${(svg.length / 1024).toFixed(1)} KB`);
}
