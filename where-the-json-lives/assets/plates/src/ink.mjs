// ink: the drawing engine behind this film's plates (from the publish and subscribe film of the same
// batch, with Art added at the end). A Sheet keeps every line as points, in screen
// coordinates (1920 x 1080), so a plate is mounted at 1:1 over the whole frame and a label in a
// scene can be placed by the same numbers. cover(shape) takes out whatever has been drawn inside
// the shape so far: the thing in front hides the thing behind, the way an engraver leaves those
// lines out, and nothing needs a fill. Plain Node, no dependencies, deterministic.
//
// Layers (drawn on in this order by k.drawPlate): con 1.2, main 2.4, det 1.3, acc 3.2, then lbl.
// Any other layer name is a keyed group, written as <g class="K K-name">, which the scene reveals
// on a word of its own.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const r1 = (n) => Math.round(n * 10) / 10;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** Deterministic pseudo-random in [0,1) from integers. */
export const rand = (i, seed = 0) => ((Math.sin(i * 127.1 + seed * 311.7 + 11.3) * 43758.5453) % 1 + 1) % 1;

// ---------------------------------------------------------------- shapes, as points
// A shape is { pts: [[x, y], ...], closed }.
const S = (pts, closed = false) => ({ pts, closed });
export const line = (x1, y1, x2, y2) => S([[x1, y1], [x2, y2]]);
export const poly = (pts, closed = false) => S(pts, closed);
export const rect = (x, y, w, h) => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true);
export const arc = (cx, cy, rx, ry, a0, a1, step = 5) => {
  const n = Math.max(4, Math.ceil((Math.abs(a1 - a0) * Math.max(rx, ry)) / step));
  return S(Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  }));
};
export const circ = (cx, cy, r, ry = r) => {
  const n = Math.max(26, Math.ceil((Math.PI * 2 * Math.max(r, ry)) / 5));
  return S(Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i / n) * Math.PI * 2), cy + ry * Math.sin((i / n) * Math.PI * 2)]), true);
};
export const rrect = (x, y, w, h, r) => {
  const q = (cx, cy, a) => arc(cx, cy, r, r, a, a + Math.PI / 2, 3).pts;
  return S([...q(x + w - r, y + r, -Math.PI / 2), ...q(x + w - r, y + h - r, 0), ...q(x + r, y + h - r, Math.PI / 2), ...q(x + r, y + r, Math.PI)], true);
};
const bez = (p0, p1, p2, p3) => {
  const L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) + Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) + Math.hypot(p3[0] - p2[0], p3[1] - p2[1]);
  const n = Math.max(6, Math.min(60, Math.ceil(L / 6)));
  return Array.from({ length: n }, (_, i) => {
    const t = (i + 1) / n, u = 1 - t;
    return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]);
  });
};
/** Shapes from an SVG path string (M L H V C Q Z, absolute), placed: scale s, flip, then move. */
export function path_(d, { x = 0, y = 0, s = 1, flip = 1, rot = 0 } = {}) {
  const tok = d.match(/[MLHVCQZ]|-?\d*\.?\d+/g) ?? [];
  const out = [];
  let cur = null, p = [0, 0], i = 0, cmd = "";
  const num = () => Number(tok[i++]);
  const push = (q) => { cur.pts.push(q); p = q; };
  const k = s; // sampling happens in local units, scaled for length
  while (i < tok.length) {
    if (/[A-Z]/.test(tok[i])) cmd = tok[i++];
    if (cmd === "M") { p = [num(), num()]; cur = S([p]); out.push(cur); cmd = "L"; }
    else if (cmd === "L") push([num(), num()]);
    else if (cmd === "H") push([num(), p[1]]);
    else if (cmd === "V") push([p[0], num()]);
    else if (cmd === "C") { const a = [num(), num()], b = [num(), num()], c = [num(), num()]; for (const q of bez(p.map((v) => v * k), a.map((v) => v * k), b.map((v) => v * k), c.map((v) => v * k))) cur.pts.push(q.map((v) => v / k)); p = c; }
    else if (cmd === "Q") { const a = [num(), num()], c = [num(), num()]; const c1 = [p[0] + (2 / 3) * (a[0] - p[0]), p[1] + (2 / 3) * (a[1] - p[1])], c2 = [c[0] + (2 / 3) * (a[0] - c[0]), c[1] + (2 / 3) * (a[1] - c[1])]; for (const q of bez(p.map((v) => v * k), c1.map((v) => v * k), c2.map((v) => v * k), c.map((v) => v * k))) cur.pts.push(q.map((v) => v / k)); p = c; }
    else if (cmd === "Z") cur.closed = true;
  }
  const c = Math.cos(rot), n = Math.sin(rot);
  for (const sh of out) sh.pts = sh.pts.map(([a, b]) => { const u = a * s * flip, v = b * s; return [x + u * c - v * n, y + u * n + v * c]; });
  return out;
}
/** Move, scale, flip or turn shapes about (0, 0), then shift. */
export const place = (shapes, { x = 0, y = 0, s = 1, flip = 1, rot = 0 } = {}) => {
  const c = Math.cos(rot), n = Math.sin(rot);
  return shapes.map((sh) => S(sh.pts.map(([a, b]) => { const u = a * s * flip, v = b * s; return [x + u * c - v * n, y + u * n + v * c]; }), sh.closed));
};

