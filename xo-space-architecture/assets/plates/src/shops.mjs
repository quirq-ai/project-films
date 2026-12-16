// The ten shops, engraved. Each is drawn from its own measures (u along the front, v up, o out of the
// wall) through a mapping, so the same shop can stand in the square, or be looked at straight on.
//
// Fills are classes, so the page colours them for day and night:
//   f front wall   s side wall   r roof   g glass   k a dark opening   p paper, the lightest tone
import { DEPTH } from "./square-geo.mjs";
import { r1 } from "./lib.mjs";

const D = DEPTH;
const el = (d, cls, sw) => `<path${cls ? ` class="${cls}"` : ""} stroke-width="${sw}" d="${d}"/>`;

/** Drawing tools for one shop, given its mapping L(u, v, o). */
export function tools(L) {
  const p = (a) => { const [x, y] = L(...a); return `${r1(x)},${r1(y)}`; };
  const T = {
    /** a closed face */
    face: (pts, cls, sw = 2) => el(pts.map((a, i) => (i ? "L" : "M") + p(a)).join("") + "Z", cls, sw),
    /** open lines: a list of lists of points */
    lines: (list, sw = 1.1, cls = "") => el(list.map((pts) => pts.map((a, i) => (i ? "L" : "M") + p(a)).join("")).join(""), cls, sw),
    box: (u0, v0, u1, v1, cls, sw = 1.5, o = 0) => T.face([[u0, v0, o], [u1, v0, o], [u1, v1, o], [u0, v1, o]], cls, sw),
    /** a path written in u, v (M L C Q Z, absolute), at a distance o from the wall */
    path: (d, sw = 1.3, cls = "", o = 0) => {
      const out = d.replace(/([MLCQ])([^MLCQZ]*)/g, (_, c, n) => {
        const v = n.trim().split(/[\s,]+/).map(Number), q = [];
        for (let i = 0; i < v.length; i += 2) q.push(p([v[i], v[i + 1], o]));
        return c + q.join(" ");
      });
      return el(out, cls, sw);
    },
    circle: (u, v, r, cls = "", sw = 1.3, o = 0) => {
      const c = 0.5523 * r;
      return T.path(`M${u + r} ${v} C${u + r} ${v + c} ${u + c} ${v + r} ${u} ${v + r} C${u - c} ${v + r} ${u - r} ${v + c} ${u - r} ${v} C${u - r} ${v - c} ${u - c} ${v - r} ${u} ${v - r} C${u + c} ${v - r} ${u + r} ${v - c} ${u + r} ${v} Z`, sw, cls, o);
    },
    /** an icon drawn in a 24 box (x right, y down), its middle at u, v, scaled k */
    icon: (paths, u, v, k, sw = 1.4, o = 0) => paths.map(([d, cls]) => {
      const q = d.replace(/([MLCQ])([^MLCQZ]*)/g, (_, c, n) => {
        const a = n.trim().split(/[\s,]+/).map(Number), z = [];
        for (let i = 0; i < a.length; i += 2) z.push(`${u + (a[i] - 12) * k} ${v - (a[i + 1] - 12) * k}`);
        return c + z.join(" ");
      });
      return T.path(q, sw, cls ?? "", o);
    }).join("\n"),
    /** the name on the front, lying in the wall */
    name: (text, u, v, size, o = 0, anchor = "middle") => {
      const [x, y] = L(u, v, o), [x1, y1] = L(u + 100, v, o), [x2, y2] = L(u, v - 100, o);
      const m = [(x1 - x) / 100, (y1 - y) / 100, (x2 - x) / 100, (y2 - y) / 100].map((n) => +n.toFixed(4));
      return `<text class="mono nm" stroke="none" fill="currentColor" font-family="JetBrains Mono, ui-monospace, monospace" font-size="${size}" font-weight="500" letter-spacing="0" text-anchor="${anchor}" transform="matrix(${m.join(" ")} ${r1(x)} ${r1(y)})">${text}</text>`;
    },
  };
  return T;
}

