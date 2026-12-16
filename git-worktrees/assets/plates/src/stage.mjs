// The parts the room is made of, drawn in screen pixels: agents, trestle tables, what lies on
// them, bulbs, icons. A part is a keyed group <g class="K K-name"> with its strokes in three
// weights (m outline, d detail, a accent) and its text (t), and it is filled, so that a table
// hides the agent behind it. Scenes draw a part with H.draw and colour it in _room.mjs.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { P, hatch, line, circle, ellipse, rect, path_, polyline, mono, rand } from "./lib.mjs";
import { FLOOR, HEAD, TOP } from "./stage-geo.mjs";

export { P, hatch, line, circle, ellipse, rect, path_, polyline, mono, rand };

/** Give every shape in `items` a class (f: filled with the paper, n: no outline). */
export const cls = (c, ...items) => items.flat().join("").replace(/<(path|line|circle|ellipse|rect|polyline|polygon)\b/g, `<$1 class="${c}"`);
export const poly = (pts) => path_(pts.map(([x, y], i) => `${i ? "L" : "M"}${P(x, y)}`).join("") + "Z");
const g = (c, w, items) => (items.length ? `<g class="${c}" stroke-width="${w}">${items.join("")}</g>` : "");
/** One object: outline, detail, accent, text, in this order. */
export const part = ({ m = [], d = [], a = [], t = [], w = 2.3 }) => g("m", w, m) + g("d", 1.25, d) + g("a", 2.8, a) + (t.length ? `<g class="t" stroke="none">${t.join("")}</g>` : "");

/** Write assets/plates/<id>.svg: keyed parts, back to front, in screen pixels. */
export function writeStage(id, title, parts) {
  const body = Object.entries(parts).map(([k, html]) => `<g class="K K-${k}">${Array.isArray(html) ? html.join("") : html}</g>`).join("\n");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" data-plate="${id}" aria-label="${title}">\n${body}\n</svg>\n`;
  const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", `${id}.svg`);
  fs.writeFileSync(out, svg);
  console.log(`${id}.svg  ${(svg.length / 1024).toFixed(1)} KB`);
}

// ------------------------------------------------------------------ an agent
/** An automaton behind a table: a helmet with a round window, a collar, shoulders. */
export function agent(cx) {
  const y = HEAD, r = 32, b = TOP.back + 8;
  return [
    part({
      m: [
        cls("f", path_(`M${P(cx - 18, y + 37)}C${P(cx - 48, y + 40)} ${P(cx - 58, y + 52)} ${P(cx - 61, b)}L${P(cx + 61, b)}C${P(cx + 58, y + 52)} ${P(cx + 48, y + 40)} ${P(cx + 18, y + 37)}Z`)),
        cls("f", rect(cx - 20, y + 28, 40, 10, 4)),
        line(cx, y - r, cx, y - r - 9),
        cls("f", circle(cx, y - r - 13, 4.4)),
        cls("f", rect(cx - r - 8, y - 11, 12, 22, 3), rect(cx + r - 4, y - 11, 12, 22, 3)),
        cls("f", circle(cx, y, r)),
        cls("f", ellipse(cx, y, 22, 16)),
      ],
      d: [
        ellipse(cx, y, 26.5, 20.5),
        // shade on the right of the helmet and of the shoulders
        path_([0, 1, 2, 3, 4].map((i) => { const a = -0.62 + i * 0.31; return `M${P(cx + 27.5 * Math.cos(a), y + 22 * Math.sin(a) + (i - 2) * 2.2)}L${P(cx + 31 * Math.cos(a), y + 31 * Math.sin(a))}`; }).join("")),
        path_([0, 1, 2, 3, 4, 5, 6].map((i) => `M${P(cx + 30 + i * 4.4, y + 45 + i * i * 0.42)}L${P(cx + 26 + i * 4.4, b - 2)}`).join("")),
        path_(`M${P(cx, y + 42)}L${P(cx, b)}`),
        circle(cx - 33, y + 56, 3), circle(cx - 14, y - 27, 1.4), circle(cx + 14, y - 27, 1.4),
      ],
    }),
    `<g class="eyes"><circle class="ink" cx="${cx - 8.5}" cy="${y}" r="3.7"/><circle class="ink" cx="${cx + 8.5}" cy="${y}" r="3.7"/></g>`,
  ];
}