// ---------------------------------------------------------------- clipping
const inside = ([x, y], P) => {
  let c = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const [xi, yi] = P[i], [xj, yj] = P[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const hits = (p, q, P) => {
  const ts = [], rx = q[0] - p[0], ry = q[1] - p[1];
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const a = P[j], b = P[i], sx = b[0] - a[0], sy = b[1] - a[1], d = rx * sy - ry * sx;
    if (Math.abs(d) < 1e-9) continue;
    const t = ((a[0] - p[0]) * sy - (a[1] - p[1]) * sx) / d, u = ((a[0] - p[0]) * ry - (a[1] - p[1]) * rx) / d;
    if (t > 0 && t < 1 && u >= 0 && u <= 1) ts.push(t);
  }
  return ts.sort((a, b) => a - b);
};
const box = (pts) => pts.reduce((b, [x, y]) => [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)], [1e9, 1e9, -1e9, -1e9]);
const apart = (a, b) => a[2] < b[0] || b[2] < a[0] || a[3] < b[1] || b[3] < a[1];
/** The parts of a shape outside (keep = false) or inside (keep = true) polygon P. */
export function cut(sh, P, keep = false, PB = box(P)) {
  if (apart(box(sh.pts), PB)) return keep ? [] : [sh];
  const pts = sh.closed ? [...sh.pts, sh.pts[0]] : sh.pts;
  const out = [];
  let run = null, touched = false;
  for (let i = 0; i < pts.length - 1; i++) {
    const p = pts[i], q = pts[i + 1], ts = [0, ...hits(p, q, P), 1];
    for (let j = 0; j < ts.length - 1; j++) {
      const a = ts[j], b = ts[j + 1];
      if (b - a < 1e-6) continue;
      const at = (t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
      if (inside(at((a + b) / 2), P) === keep) {
        if (!run) run = [at(a)];
        run.push(at(b));
      } else { touched = true; if (run) { out.push(S(run)); run = null; } }
    }
  }
  if (run) out.push(S(run));
  if (!touched && sh.closed) return [sh];
  // a closed shape cut once starts mid-run: join its tail to its head
  if (sh.closed && out.length > 1) {
    const h = out[0].pts[0], t = out[out.length - 1].pts.at(-1);
    if (Math.hypot(h[0] - t[0], h[1] - t[1]) < 0.01) { const last = out.pop(); out[0].pts = [...last.pts, ...out[0].pts.slice(1)]; }
  }
  return out.filter((o) => o.pts.length > 1);
}

/** Parallel strokes inside a shape: the engraver's tone. `fade` drops strokes towards one end. */
export function hatch(shape, gap = 8, angle = -45, { from = 0, to = 1, fade = 0, seed = 0 } = {}) {
  const P = Array.isArray(shape) ? shape : shape.pts, b = box(P);
  const a = (angle * Math.PI) / 180, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
  const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, R = Math.hypot(b[2] - b[0], b[3] - b[1]) / 2 + 2;
  const out = [];
  let i = 0;
  for (let o = -R + 2 * R * from; o <= -R + 2 * R * to; o += gap, i++) {
    if (fade && rand(i, seed) < fade) continue;
    out.push(...cut(line(cx + nx * o - dx * R, cy + ny * o - dy * R, cx + nx * o + dx * R, cy + ny * o + dy * R), P, true));
  }
  return out;
}
/** Dashes along a shape. */
export const dashes = (sh, on = 13, off = 9) => {
  const pts = sh.closed ? [...sh.pts, sh.pts[0]] : sh.pts, out = [];
  let run = [pts[0]], left = on, pen = true;
  for (let i = 0; i < pts.length - 1; i++) {
    let p = pts[i];
    const q = pts[i + 1];
    let L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    while (L > 1e-6) {
      const d = Math.min(L, left), m = [p[0] + ((q[0] - p[0]) * d) / L, p[1] + ((q[1] - p[1]) * d) / L];
      if (pen) run.push(m);
      left -= d; L -= d; p = m;
      if (left < 1e-6) {
        if (pen && run.length > 1) out.push(S(run));
        pen = !pen; left = pen ? on : off; run = [m];
      }
    }
  }
  if (pen && run.length > 1) out.push(S(run));
  return out;
};
export const ticks = (x1, y1, x2, y2, n, len = 8, every = 5, nrm = 1) => {
  const a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a) * nrm, ny = Math.cos(a) * nrm;
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t, L = i % every === 0 ? len * 1.9 : len;
    return line(x, y, x + nx * L, y + ny * L);
  });
};
export const head = (x, y, ang, s = 12) => poly([[x + s * Math.cos(ang + Math.PI - 0.4), y + s * Math.sin(ang + Math.PI - 0.4)], [x, y], [x + s * Math.cos(ang + Math.PI + 0.4), y + s * Math.sin(ang + Math.PI + 0.4)]]);
export const arrow = (x1, y1, x2, y2, s = 12) => [line(x1, y1, x2, y2), head(x2, y2, Math.atan2(y2 - y1, x2 - x1), s)];
/** Ruled strokes that read as a page of writing. */
export const writing = (x, y, w, rows, gap = 14, seed = 1) => Array.from({ length: rows }, (_, i) => line(x, y + i * gap, x + (i === rows - 1 ? w * (0.35 + 0.3 * rand(i, seed)) : w * (0.8 + 0.2 * rand(i, seed))), y + i * gap));

