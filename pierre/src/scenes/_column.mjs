// The page as a column, shared by 02 and 03: one browser tab, and the page running on below it.
// Rows are 8.5 px apart, so the 47 that fit the real window (951 px of 20 px lines) are 47 here.
export const COL = { x: 150, y: 226, w: 560, bar: 32, pitch: 8.5, fit: 47, top: 266, rows: 72 };
COL.h = COL.bar + 8 + COL.fit * COL.pitch + 4; // the tab, down to its 47th row
COL.end = COL.top + COL.rows * COL.pitch; // where the drawing stops (the page does not)
const rnd = (i, s) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
/** One path a row: a code line with its indent, sometimes in two parts, sometimes empty. */
export const row = (i) => {
  const y = COL.top + (i + 0.5) * COL.pitch, x0 = COL.x + 34, inner = COL.w - 70;
  const ind = [0, 0, 26, 52, 52, 78, 52, 26][Math.floor(rnd(Math.floor(i / 3), 4) * 8)];
  if (rnd(i, 7) > 0.92) return `M${x0 + ind} ${y}h8`;
  const len = (0.22 + 0.6 * rnd(i, 1)) * (inner - ind), cut = rnd(i, 2) > 0.55 ? 0.3 + 0.4 * rnd(i, 3) : 0;
  return cut ? `M${x0 + ind} ${y}h${(len * cut).toFixed(1)}m10 0h${(len * (1 - cut)).toFixed(1)}` : `M${x0 + ind} ${y}h${len.toFixed(1)}`;
};
export const rowsPath = (cls, idp) => Array.from({ length: COL.rows }, (_, i) => `<path pathLength="100" class="${cls}"${idp ? ` id="${idp}${i}"` : ""} d="${row(i)}"/>`).join("");
/** The tab around the first 47 rows, drawn at the column's place. */
export const tabPaths = (p = `pathLength="100"`) => {
  const { x, y, w, h, bar } = COL, r = 10, b = y + bar;
  return `<path ${p} d="M${x + r} ${b}H${x + w - r}Q${x + w} ${b} ${x + w} ${b + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${b + r}Q${x} ${b} ${x + r} ${b}Z"/><path ${p} d="M${x + 20} ${b}L${x + 28} ${y + 8}Q${x + 30} ${y} ${x + 38} ${y}H${x + 168}Q${x + 176} ${y} ${x + 178} ${y + 8}L${x + 186} ${b}"/><path ${p} d="M${x + 152} ${y + 12}l9 9m0 -9l-9 9"/>`;
};
/** The tab's inside, filled: it covers the page behind it. */
export const tabFill = () => `<rect class="tf" x="${COL.x}" y="${COL.y + COL.bar}" width="${COL.w}" height="${COL.h - COL.bar}" rx="10"/>`;
/** The page's two edges, from under the tab to the end of the drawing. */
export const edges = (p = `pathLength="100"`) => `<path ${p} class="pe" d="M${COL.x + 14} ${COL.y + COL.h + 5}V${COL.end}"/><path ${p} class="pe" d="M${COL.x + COL.w - 14} ${COL.y + COL.h + 5}V${COL.end}"/>`;
export const columnCss = (s) => `
${s} .col { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke-linecap: round; stroke-linejoin: round; }
${s} .col path { stroke-dasharray: 100 110; }
${s} .col .ln { stroke: var(--ink2); stroke-width: 2.7; }
${s} .col .pe { stroke: var(--ink2); stroke-width: 1.6; }
${s} .col .win path { stroke: var(--ink); stroke-width: 3; }
${s} .col .tf { fill: var(--surface); stroke: none; }
${s} .fadeout { -webkit-mask-image: linear-gradient(180deg, #000 0, #000 ${COL.end - 120}px, transparent ${COL.end + 2}px); mask-image: linear-gradient(180deg, #000 0, #000 ${COL.end - 120}px, transparent ${COL.end + 2}px); }
`;