// ------------------------------------------------------------------ a trestle table
const leg = (x1, x2, y0, y1, w = 8) => cls("f", poly([[x1 - w / 2, y0], [x1 + w / 2, y0], [x2 + w / 2, y1], [x2 - w / 2, y1]]));
/** A trestle seen from the front: a beam and two splayed legs with a bar between them. */
export function trestle(x, splay, y0, y1 = FLOOR) {
  const at = (y) => splay * ((y - y0) / (y1 - y0)), bar = y0 + (y1 - y0) * 0.56;
  return {
    m: [leg(x - 7, x - splay, y0 + 9, y1), leg(x + 7, x + splay, y0 + 9, y1), cls("f", rect(x - at(bar) - 1, bar - 4, 2 * at(bar) + 2, 8)), cls("f", rect(x - 19, y0, 38, 10, 2))],
    d: [path_([0.2, 0.3, 0.4, 0.5, 0.64, 0.74, 0.84, 0.93].map((t) => `M${P(x + 4 + (splay - 7) * t, y0 + 9 + (y1 - y0 - 9) * t)}l7,-3`).join(""))],
  };
}
/** A plain table from x0 to x1 (its front edge): top, slab, and trestles at the given places. */
export function table(x0, x1, legs, { inset = 20, splay = 24, top = TOP, floor = FLOOR, seed = 1 } = {}) {
  const { back, front, slab } = top, w = x1 - x0;
  const tr = legs.map((x) => trestle(x, splay, front + slab, floor));
  // the grain: a few long strokes on the top, and the slab's edge in shade
  let grain = "";
  for (let i = 0; i < Math.max(4, w / 60); i++) {
    const t = 0.18 + 0.68 * rand(i, seed), y = back + (front - back) * t, l = 26 + 70 * rand(i, seed + 3), x = x0 + inset * (1 - t) + 14 + (w - 2 * inset - l - 20) * rand(i, seed + 7);
    grain += `M${P(x, y)}q${P(l / 2, -2.2)} ${P(l, 0)}`;
  }
  return part({
    m: [...tr.flatMap((t) => t.m), cls("f", poly([[x0 + inset, back], [x1 - inset, back], [x1, front], [x0, front]])), cls("f", rect(x0, front, w, slab, 1.5))],
    d: [...tr.flatMap((t) => t.d), path_(grain), hatch(x0 + 3, front + 2, w - 6, slab - 4, 7, -62)],
  });
}

// ------------------------------------------------------------------ what lies on a table
/** A few sheets lying on the top, bottom left corner at (x, y). */
export function papers(x, y, s = 1, n = 3) {
  const W = 52 * s, D = 22 * s, K = 9 * s, m = [], d = [];
  for (let i = n - 1; i >= 0; i--) {
    const X = x + i * 6 * s, Y = y - i * 5 * s;
    m.push(cls("f", poly([[X, Y], [X + W, Y], [X + W + K, Y - D], [X + K, Y - D]])));
  }
  for (let r = 0; r < 3; r++) { const t = 0.28 + r * 0.24; d.push(path_(`M${P(x + K * t + 7 * s, y - D * t)}L${P(x + K * t + (r === 2 ? 0.62 : 0.88) * W, y - D * t)}`)); }
  return part({ m, d, w: s > 1.5 ? 2.3 : 2 });
}
/** A letter tray with one sheet in it, bottom left corner at (x, y). */
export function tray(x, y, s = 1) {
  const q = (dx, dy) => P(x + dx * s, y - dy * s);
  return part({
    m: [cls("f", path_(`M${q(0, 11)}L${q(6, 26)}L${q(42, 26)}L${q(48, 11)}Z`)),
      cls("f", path_(`M${q(6, 9)}L${q(10, 22)}L${q(38, 22)}L${q(42, 9)}Z`)),
      cls("f", path_(`M${q(0, 0)}L${q(0, 11)}L${q(14, 11)}Q${q(17, 5)} ${q(24, 5)}Q${q(31, 5)} ${q(34, 11)}L${q(48, 11)}L${q(48, 0)}Z`))],
    d: [path_(`M${q(14, 18.5)}L${q(34, 18.5)}M${q(12.5, 15)}L${q(31, 15)}`), path_([0, 1, 2, 3].map((i) => `M${q(38 + i * 2.6, 1.6)}l${P(1.6 * s, -7.4 * s)}`).join(""))],
    w: s > 1.5 ? 2.3 : 2,
  });
}
/** A signpost that stands on a table: a foot, a pole with a knob, and a board with a pointed end
 *  that turns around the pole. (x, y) is the middle of the foot. */