const ring = (x, y, r) => { const c = 0.5523 * r; return `M${x + r} ${y} C${x + r} ${y + c} ${x + c} ${y + r} ${x} ${y + r} C${x - c} ${y + r} ${x - r} ${y + c} ${x - r} ${y} C${x - r} ${y - c} ${x - c} ${y - r} ${x} ${y - r} C${x + c} ${y - r} ${x + r} ${y - c} ${x + r} ${y} Z`; };
export const ICONS = {
  bakery: [["M4 15 C2.6 9.6 7 7 12 7 C17 7 21.4 9.6 20 15 L19.4 17.6 L4.6 17.6 Z"], ["M8 8.4 L9.6 11.8 M12 7.6 L13.4 11.2 M16 8.4 L17.2 11.8"]],
  "bike-repair": [[ring(12, 12, 8)], [ring(12, 12, 1.6)], ["M12 4 L12 10.4 M12 13.6 L12 20 M4 12 L10.4 12 M13.6 12 L20 12 M6.4 6.4 L10.8 10.8 M13.2 13.2 L17.6 17.6 M17.6 6.4 L13.2 10.8 M10.8 13.2 L6.4 17.6"]],
  bookshop: [["M12 7.4 C9.4 5.4 6.4 5.4 3.4 6.4 L3.4 17.2 C6.4 16.2 9.4 16.2 12 18.2 C14.6 16.2 17.6 16.2 20.6 17.2 L20.6 6.4 C17.6 5.4 14.6 5.4 12 7.4 Z"], ["M12 7.4 L12 18.2 M6 9 L9.6 9.4 M6 12 L9.6 12.4 M14.4 9.4 L18 9 M14.4 12.4 L18 12"]],
  cinema: [[ring(12, 12, 8.2)], [ring(12, 7.9, 2)], [ring(8.4, 14, 2)], [ring(15.6, 14, 2)], [ring(12, 12, 0.7)]],
  florist: [[ring(12, 5.6, 2.7)], [ring(16, 8.5, 2.7)], [ring(14.5, 13, 2.7)], [ring(9.5, 13, 2.7)], [ring(8, 8.5, 2.7)], [ring(12, 9.6, 2), "p"], ["M12 15.6 L12 21 M12 19.4 C9.6 19.4 8.4 18.2 8 16.8"]],
  library: [["M5 18.6 L5 15.4 L19 15.4 L19 18.6 Z"], ["M6.6 15.4 L6.6 12 L18 12 L18 15.4"], ["M4.6 12 L4.6 8.4 L16.6 8.4 L16.6 12 Z"], ["M8 18.6 L8 15.4 M15.6 15.4 L15.6 12 M7.4 12 L7.4 8.4"]],
  "post-office": [["M4 6.8 L20 6.8 L20 17.4 L4 17.4 Z"], ["M4 6.8 L12 13.2 L20 6.8"]],
  school: [["M4.6 19.4 L6 14.8 L16 4.8 L19.2 8 L9.2 18 Z"], ["M13.8 7 L17 10.2 M6 14.8 L9.2 18"]],
  tailor: [[ring(6.4, 7, 2.7)], [ring(6.4, 17, 2.7)], ["M8.6 8.6 L20 16.6 M8.6 15.4 L20 7.4"]],
  "tea-shop": [["M7.4 9.6 C5.2 12 5.6 16.6 8.6 18.6 L14.8 18.6 C17.8 16.6 18.2 12 16 9.6 Z", "p"], ["M7.8 9.6 C9 7.2 14.4 7.2 15.6 9.6 M11.7 7.8 L11.7 6.2"], ["M6.2 14.6 C3.8 14.2 3.6 11.2 2 10.4"], ["M17 11.2 C21.2 10.4 21 16.4 16.8 15.8"]],
};

