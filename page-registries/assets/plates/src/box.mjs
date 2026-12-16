// Writes a plate of any size (lib.mjs writes 1600 x 1000 only), with its five layers and the keyed
// groups a scene reveals on words of its own: <g class="K K-name">.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const WIDTH = { con: 1.1, main: 2.3, det: 1, acc: 3 };
export function writeBox(id, title, w, h, layers, keyed = {}) {
  const g = (cls, sw, items) => `<g class="${cls}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">\n${items.join("\n")}\n</g>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" data-plate="${id}" aria-label="${title}">
${["con", "main", "det", "acc"].map((l) => g(`L-${l}`, WIDTH[l], layers[l] ?? [])).join("\n")}
<g class="L-lbl" stroke="none">
${(layers.lbl ?? []).join("\n")}
</g>
${Object.entries(keyed).map(([k, v]) => g(`K K-${k}`, v.w ?? 2, v.items)).join("\n")}
</svg>
`;
  fs.writeFileSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", `${id}.svg`), svg);
  console.log(`${id}.svg  ${(svg.length / 1024).toFixed(1)} KB, ${(svg.match(/<(path|line|circle|rect|ellipse)\b/g) ?? []).length} shapes`);
}
