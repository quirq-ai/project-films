// The film's one room, on the lab's own grid: 32 units a side, window in rows 2 to 14 and columns
// 4 to 28, table from row 26, a cup 8 wide and 7 tall standing on it at one of 25 places
// (lab/toy.py). Every picture in the film is this room, so the engraved photo, the toy's pixels
// and the real table share their places. Everything is given in units of u.

import { rand } from "./lib.mjs";

const n = (v) => Math.round(v * 100) / 100;
export const PLACE = 12; // where the cup of the film's photo stands
export const CARD = { x: 15, y: 14.1, w: 9, h: 14.5 }; // the card that covers the rest of it

/** Where the leaves hang: branches into the window from its corners, leaves on alternate sides. */
export function leafSpots(lod = 2) {
  const branches = [
    { p: [[4, 3.1], [10, 1.9], [15.4, 6.4]], k: lod > 1 ? 10 : lod ? 7 : 4 },
    { p: [[28, 2.5], [21, 2.7], [17.3, 7.6]], k: lod > 1 ? 9 : lod ? 6 : 3 },
    { p: [[4, 13.2], [8.5, 12.6], [13.8, 9.6]], k: lod > 1 ? 8 : lod ? 5 : 3 },
    { p: [[28, 12.9], [24, 12.6], [18.4, 10.6]], k: lod > 1 ? 8 : lod ? 5 : 3 },
  ];
  const out = [];
  branches.forEach(({ p: [a, b, c], k }, bi) => {
    for (let i = 0; i < k; i++) {
      const t = 0.1 + (0.9 * i) / (k - 1), q = 1 - t;
      const x = q * q * a[0] + 2 * q * t * b[0] + t * t * c[0], y = q * q * a[1] + 2 * q * t * b[1] + t * t * c[1];
      const dx = 2 * q * (b[0] - a[0]) + 2 * t * (c[0] - b[0]), dy = 2 * q * (b[1] - a[1]) + 2 * t * (c[1] - b[1]);
      const along = (Math.atan2(dy, dx) * 180) / Math.PI;
      const side = i === k - 1 ? 0 : i % 2 ? 1 : -1;
      out.push({ x, y, a: along + side * (42 + 26 * rand(i, bi + 3)), l: (lod > 1 ? 2.1 : lod ? 2.5 : 3.1) * (0.82 + 0.36 * rand(i, bi + 11)), b: bi });
    }
  });
  return { spots: out, branches: branches.map(({ p }) => p) };
}

/** One leaf drawn from its stem at (0,0) along +x, l long. */
const leaf = (l, det) => {
  const w = l * 0.3;
  return `<path class="fb" d="M0,0C${n(l * 0.22)},${n(-w)} ${n(l * 0.7)},${n(-w * 0.95)} ${n(l)},0C${n(l * 0.7)},${n(w * 0.95)} ${n(l * 0.22)},${n(w)} 0,0Z"/>${det ? `<path class="d" d="M${n(l * 0.06)},0L${n(l * 0.86)},0"/>` : ""}`;
};

/** The window with its leaves. `id` makes the clip unique. Leaves are <g class="lf"> in a placed group. */
export function windowSvg({ u, id, lod = 2 }) {
  const { spots, branches } = leafSpots(lod);
  const U = (v) => n(v * u);
  const R = (x, y, w, h, c = "", rx = 0) => `<rect class="${c}" x="${U(x)}" y="${U(y)}" width="${U(w)}" height="${U(h)}"${rx ? ` rx="${rx}"` : ""}/>`;
  const out = [];
  out.push(`<clipPath id="${id}-cl"><rect x="${U(4)}" y="${U(2)}" width="${U(24)}" height="${U(12)}"/></clipPath>`);
  out.push(R(3.4, 1.4, 25.2, 13.2, "fb m"));
  out.push(R(4, 2, 24, 12, "d"));
  out.push(`<g clip-path="url(#${id}-cl)"><g class="tree">`);
  if (lod) for (const [a, b, c] of branches) out.push(`<path class="m" d="M${U(a[0])},${U(a[1])}Q${U(b[0])},${U(b[1])} ${U(c[0])},${U(c[1])}"/>`);
  spots.forEach((s, i) => out.push(`<g transform="translate(${U(s.x)} ${U(s.y)}) rotate(${n(s.a)})"><g class="lf">${leaf(s.l * u, lod > 1 || (lod && i % 2 === 0))}</g></g>`));
  out.push("</g></g>");
  // glazing bars, then the sill
  out.push(R(15.75, 2, 0.5, 12, "fb d"), R(4, 7.75, 24, 0.5, "fb d"));
  out.push(R(2.9, 14.6, 26.2, 0.75, "fb m"));
  return out.join("");
}