// ---------------------------------------------------------------- shared parts
const wall = (T, w, h) => [T.face([[0, 0, 0], [w, 0, 0], [w, h, 0], [0, h, 0]], "f", 2.2), T.lines([[[0, 7, 0], [w, 7, 0]]], 1)];
const side = (T, w, h, r) => [T.face(r ? [[w, 0, 0], [w, 0, -D], [w, h, -D], [w, h + r, -D / 2], [w, h, 0]] : [[w, 0, 0], [w, 0, -D], [w, h, -D], [w, h, 0]], "s", 2),
  T.lines(Array.from({ length: 9 }, (_, i) => [[w, 0, -(i + 1) * 10], [w, h * 0.96 + (r ? r * (1 - Math.abs((i + 1) * 10 - D / 2) / (D / 2)) : 0), -(i + 1) * 10]]), 0.7)];
/** a roof whose ridge runs along the street: only its front slope is seen */
const slope = (T, w, h, r) => {
  const rows = 5, out = [T.face([[-5, h - 3, 7], [w + 5, h - 3, 7], [w + 5, h + r, -D / 2], [-5, h + r, -D / 2]], "r", 2.2)];
  const pt = (u, t) => [u, h - 3 + (r + 3) * t, 7 - (D / 2 + 7) * t], tiles = [];
  for (let i = 1; i < rows; i++) out.push(T.lines([[pt(-5, i / rows), pt(w + 5, i / rows)]], 0.9));
  for (let i = 0; i < rows; i++) for (let u = (i % 2 ? 4 : 11); u < w + 3; u += 15) tiles.push([pt(u, i / rows), pt(u, (i + 1) / rows)]);
  out.push(T.lines(tiles, 0.7));
  return out;
};
/** a flat roof behind a low parapet */
const flat = (T, w, h) => [T.face([[0, h, 0], [w, h, 0], [w, h, -D], [0, h, -D]], "r", 2), T.face([[6, h, -6], [w - 6, h, -6], [w - 6, h, -D + 6], [6, h, -D + 6]], "", 0.9),
  T.lines(Array.from({ length: Math.floor((w - 20) / 14) }, (_, i) => [[14 + i * 14, h, -10], [14 + i * 14, h, -D + 10]]), 0.5)];
