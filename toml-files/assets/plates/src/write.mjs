// Writes a plate of this film: 1920 x 1080, so that it lies over the whole frame, in named groups
// (<g class="G G-name">) that a scene grows, dims or hides on its own.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** groups: [[name, width of its lines, [svg]], ...], the first one at the back. */
export function writeGroups(id, title, groups) {
  const body = groups.map(([n, w, items]) => `<g class="G G-${n}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">\n${items.join("\n")}\n</g>`).join("\n");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" fill="none" stroke="currentColor" data-plate="${id}" aria-label="${title}">\n${body}\n</svg>\n`;
  const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", `${id}.svg`);
  fs.writeFileSync(out, svg);
  console.log(`${id}.svg  ${(svg.length / 1024).toFixed(1)} KB`);
}
