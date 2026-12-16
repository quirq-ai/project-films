// phone: A PLAIN PHONE, for frames 15 and 17. It stands in the yard between the stations on a small
// prop, because it belongs to neither: your friend's way to the page is not your wire and not your
// rails. Nothing on it is anybody's design; what its screen shows is drawn by the scenes
// (PHONE in world-geo.mjs).
//
//   node assets/plates/src/phone.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { line, circle, rect, path_, hatch } from "./lib.mjs";
import { PHONE as H } from "./world-geo.mjs";

const parts = [];
const part = (key, ...layers) => parts.push(`<g class="K K-${key}">\n${layers.map(([cls, w, ...marks]) => `<g class="${cls}" stroke-width="${w}">${marks.flat(Infinity).join("")}</g>`).join("\n")}\n</g>`);
const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const r = H.x + H.w, b = H.y + H.h, cx = H.x + H.w / 2;

// the prop behind it, and its shadow on the ground
part("prop", ["m", 2.2, path_(`M${r - 4} ${H.y + 236}L${r + 34} ${b - 2}M${r - 4} ${H.y + 246}L${r + 27} ${b - 2}M${r + 22} ${b - 1}h18`)], ["c", 1.3, path_(seq(15, (i) => `M${H.x + 10 + i * 15} ${b + 9}l-9 -7`).join(""))]);
part("body",
  ["f", 0, rect(H.x, H.y, H.w, H.h, 25)],
  ["m", 2.8, rect(H.x, H.y, H.w, H.h, 25)],
  ["m", 2, rect(H.x - 4, H.y + 74, 4, 26, 1.5), rect(H.x - 4, H.y + 108, 4, 26, 1.5), rect(r, H.y + 88, 4, 40, 1.5)],
  ["c", 1.1, hatch(r - 9, H.y + 30, 6, H.h - 60, 5), hatch(H.x + 30, b - 8, H.w - 60, 5, 5)]);
part("screen", ["s", 1.8, rect(H.x + 10, H.y + 11, H.w - 20, H.h - 22, 17)], ["d", 2, line(cx - 17, H.y + 21, cx + 17, H.y + 21), circle(cx + 30, H.y + 21, 2.4)], ["d", 2.4, line(cx - 24, b - 19, cx + 24, b - 19)]);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" data-plate="phone" aria-label="A plain phone on a small prop">
${parts.join("\n")}
</svg>
`;
const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "phone.svg");
fs.writeFileSync(out, svg);
console.log(`phone.svg  ${(svg.length / 1024).toFixed(1)} KB, ${parts.length} parts`);