/** a striped awning from the wall at v1 out to v0 */
const awning = (T, u0, u1, v1, v0, out, n) => {
  const s = (u1 - u0) / n, a = [T.face([[u0, v1, 0], [u1, v1, 0], [u1, v0, out], [u0, v0, out]], "p", 1.8)], st = [];
  for (let i = 0; i < n; i += 2) a.push(T.face([[u0 + i * s, v1, 0], [u0 + (i + 1) * s, v1, 0], [u0 + (i + 1) * s, v0, out], [u0 + i * s, v0, out]], "t", 0.8));
  let d = `M${u0} ${v0}`;
  for (let i = 0; i < n; i++) d += ` Q${u0 + (i + 0.5) * s} ${v0 - 9} ${u0 + (i + 1) * s} ${v0}`;
  a.push(T.path(d + " Z", 1.5, "p", out));
  return a;
};
const door = (T, u0, u1, v1, { glass = true, arch = false } = {}) => {
  const m = (u0 + u1) / 2, a = [arch ? T.path(`M${u0} 4 L${u0} ${v1 - 10} Q${u0} ${v1} ${m} ${v1} Q${u1} ${v1} ${u1} ${v1 - 10} L${u1} 4 Z`, 1.6, "k") : T.box(u0, 4, u1, v1, "k", 1.6)];
  if (glass) a.push(T.box(u0 + 5, v1 * 0.46, u1 - 5, v1 - 7, "g", 1));
  a.push(T.lines([[[u0 + 5, 10, 0], [u1 - 5, 10, 0], [u1 - 5, v1 * 0.4, 0], [u0 + 5, v1 * 0.4, 0], [u0 + 5, 10, 0]]], 0.8), T.circle(u1 - 4, v1 * 0.43, 1.2, "p", 0.8));
  a.push(T.face([[u0 - 3, 4, 0], [u1 + 3, 4, 0], [u1 + 3, 0, 8], [u0 - 3, 0, 8]], "p", 1));
  return a;
};
const win = (T, u0, v0, u1, v1, cols = 3, rows = 2, cls = "g") => {
  const a = [T.box(u0, v0, u1, v1, cls, 1.7)], l = [];
  for (let i = 1; i < cols; i++) l.push([[u0 + ((u1 - u0) * i) / cols, v0, 0], [u0 + ((u1 - u0) * i) / cols, v1, 0]]);
  for (let i = 1; i < rows; i++) l.push([[u0, v0 + ((v1 - v0) * i) / rows, 0], [u1, v0 + ((v1 - v0) * i) / rows, 0]]);
  if (l.length) a.push(T.lines(l, 0.9));
  a.push(T.lines([[[u0 - 4, v0 - 3, 3], [u1 + 4, v0 - 3, 3]]], 1.8));
  return a;
};
const fascia = (T, s, v0, v1, size = 18) => [T.box(5, v0, s.w - 5, v1, "p", 1.3, 1), T.name(s.name, s.w / 2, v0 + (v1 - v0) / 2 - size * 0.34, size, 1)];
const disc = (T, s, v, r = 19, o = 3, u = s.w / 2) => [T.lines([[[u - 8, v - r - 5, o], [u - 8, v, o]], [[u + 8, v - r - 5, o], [u + 8, v, o]]], 1.6), T.circle(u, v, r, "p", 2, o), T.icon(ICONS[s.name], u, v, r / 14.6, 1.4, o)];

// ---------------------------------------------------------------- the shops
/** A plain little house, the same tools: no name, no sign. */
export function houseArt(s, L) {
  const T = tools(L), { w, h } = s, d = s.depth, r = 34;
  const pt = (u, t) => [u, h - 2 + (r + 2) * t, 5 - (d / 2 + 5) * t], tiles = [];
  for (let i = 0; i < 3; i++) for (let u = i % 2 ? 3 : 10; u < w + 2; u += 15) tiles.push([pt(u, i / 3), pt(u, (i + 1) / 3)]);
  return [T.face([[w, 0, 0], [w, 0, -d], [w, h, -d], [w, h + r, -d / 2], [w, h, 0]], "s", 1.8),
    T.face([[18, h + 6, -14], [30, h + 6, -14], [30, h + 48, -14], [18, h + 48, -14]], "f", 1.5), T.face([[30, h + 6, -14], [30, h + 6, -24], [30, h + 48, -24], [30, h + 48, -14]], "s", 1.2), T.face([[18, h + 48, -14], [30, h + 48, -14], [30, h + 48, -24], [18, h + 48, -24]], "k", 1.2),
    T.face([pt(-4, 0), pt(w + 4, 0), pt(w + 4, 1), pt(-4, 1)], "r", 1.9), T.lines([[pt(-4, 1 / 3), pt(w + 4, 1 / 3)], [pt(-4, 2 / 3), pt(w + 4, 2 / 3)]], 0.8), T.lines(tiles, 0.6),
    T.face([[0, 0, 0], [w, 0, 0], [w, h, 0], [0, h, 0]], "f", 1.9), T.lines([[[0, 6, 0], [w, 6, 0]]], 0.9),
    ...win(T, 12, 20, 42, 50, 2, 2, "g awaylit"), ...door(T, 70, 94, 50)].join("\n");
}

