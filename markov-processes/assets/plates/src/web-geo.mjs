// The small made-up web of lab/web.py, drawn: 96 pages, 216 links, each page as big as the share
// of the visits it has after a given round. Used in frame 02 (small) and frame 09 (the plate).

import fs from "node:fs";
import { rand } from "./lib.mjs";

export const WEB = JSON.parse(fs.readFileSync(new URL("../../../lab/web.json", import.meta.url), "utf8"));
const n = (v) => Math.round(v * 10) / 10;
/** Where each page is, on a sheet h high (its width is h * ASPECT). */
export const ASPECT = WEB.sheet[0] / WEB.sheet[1];
export const places = (h) => WEB.pos.map(([x, y]) => [n(x * h), n(y * h)]);
/** Radius by share: the area is the share. At round 0 every page has the same. */
export const radius = (share, unit) => unit * Math.sqrt(share);

/** A link as a slight bow from the edge of one page to the edge of the other. */
export function linkPath(a, b, ra, rb, i) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  const x1 = a[0] + ux * ra, y1 = a[1] + uy * ra, x2 = b[0] - ux * rb, y2 = b[1] - uy * rb, bow = (rand(i, 3) - 0.5) * 0.24 * L;
  return `M${n(x1)},${n(y1)}Q${n((x1 + x2) / 2 - uy * bow)},${n((y1 + y2) / 2 + ux * bow)} ${n(x2)},${n(y2)}`;
}

/** A page of the web: the same card as everywhere in the film, of the area of a circle of radius r. */
export const pageMark = (r, cls = "no") => {
  const w = n(r * 1.68), h = n(r * 1.86), x = n(-w / 2), y = n(-h / 2);
  const lines = r > 13 ? [0.24, 0.5, 0.68, 0.82].map((f, i) => `M${n(x + w * 0.16)},${n(y + h * f)}H${n(x + w * (i === 3 ? 0.56 : 0.84))}`).join("") : "";
  return `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${n(Math.min(5, r * 0.2))}"/>${lines ? `<path class="${cls}-l" d="${lines}"/>` : ""}`;
};
