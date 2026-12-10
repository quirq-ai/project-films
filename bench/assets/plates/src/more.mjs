// writePlate with extra named groups: the five layers as lib.mjs writes them, plus groups the
// scene draws on its own words (class X-<name>, never L-*, so k.drawPlate leaves them alone).
// Each extra group: { name, w, items, color } where color is a CSS variable the scene sets.
//
// Also: monoWidth(), the advance of a mono label (JetBrains Mono is 0.6 em a glyph).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { W, H } from "./lib.mjs";

export const monoWidth = (s, size, ls = 2) => s.length * (0.6 * size + ls) - ls;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function writePlateX(id, title, layers, extra = []) {
  const g = (cls, w, items, more = "") => `<g class="${cls}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${more}>\n${items.join("\n")}\n</g>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" fill="none" stroke="currentColor" data-plate="${id}" aria-label="${esc(title)}">
${g("L-con", 1.2, layers.con || [])}
${g("L-main", 2.6, layers.main || [])}
${g("L-det", 1.3, layers.det || [])}
${extra.map((x) => g(`X-${x.name}`, x.w ?? 2, x.items.map((i) => i.replace(/<text /g, '<text stroke="none" ')))).join("\n")}
${g("L-acc", 3.4, layers.acc || [])}
<g class="L-lbl" stroke="none">
${(layers.lbl || []).join("\n")}
</g>
</svg>
`;
  const here = path.dirname(fileURLToPath(import.meta.url));
  fs.writeFileSync(path.resolve(here, "..", `${id}.svg`), svg);
  console.log(`${id}.svg  ${(svg.length / 1024).toFixed(1)} KB`);
}
