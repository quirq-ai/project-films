// The heap of frames 09 and 10: the forty remarks of lab/notes.txt, the oldest at the bottom, in
// the order they were typed. Each is the film's card with its own words on it. Ours is the
// first, so it lies lowest, at the left.

import fs from "node:fs";
import { esc } from "./_esc.mjs";

export const NOTES = fs.readFileSync(new URL("../../lab/notes.txt", import.meta.url), "utf8").trim().split("\n").map((l) => {
  const [when, text] = l.split(" | ");
  return { when, text };
});
const W = 238, H = 64, F = 15, SIZE = 18.5, MAX = 28;
const rand = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const wrap = (t) => {
  const out = [""];
  for (const w of t.split(" ")) { const l = out[out.length - 1]; if (l && (l + " " + w).length > MAX) out.push(w); else out[out.length - 1] = l ? l + " " + w : w; }
  return out.length > 2 ? [out[0], out[1].replace(/[.,]?$/, " ...")] : out;
};
// Rows from the floor up: how many cards, and from where to where their middles lie. Ours lies by
// itself at the left end of the lowest row, so that its first words can be read.
const ROWS = [[8, 1316, 1684], [8, 1292, 1672], [7, 1300, 1646], [6, 1318, 1610], [4, 1346, 1572], [3, 1372, 1536], [2, 1408, 1496], [1, 1450, 1450]];
/** Where each card comes to rest: [x, y, turn], by its number in the notes. */
export const REST = [[1121, 558, -3]];
{
  let i = 1;
  ROWS.forEach(([n, x0, x1], r) => {
    const y = 558 - r * 40;
    for (let k = 0; k < n; k++, i++) {
      const t = n === 1 ? 0.5 : k / (n - 1), lean = (t - 0.5) * 2;
      REST.push([x0 + t * (x1 - x0) + (k ? (rand(i, 1) - 0.5) * 20 : 0), y + (rand(i, 2) - 0.5) * 14 + Math.abs(lean) * 5, (rand(i, 3) - 0.5) * 14 + lean * 3]);
    }
  });
}
export const heapCard = (i, p, { at = REST[i], id = `${p}-n${i}` } = {}) => {
  const [x, y, a] = at, l = wrap(NOTES[i].text), me = i === 0;
  return `<g class="hc${me ? " me" : ""}" id="${id}" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${a.toFixed(1)})"><path class="b" d="M${-W / 2},${-H / 2}H${W / 2 - F}L${W / 2},${F - H / 2}V${H / 2}H${-W / 2}Z"/><path class="f" d="M${W / 2 - F},${-H / 2}V${F - H / 2}H${W / 2}Z"/>${l.map((t, k) => `<text data-layout-allow-overlap x="${-W / 2 + 11}" y="${l.length === 1 ? 6 : -7 + k * 23}">${esc(t)}</text>`).join("")}</g>`;
};
/** The cards themselves; the scene drops them in. Each sits in a holder of its own. */
export const heap = (p) => NOTES.map((_, i) => `<g class="hold" id="${p}-h${i}">${heapCard(i, p)}</g>`).join("\n");
export const heapCss = (sc) => `
${sc} .hc { color: var(--ink); }
${sc} .hc .b { fill: var(--surface); stroke: currentColor; stroke-width: 1.8; stroke-linejoin: round; }
${sc} .hc .f { fill: color-mix(in oklab, currentColor 16%, var(--surface)); stroke: currentColor; stroke-width: 1.4; stroke-linejoin: round; }
${sc} .hc text { font-family: var(--serif); font-weight: var(--serif-w); font-size: ${SIZE}px; fill: var(--ink); }
${sc} .hc.me { color: var(--link); } ${sc} .hc.me .b { fill: color-mix(in oklab, var(--link) 20%, var(--surface)); stroke-width: 2.6; }
`;