const ART = {
  bakery(T, s) {
    const { w, h } = s, loaf = (u, v) => `M${u} ${v} C${u} ${v + 8} ${u + 15} ${v + 8} ${u + 15} ${v} Z`;
    return [...side(T, w, h, 42), ...slope(T, w, h, 42), ...wall(T, w, h), ...win(T, 12, 14, 86, 60, 3, 1), T.path([0, 1, 2, 3].map((i) => loaf(15 + i * 17.5, 16)).join(" "), 1, "p"), T.lines([[[12, 34, 0], [86, 34, 0]]], 1), T.path([0, 1, 2, 3].map((i) => loaf(15 + i * 17.5, 36)).join(" "), 1, "p"),
      ...door(T, 100, 128, 60), ...awning(T, 6, 94, 80, 62, 22, 8), ...fascia(T, s, 83, 106), ...disc(T, s, h + 20)];
  },
  "bike-repair"(T, s) {
    const { w, h } = s, rolls = Array.from({ length: 6 }, (_, i) => [[14, 46 + i * 4, 0], [94, 46 + i * 4, 0]]);
    return [...side(T, w, h), ...flat(T, w, h), ...wall(T, w, h), T.box(14, 4, 94, 70, "k", 1.7), T.circle(38, 18, 12, "", 1.3), T.circle(70, 18, 12, "", 1.3), T.path("M38 18 L48 34 L66 34 L56 17 L38 18 M48 34 L56 17 M70 18 L64 38 L60 38 M45 37 L52 37", 1.4), T.box(14, 46, 94, 70, "p", 1.2), T.lines(rolls, 0.8),
      ...door(T, 106, 132, 60), ...fascia(T, s, 76, 99), ...disc(T, s, h + 20)];
  },
  bookshop(T, s) {
    const { w, h } = s, spines = (u0, v0) => Array.from({ length: 9 }, (_, i) => [[u0 + i * 4.4, v0, 0], [u0 + i * 4.4 + (i % 4 === 3 ? 2 : 0), v0 + 12 + (i * 7) % 5, 0]]);
    return [...side(T, w, h, 44), ...slope(T, w, h, 44), ...wall(T, w, h), ...win(T, 11, 14, 53, 74, 1, 3), ...win(T, 89, 14, 131, 74, 1, 3), T.lines([...[16, 36, 56].flatMap((v) => [...spines(14, v), ...spines(92, v)])], 1.3), ...door(T, 58, 84, 68), T.lines([[[6, 80, 4], [w - 6, 80, 4]]], 2), ...fascia(T, s, 87, 111), ...disc(T, s, h + 20)];
  },
  cinema(T, s) {
    const { w, h } = s, bulbs = Array.from({ length: 11 }, (_, i) => T.circle(14 + i * 12.2, 66, 2, "p", 1, 26));
    return [...side(T, w, h), ...flat(T, w, h), ...wall(T, w, h), T.box(22, 4, 72, 56, "k", 1.6), T.box(78, 4, 128, 56, "k", 1.6), T.lines([[[47, 4, 0], [47, 56, 0]], [[103, 4, 0], [103, 56, 0]]], 1.2), T.box(27, 22, 43, 50, "g", 1), T.box(51, 22, 67, 50, "g", 1), T.box(83, 22, 99, 50, "g", 1), T.box(107, 22, 123, 50, "g", 1),
      T.lines([[[24, 96, 0], [24, h - 6, 0]], [[34, 96, 0], [34, h - 6, 0]], [[w - 24, 96, 0], [w - 24, h - 6, 0]], [[w - 34, 96, 0], [w - 34, h - 6, 0]]], 1.2),
      T.face([[8, 92, 0], [w - 8, 92, 0], [w - 8, 92, 26], [8, 92, 26]], "r", 1.5), T.face([[8, 62, 26], [w - 8, 62, 26], [w - 8, 92, 26], [8, 92, 26]], "p", 1.9), T.face([[w - 8, 62, 0], [w - 8, 62, 26], [w - 8, 92, 26], [w - 8, 92, 0]], "s", 1.5), ...bulbs, T.name(s.name, w / 2, 73, 18, 26), ...disc(T, s, h + 6, 19, 1)];
  },
  florist(T, s) {
    const { w, h } = s, pot = (u, o) => [T.path(`M${u} 0 L${u - 2} 13 L${u + 14} 13 L${u + 12} 0 Z`, 1.3, "p", o), T.path([[2, 20], [8, 24], [13, 19]].map(([a, b]) => `M${u + 6} 13 Q${u + 5} ${b - 4} ${u + a} ${b}`).join(" "), 1, "", o), ...[[2, 21], [8, 25], [13, 20]].map(([a, b]) => T.circle(u + a, b, 3, "p", 1, o))];
    return [...side(T, w, h, 40), ...slope(T, w, h, 40), ...wall(T, w, h), ...win(T, 48, 14, 128, 60, 4, 1), T.path([54, 70, 86, 102, 116].map((u) => `M${u} 14 C${u - 4} 26 ${u + 8} 26 ${u + 4} 14 M${u + 2} 24 L${u + 2} 34`).join(" "), 1), ...[56, 72, 88, 104, 118].map((u) => T.circle(u, 38, 4, "p", 1)), ...door(T, 12, 38, 60), ...awning(T, 42, 134, 80, 62, 20, 8), ...fascia(T, s, 83, 106), ...pot(58, 24), ...pot(84, 24), ...pot(110, 24), ...disc(T, s, h + 20)];
  },
  library(T, s) {
    const { w, h } = s, col = (u) => [T.box(u, 10, u + 9, 74, "p", 1.4, 10), T.lines([[[u + 3, 12, 10], [u + 3, 72, 10]], [[u + 6, 12, 10], [u + 6, 72, 10]]], 0.6), T.box(u - 2, 72, u + 11, 77, "p", 1.1, 10)];
    return [T.face([[w, 0, 0], [w, 0, -D], [w, h, -D], [w, h, 0]], "s", 2), T.face([[w + 4, h, 10], [w + 4, h, -D], [w / 2, h + 36, -D], [w / 2, h + 36, 10]], "r", 2), T.lines([1, 2, 3, 4].map((i) => [[w + 4 - (i * (w / 2 + 4)) / 5, h + (36 * i) / 5, 10], [w + 4 - (i * (w / 2 + 4)) / 5, h + (36 * i) / 5, -D]]), 0.7),
      ...wall(T, w, h), T.face([[0, 0, 16], [w, 0, 16], [w, 5, 16], [0, 5, 16]], "p", 1.2), T.face([[4, 5, 16], [w - 4, 5, 16], [w - 4, 10, 10], [4, 10, 10]], "p", 1.2), ...door(T, 62, 92, 66, { arch: true }), ...win(T, 22, 26, 46, 66, 2, 2), ...win(T, 108, 26, 132, 66, 2, 2), ...[6, 48, 97, 139].flatMap(col),
      T.box(0, 77, w, h, "p", 1.8, 10), T.name(s.name, w / 2, 88, 19, 10), T.face([[-5, h, 12], [w + 5, h, 12], [w / 2, h + 38, 12]], "f", 2.2), T.circle(w / 2, h + 14, 10, "p", 1.5, 12), T.icon(ICONS.library, w / 2, h + 14, 0.66, 1, 12)];
  },
  "post-office"(T, s) {
    const { w, h } = s;
    return [...side(T, w, h), ...flat(T, w, h), ...wall(T, w, h), ...win(T, 10, 16, 48, 66, 2, 2), ...win(T, 94, 16, 132, 66, 2, 2), ...door(T, 57, 85, 66, { arch: true }), T.lines([[[0, 78, 3], [w, 78, 3]], [[0, 74, 3], [w, 74, 3]], [[0, h - 5, 4], [w, h - 5, 4]]], 1.2), ...fascia(T, s, 84, 107), ...disc(T, s, h + 18),
      T.path("M14 0 L14 26 C14 33 28 33 28 26 L28 0 Z", 1.5, "p", 26), T.lines([[[17, 22, 26], [25, 22, 26]], [[14, 4, 26], [28, 4, 26]]], 1.4)];
  },
  school(T, s) {
    const { w, h } = s, t0 = w / 2 - 13, t1 = w / 2 + 13;
    return [...side(T, w, h, 44), ...slope(T, w, h, 44), ...wall(T, w, h), ...win(T, 10, 22, 46, 70, 2, 3), ...win(T, 96, 22, 132, 70, 2, 3), ...door(T, 56, 86, 66, { arch: true }), ...fascia(T, s, 80, 103), ...disc(T, s, h + 20),
      T.lines([[[w - 18, h + 8, -4], [w - 18, h + 62, -4]]], 1.8), T.path(`M${w - 18} ${h + 62} C${w - 8} ${h + 66} ${w + 2} ${h + 56} ${w + 12} ${h + 61} L${w + 12} ${h + 45} C${w + 2} ${h + 40} ${w - 8} ${h + 50} ${w - 18} ${h + 46} Z`, 1.4, "p", -4)].filter(() => t0 < t1);
  },
  tailor(T, s) {
    const { w, h } = s;
    return [T.face([[w, 0, 0], [w, 0, -D], [w, h, -D], [w, h, 0]], "s", 2), T.lines(Array.from({ length: 8 }, (_, i) => [[w, 0, -(i + 1) * 11], [w, h, -(i + 1) * 11]]), 0.7), T.face([[w, h, 0], [w, h, -D], [w / 2, h + 34, -D], [w / 2, h + 34, 0]], "r", 2),
      T.face([[0, 0, 0], [w, 0, 0], [w, h, 0], [w - 18, h, 0], [w - 18, h + 14, 0], [w - 40, h + 14, 0], [w - 40, h + 30, 0], [40, h + 30, 0], [40, h + 14, 0], [18, h + 14, 0], [18, h, 0], [0, h, 0]], "f", 2.2), T.lines([[[0, 7, 0], [w, 7, 0]]], 1),
      ...win(T, 12, 12, 78, 72, 1, 1), T.path("M45 16 L45 30 M37 16 L53 16 M36 34 C40 30 50 30 54 34 C50 42 52 48 56 56 C50 62 40 62 34 56 C38 48 40 42 36 34 Z M45 60 L45 66", 1.5, "p"), T.path("M18 62 L28 62 M18 58 L26 58 M62 62 L72 62 M64 58 L72 58", 1), ...door(T, 92, 120, 66), ...fascia(T, s, 80, 103), T.circle(w / 2, h + 6, 18, "p", 2, 1), T.icon(ICONS.tailor, w / 2, h + 6, 1.16, 1.5, 1)];
  },
  "tea-shop"(T, s) {
    const { w, h } = s;
    return [...side(T, w, h, 44), T.face([[24, h + 12, -20], [42, h + 12, -20], [42, h + 66, -20], [24, h + 66, -20]], "f", 1.8), T.face([[42, h + 12, -20], [42, h + 12, -36], [42, h + 66, -36], [42, h + 66, -20]], "s", 1.5), T.face([[24, h + 66, -20], [42, h + 66, -20], [42, h + 66, -36], [24, h + 66, -36]], "k", 1.5), ...slope(T, w, h, 44), ...wall(T, w, h),
      T.face([[6, 0, 8], [102, 0, 8], [128, 0, 74], [-20, 0, 74]], "glow", 0), `<g class="pane">${win(T, 12, 13, 96, 60, 1, 1, "g lit").join("")}</g>`, ...door(T, 108, 136, 60), ...awning(T, 6, 102, 80, 62, 22, 8), ...fascia(T, s, 83, 106), ...disc(T, s, h + 21, 21)];
  },
};

export const shopArt = (s, L) => ART[s.name](tools(L), s).join("\n");
/** The single parts, for the plates that take a shop to pieces. */
export const parts = { wall, side, slope, flat, awning, door, win, fascia, disc };
