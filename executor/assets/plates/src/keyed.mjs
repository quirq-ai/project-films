// Keyed groups: parts of a plate that a scene reveals on a word of its own, kept out of the
// five layers so k.drawPlate leaves them alone. Each group is written as
// <g class="K K-<key>" ...> after the layers; the scene draws its strokes with k.draw and
// fades its text in on the word. Colours come from the scene's CSS (currentColor).
// (The pattern of the Book film's plates, book/assets/plates/src/keyed.mjs.)

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Append keyed groups to an already written plate. groups: { key: { w, items: [svg] } } */
export function appendKeyed(id, groups) {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const f = path.resolve(here, "..", `${id}.svg`);
  const body = Object.entries(groups)
    .map(([key, { w = 2.4, items }]) => `<g class="K K-${key}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">\n${items.join("\n")}\n</g>`)
    .join("\n");
  const svg = fs.readFileSync(f, "utf8").replace(/<\/svg>\s*$/, `${body}\n</svg>\n`);
  fs.writeFileSync(f, svg);
}

/** A straight dashed edge as one path of short subpaths (they grow together when drawn). */
export function dashed(x1, y1, x2, y2, on = 14, off = 9) {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  const r = (n) => Math.round(n * 10) / 10;
  let d = "";
  for (let t = 0; t < L; t += on + off) {
    const e = Math.min(L, t + on);
    d += `M${r(x1 + ux * t)},${r(y1 + uy * t)}L${r(x1 + ux * e)},${r(y1 + uy * e)}`;
  }
  return `<path d="${d}"/>`;
}