export function post(x, y, h, { foot = 10, up = 11 } = {}) {
  const top = y - foot - h - up;
  return part({
    m: [cls("f", path_(`M${P(x - 17, y)}Q${P(x - 14, y - 7)} ${P(x - 5, y - 7)}L${P(x + 5, y - 7)}Q${P(x + 14, y - 7)} ${P(x + 17, y)}Z`)), cls("f", rect(x - 3, top, 6, y - 7 - top)), cls("f", circle(x, top - 4, 4.4))],
    w: 2,
  });
}
export function board(x, y, w, h, { foot = 10, names = [], size = 18 } = {}) {
  const t = y - foot - h, p = h * 0.34, L = x - w / 2, R = x + w / 2, q = 4;
  const name = (n) => mono(x - p * 0.36, t + h / 2 + size * 0.35, n, { anchor: "middle", size, ls: 0, weight: 600 });
  return part({
    m: [cls("f", poly([[L, t], [R - p, t], [R, t + h / 2], [R - p, t + h], [L, t + h]]))],
    d: [poly([[L + q, t + q], [R - p - q * 0.6, t + q], [R - q * 1.7, t + h / 2], [R - p - q * 0.6, t + h - q], [L + q, t + h - q]])],
    t: names.length === 1 ? [name(names[0])] : names.map((n) => name(n).replace("<text ", `<text data-name="${n}" `)),
    w: 2,
  });
}
/** A small plate that hangs from the table's edge on two hooks. */
export function plate(x, y, name, { w = 100, h = 28, size = 18, hook = 8 } = {}) {
  return part({
    m: [line(x - w * 0.32, y, x - w * 0.32, y + hook), line(x + w * 0.32, y, x + w * 0.32, y + hook), cls("f", rect(x - w / 2, y + hook, w, h, 3))],
    t: [mono(x, y + hook + h / 2 + size * 0.35, name, { anchor: "middle", size, ls: 0, weight: 500 })],
    w: 1.8,
  });
}
/** A bare bulb on its cord; (x, y) is the top of the socket. */
export function bulb(x, y, from) {
  return part({
    m: [line(x, from, x, y), cls("f", rect(x - 5.5, y, 11, 10, 2)), cls("f glass", path_(`M${P(x - 5.5, y + 10)}C${P(x - 6, y + 15)} ${P(x - 11, y + 17)} ${P(x - 11, y + 25)}A11,11 0 0 0 ${P(x + 11, y + 25)}C${P(x + 11, y + 17)} ${P(x + 6, y + 15)} ${P(x + 5.5, y + 10)}Z`))],
    d: [path_(`M${P(x - 5.5, y + 3.6)}L${P(x + 5.5, y + 3.6)}M${P(x - 5.5, y + 6.8)}L${P(x + 5.5, y + 6.8)}`), path_(`M${P(x - 4, y + 12)}L${P(x - 4, y + 23)}q2,-5 4,0q2,5 4,0L${P(x + 4, y + 12)}`)],
    w: 1.9,
  });
}

// ------------------------------------------------------------------ icons, on a 64 unit square
/** The five jobs' icons as path data: a key, a price tag, a parcel, a magnifying glass, a page. */
export const ICON = {
  login: ["M31,32a12.5,12.5 0 1 0 -25,0a12.5,12.5 0 1 0 25,0", "M23.5,32a5,5 0 1 0 -10,0a5,5 0 1 0 10,0", "M31,32H58", "M46,32V42", "M55,32V40"],
  prices: ["M8,12q0,-4 4,-4H32L57,33L33,57L8,32Z", "M24,19.5a4.5,4.5 0 1 0 -9,0a4.5,4.5 0 1 0 9,0", "M27,37L38,26", "M33,43L44,32"],
  delivery: ["M9,22H55V55H9Z", "M9,22L16,10H48L55,22", "M26,22V36L32,32L38,36V22", "M26,22L29,10", "M38,22L35,10"],
  search: ["M44,27a17.5,17.5 0 1 0 -35,0a17.5,17.5 0 1 0 35,0", "M39,40L55,57", "M17,27a9.5,9.5 0 0 1 9.5,-9.5"],
  help: ["M13,6H40L52,18V58H13Z", "M40,6V18H52", "M25,30c0,-10 15,-10 15,-1c0,7 -7.5,6 -7.5,13", "M32.5,49v1"],
};
