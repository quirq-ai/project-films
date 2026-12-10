// Keyed groups: parts of a plate that a scene reveals on a word of its own, kept out of the
// five layers so k.drawPlate leaves them alone. Each group is written as
// <g class="K K-<key>" ...> after the layers; the scene draws its strokes with k.draw and
// fades its text in on the word. Colours come from the scene's CSS (currentColor). Text in a
// group gets stroke="none", as the label layer has, so it never inherits the group's stroke.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Append keyed groups to an already written plate. groups: { key: { w, items: [svg] } } */
export function appendKeyed(id, groups) {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const f = path.resolve(here, "..", `${id}.svg`);
  const body = Object.entries(groups)
    .map(([key, { w = 2.4, items }]) => `<g class="K K-${key}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">\n${items.map((s) => s.replace(/^<text /, '<text stroke="none" ')).join("\n")}\n</g>`)
    .join("\n");
  const svg = fs.readFileSync(f, "utf8").replace(/<\/svg>\s*$/, `${body}\n</svg>\n`);
  fs.writeFileSync(f, svg);
}
