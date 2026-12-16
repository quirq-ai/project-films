// One block of dots, the same size on screen in frames 07 and 16: one dot is one try. Dots are
// drawn a row at a time, so that a count can fill the block the way one reads.
import { r1 } from "../../assets/plates/src/lib.mjs";

export const BLOCK = { x: 130, y: 226, w: 960, h: 552 };
const dot = (x, y, r) => `M${r1(x - r)},${r1(y)}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0`;
/** rows of dots from number `from` up to `to` (not included), as one path for each row. */
export const rows = ({ cols, pitch, r }, from, to, cls) => {
  const out = [];
  for (let row = Math.floor(from / cols); row * cols < to; row++) {
    let d = "", a = 1e9, b = 0;
    for (let i = Math.max(from, row * cols); i < Math.min(to, (row + 1) * cols); i++) { const x = BLOCK.x + (i - row * cols + 0.5) * pitch; a = Math.min(a, x - r); b = Math.max(b, x + r); d += dot(x, BLOCK.y + (row + 0.5) * pitch, r); }
    out.push(`<path class="${cls}" d="${d}"/>`);
  }
  return out.join("");
};
export const dotCss = (sc) => `
${sc} .dots { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
${sc} .dots .o { fill: none; stroke: var(--con); stroke-width: 1.6; }
${sc} .dots .f { fill: var(--ink); }
${sc} .dots .b { fill: var(--link); }`;
