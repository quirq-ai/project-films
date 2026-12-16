// Writes a plate with its own view box, for drawings that are not 1600 by 1000 (writePlate in
// lib.mjs always is). Classes on the shapes: pf paper, bf the shaded inside, bk the back wall.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { P, path_ } from "./lib.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
export function write(id, title, { x, y, w, h }, layers, keyed = {}) {
  const g = (cls, sw, items) => (items?.length ? `<g class="${cls}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">\n${items.join("\n")}\n</g>` : "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" fill="none" stroke="currentColor" data-plate="${id}" aria-label="${title}">
${g("L-con", 1.2, layers.con)}
${g("L-main", layers.mainW ?? 2.4, layers.main)}
${g("L-det", layers.detW ?? 1.2, layers.det)}
${g("L-acc", 3.2, layers.acc)}
${Object.entries(keyed).map(([k, { sw = 2.2, items }]) => g(`K K-${k}`, sw, items)).join("\n")}
</svg>
`;
  fs.writeFileSync(path.resolve(here, "..", `${id}.svg`), svg);
  console.log(`${id}.svg  ${(svg.length / 1024).toFixed(1)} KB  ${(svg.match(/<(path|line|circle|ellipse|rect|polyline|polygon)\b/g) ?? []).length} shapes`);
}
export const M = (...pts) => pts.map(([x, y], i) => `${i ? "L" : "M"}${P(x, y)}`).join("");
/** Many separate strokes as one path: they grow together. */
export const many = (list) => path_(list.map((pts) => M(...pts)).join(""));
/** Give a shape a class. */
export const cls = (c, s) => s.replace(/^<(\w+) /, `<$1 class="${c}" `);
/** Small circles as one path. */
export const dots = (list, r) => path_(list.map(([x, y]) => `M${P(x - r, y)}a${r},${r} 0 1 0 ${2 * r},0a${r},${r} 0 1 0 ${-2 * r},0`).join(""));
