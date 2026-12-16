// The lab's own data, and how its 32 by 32 pictures are printed: each pixel is a square of ink,
// the darker the bigger. Nothing is drawn by hand here; every square is a value in lab/data.json.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const lab = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../lab");
export const DATA = JSON.parse(fs.readFileSync(path.join(lab, "data.json"), "utf8"));
export const MORE = JSON.parse(fs.readFileSync(path.join(lab, "more.json"), "utf8"));
const n = (v) => Math.round(v * 100) / 100;

/** One picture as 32 rows of squares. Each row is one path, so a scene can print it row by row. */
export function rows(grid, cell, { from = 0, to = 32, skip } = {}) {
  let out = "";
  for (let y = from; y < to; y++) {
    let d = "";
    for (let x = 0; x < 32; x++) {
      if (skip?.(x, y)) continue;
      const s = cell * Math.sqrt(Math.max(0, 1 - grid[y][x])) * 0.96;
      if (s < 0.35) continue;
      const a = n((x + 0.5) * cell - s / 2), b = n((y + 0.5) * cell - s / 2), w = n(s);
      d += `M${a},${b}h${w}v${w}h${-w}z`;
    }
    out += `<path class="px" d="${d}"/>`;
  }
  return out;
}
export const inWindow = (x, y) => x >= 4 && x < 28 && y >= 2 && y < 14;

export const pixCss = (s) => `
${s} .tp { position: absolute; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.12), 0 30px 54px -28px rgba(28,27,24,.45); border-radius: 2px; }
${s} .tp svg { position: absolute; overflow: visible; }
${s} .px { fill: var(--ink); fill-opacity: .74; stroke: none; }
`;
/** A toy picture as a print. x, y: the picture's corner; cell: pixels per pixel. */
export function pic({ id, x, y, cell, grid, over = "", inner = "" }) {
  const w = 32 * cell, b = Math.max(5, Math.round(cell * 0.8));
  return `<div class="tp" id="${id}" style="left:${x - b}px;top:${y - b}px;width:${w + 2 * b}px;height:${w + 2 * b}px" data-layout-allow-overlap><svg style="left:${b}px;top:${b}px" width="${w}" height="${w}" viewBox="0 0 ${w} ${w}"><g class="rows">${rows(grid, cell)}</g>${inner}</svg>${over}</div>`;
}