/** The table, seen from the front: a narrow top, the edge, the board and the dark below. `w` is its width in u. */
export function tableSvg({ u, x = 0, w = 32, h = 32, lod = 2, under = true }) {
  const U = (v) => n(v * u);
  const out = [];
  out.push(`<path class="fb" stroke="none" d="M${U(x)},${U(25.4)}H${U(x + w)}V${U(h)}H${U(x)}Z"/>`);
  out.push(`<path class="m" d="M${U(x)},${U(25.4)}H${U(x + w)}"/><path class="m" d="M${U(x)},${U(27.1)}H${U(x + w)}"/><path class="d" d="M${U(x)},${U(28.3)}H${U(x + w)}"/>`);
  if (lod) {
    let d = "";
    const rows = lod > 1 ? [25.85, 26.25, 26.7] : [26.2];
    rows.forEach((y, r) => {
      let cx = x + 0.6 + rand(r, 5) * 2;
      while (cx < x + w - 1.5) {
        const len = 2.5 + rand(Math.round(cx * 10), r) * 5;
        d += `M${U(cx)},${U(y)}H${U(Math.min(x + w - 0.4, cx + len))}`;
        cx += len + 1.2 + rand(Math.round(cx * 7), r + 2) * 3;
      }
    });
    out.push(`<path class="d" d="${d}"/>`);
  }
  if (under && lod) {
    // the shade under the table: lines that thin out downwards
    let d = "";
    const step = lod > 1 ? 0.42 : 0.8;
    for (let i = 0, y = 28.3 + step; y < h - 0.1; i++, y += step * (1 + i * 0.06)) d += `M${U(x)},${U(y)}H${U(x + w)}`;
    out.push(`<path class="d s" d="${d}"/>`);
  }
  return out.join("");
}

/** The cup at (0, 0) = the left edge of its body on the toy's grid; move it with a translate. */
export function cupSvg({ u, lod = 2, cls = "" }) {
  const U = (v) => n(v * u);
  const p = (x, y) => `${U(x)},${U(y)}`;
  const out = [`<g class="cup ${cls}">`];
  // handle
  out.push(`<path class="fb m" d="M${p(5.7, 20.6)}C${p(8.9, 19.9)} ${p(8.7, 24.6)} ${p(5.15, 24.3)}L${p(5.3, 23.5)}C${p(7.5, 23.6)} ${p(7.6, 21)} ${p(5.75, 21.4)}Z"/>`);
  // body and foot
  out.push(`<path class="fb m" d="M${p(1.5, 25.6)}C${p(1.6, 26.35)} ${p(4.4, 26.35)} ${p(4.5, 25.6)}L${p(4.5, 25.1)}H${U(1.5)}Z"/>`);
  out.push(`<path class="fb m" d="M${p(0, 19.6)}C${p(0.1, 22.6)} ${p(0.7, 24.6)} ${p(1.5, 25.2)}C${p(2.2, 25.65)} ${p(3.8, 25.65)} ${p(4.5, 25.2)}C${p(5.3, 24.6)} ${p(5.9, 22.6)} ${p(6, 19.6)}"/>`);
  if (lod) {
    // shading that follows the cup's right side
    const half = (y) => (y < 22 ? 3 - 0.1 * (y - 19.6) ** 1.1 : 2.76 - 0.205 * (y - 22) ** 1.45);
    let d = "";
    const k = lod > 1 ? 6 : 3;
    for (let i = 0; i < k; i++) {
      const f = (lod > 1 ? 0.48 : 0.56) + (0.44 * i) / (k - 1), y1 = 24.9 - 1.1 * (1 - i / (k - 1));
      const at = (y) => p(3 + f * half(y), y);
      d += `M${at(lod > 1 ? 22.5 : 20.9)}`;
      for (let j = 1; j <= 6; j++) d += `L${at((lod > 1 ? 22.5 : 20.9) + ((y1 - (lod > 1 ? 22.5 : 20.9)) * j) / 6)}`;
    }
    out.push(`<path class="d" d="${d}"/>`);
    if (lod > 1) out.push(`<path class="d" d="M${p(0.06, 21)}C${p(1.4, 21.75)} ${p(4.6, 21.75)} ${p(5.94, 21)}M${p(0.1, 21.4)}C${p(1.5, 22.15)} ${p(4.5, 22.15)} ${p(5.9, 21.4)}"/>`);
  }
  // rim and what is in it
  out.push(`<ellipse class="fb m" cx="${U(3)}" cy="${U(19.6)}" rx="${U(3)}" ry="${U(0.78)}"/>`);
  if (lod) out.push(`<ellipse class="d" cx="${U(3)}" cy="${U(19.72)}" rx="${U(2.6)}" ry="${U(0.5)}"/>`);
  out.push("</g>");
  return out.join("");
}

/** The cup's shadow on the table. */
export const shadowSvg = ({ u }) => {
  const U = (v) => n(v * u);
  let d = "";
  for (let i = 0; i < 5; i++) d += `M${U(4.4 - i * 0.1)},${U(25.75 + i * 0.2)}H${U(8.4 - i * 0.5)}`;
  return `<path class="d" d="${d}"/>`;
};

/** A whole picture: 32u square, the cup at `cup` (-1 for none). */
export function roomSvg({ u, id, cup = PLACE, lod = 2 }) {
  return `<g class="rm">${windowSvg({ u, id, lod })}${tableSvg({ u, lod })}${cup < 0 ? "" : `<g class="cupat" transform="translate(${n(cup * u)} 0)">${lod > 1 ? shadowSvg({ u }) : ""}${cupSvg({ u, lod })}</g>`}</g>`;
}
