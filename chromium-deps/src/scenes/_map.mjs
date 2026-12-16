// The map of Chrome, the same drawing in frames 08, 12 and 15: every file of a full build has its
// own place (assets/map/map.mjs draws it once, from the build's public log). A plot is a folder.

import fs from "node:fs";

export const map = JSON.parse(fs.readFileSync(new URL("../../assets/map/map.json", import.meta.url), "utf8"));
const nice = { pdfium: "PDFium" };

export const mapCss = (sc) => `
${sc} .map { position: absolute; left: ${map.x}px; top: ${map.y}px; width: ${map.w}px; height: ${map.h}px; }
${sc} .map img { position: absolute; left: 0; top: 0; width: ${map.w}px; height: ${map.h}px; display: block; }
${sc} .map .full { opacity: 0.8; }
${sc} .map svg { position: absolute; left: 0; top: 0; width: ${map.w}px; height: ${map.h}px; overflow: visible; }
${sc} .map .plot { fill: none; stroke: var(--con); stroke-width: 1; }
${sc} .map .mine { fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linejoin: round; stroke-dasharray: 100 110; }
${sc} .map .tint { fill: color-mix(in oklab, var(--link) 12%, transparent); stroke: none; }
${sc} .map .pn { position: absolute; font: 500 17px/20px "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
${sc} .map .pn.blue { color: var(--link); font-weight: 700; }
`;
const box = (p, g = 3) => `x="${p.x - g}" y="${p.y - (p.head ? 0 : g)}" width="${p.w + 2 * g}" height="${p.h + (p.head ? g : 2 * g)}"`;
/** The plots' outlines and names. under: pictures of marks that go beneath them. */
export function mapHtml(id, under = "", over = "") {
  const pdf = map.plots.find((p) => p.k === "pdfium");
  const plots = map.plots.map((p) => `<rect class="plot" ${box(p)}/>`).join("");
  const names = map.plots.filter((p) => p.head).map((p) => `<div class="pn${p.k === "pdfium" ? " blue" : ""}" data-k="${p.k}" data-layout-allow-overlap style="left:${p.x}px;top:${p.y}px">${nice[p.k] ?? p.k}</div>`).join("");
  return `<div class="map" id="${id}"><svg viewBox="0 0 ${map.w} ${map.h}"><g class="plots">${plots}</g><rect class="tint" ${box(pdf)}/></svg>${under}<svg viewBox="0 0 ${map.w} ${map.h}"><rect class="mine" pathLength="100" ${box(pdf)}/>${over}</svg>${names}</div>`;
}
export const marks = (name, id, full = "") => `<img class="marks ${full}" id="${id}" src="assets/map/${name}.png" alt="">`;
/** The middle of PDFium's plot, on the screen. */
export const PDF = { x: map.x + map.pdfium.x + map.pdfium.w / 2, y: map.y + map.pdfium.y + map.pdfium.h / 2 };
