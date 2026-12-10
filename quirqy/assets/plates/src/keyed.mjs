// Keyed groups (after the book film's plates): parts of a plate that a scene reveals on a
// word of its own, kept out of the five layers so k.drawPlate leaves them alone. Each group
// is written as <g class="K K-<key> t-<tone>"> after the layers, its labels in a nested
// stroke-less group; the scene draws its strokes with k.draw and fades its text in on the
// word. Tones (main, det, con, acc) take their colour from the scene's CSS.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const WIDTH = { main: 2.6, det: 1.3, con: 1.2, acc: 3.4 };

/** Append keyed groups to an already written plate. groups: { key: { tone, items, texts } } */
export function appendKeyed(id, groups) {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const f = path.resolve(here, "..", `${id}.svg`);
  const body = Object.entries(groups)
    .map(([key, { tone = "main", w, items = [], texts = [] }]) =>
      `<g class="K K-${key} t-${tone}" stroke-width="${w ?? WIDTH[tone]}" stroke-linecap="round" stroke-linejoin="round">\n${items.join("\n")}\n<g class="K-lbl" stroke="none">${texts.join("")}</g>\n</g>`)
    .join("\n");
  const svg = fs.readFileSync(f, "utf8").replace(/<\/svg>\s*$/, `${body}\n</svg>\n`);
  fs.writeFileSync(f, svg);
}