// ---------------------------------------------------------------- text
const txt = (cls, fam) => (x, y, s, { a = "start", size = 18, ls = 0, weight, cls: c = "", rot } = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}" font-size="${size}"${ls ? ` letter-spacing="${ls}"` : ""}${weight ? ` font-weight="${weight}"` : ""}${rot ? ` transform="rotate(${rot} ${r1(x)} ${r1(y)})"` : ""} class="${cls}${c ? " " + c : ""}" font-family="${fam}" fill="currentColor">${esc(s)}</text>`;
export const mono = txt("mono", "JetBrains Mono, monospace");
export const ital = txt("serif-i", "Newsreader, serif");
export const disp = txt("display", "Instrument Serif, serif");

// ---------------------------------------------------------------- the sheet
const WIDTH = { con: 1.2, main: 2.4, det: 1.3, acc: 3.2 };
export class Sheet {
  constructor(id, title) { this.id = id; this.title = title; this.items = []; this.text = []; this.w = { ...WIDTH }; }
  /** Draw shapes as one path on a layer. o: { w: stroke width, cls: class } */
  add(layer, shapes, o = {}) { this.items.push({ layer, sh: [shapes].flat(3), ...o }); return this; }
  /** Draw each shape as its own path, so the layer draws on piece by piece. */
  each(layer, shapes, o = {}) { for (const s of [shapes].flat(3)) this.add(layer, s, o); return this; }
  /** Take out what is already drawn inside the shape. `only` limits it to some layers. */
  cover(shape, only) {
    const P = shape.pts ?? shape, B = box(P);
    for (const it of this.items) if (!it.raw && !it.keep && (!only || only.includes(it.layer))) it.sh = it.sh.flatMap((s) => cut(s, P, false, B));
    return this;
  }
  /** Cover, then draw the shape's own outline. */
  solid(layer, shape, o) { this.cover(shape); return this.add(layer, shape, o); }
  /** Text or any other markup, on a layer (default: the labels). */
  put(markup, layer = "lbl") { this.items.push({ layer, raw: [markup].flat().join("\n"), sh: [] }); return this; }
  save() {
    const d = (sh) => "M" + sh.pts.map(([x, y]) => `${r1(x)},${r1(y)}`).join("L") + (sh.closed ? "Z" : "");
    const groups = new Map([["con", []], ["main", []], ["det", []], ["acc", []], ["lbl", []]]);
    for (const it of this.items) {
      if (!groups.has(it.layer)) groups.set(it.layer, []);
      if (it.raw !== undefined) groups.get(it.layer).push(it.raw);
      else if (it.sh.length) groups.get(it.layer).push(`<path${it.cls ? ` class="${it.cls}"` : ""}${it.w ? ` stroke-width="${it.w}"` : ""} d="${it.sh.map(d).join("")}"/>`);
    }
    const g = [...groups].map(([name, items]) => {
      const cls = WIDTH[name] ? `L-${name}` : name === "lbl" ? "L-lbl" : `K K-${name}`;
      return `<g class="${cls}" stroke-width="${this.w[name] ?? 2.4}" stroke-linecap="round" stroke-linejoin="round"${name === "lbl" ? ' stroke="none"' : ""}>\n${items.join("\n")}\n</g>`;
    });
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" fill="none" stroke="currentColor" data-plate="${this.id}" aria-label="${esc(this.title)}">\n${g.join("\n")}\n</svg>\n`;
    const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", `${this.id}.svg`);
    fs.writeFileSync(out, svg);
    const n = [...groups.values()].flat().length;
    console.log(`${this.id}.svg  ${(svg.length / 1024).toFixed(0)} KB, ${n} pieces`);
  }
}

// ---------------------------------------------------------------- art for the scenes
/** The same drawing calls, but as markup: for a thing that moves (the umbrella, a hand, a hat), drawn
 *  over a plate in a scene. Its closed shapes take a fill class, and hide what they pass. */
export class Art {
  constructor() { this.list = []; }
  add(cls, shapes, o = {}) { this.list.push({ cls, sh: [shapes].flat(3), ...o }); return this; }
  each(cls, shapes, o = {}) { for (const s of [shapes].flat(3)) this.add(cls, s, o); return this; }
  raw(markup) { this.list.push({ raw: markup }); return this; }
  cover() { return this; } // later shapes are painted over earlier ones
  solid(cls, shape, o) { return this.add(cls, shape, o); }
  svg() {
    const d = (sh) => "M" + sh.pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join("L") + (sh.closed ? "Z" : "");
    return this.list.map((it) => it.raw ?? `<path class="${it.cls}"${it.w ? ` stroke-width="${r1(it.w)}"` : ""} d="${it.sh.map(d).join("")}"/>`).join("");
  }
}
