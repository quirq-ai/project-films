// The map of descriptions (assets/plates/src/map-geo.mjs) with the lab's real dots on it. It stands
// in one place in frames 10, 12 and 13, so the viewer sees one map fall to a spot and open again.

import { chartSvg, RIM } from "../../assets/plates/src/map-geo.mjs";

export const MAP = { x: 412, y: 520, r: 262 };
const n = (v) => Math.round(v * 10) / 10;

/** A map centred at (x, y). `dots` is svg drawn over it, in pixels from its centre, y down. */
export const map = ({ id, x, y, r, lod = 2, sw = 2.3, dots = "", cls = "", style = "" }) =>
  `<svg class="en mach ${cls}" id="${id}" style="left:${x}px;top:${y}px;--sw:${sw}px;${style}" width="10" height="10"><g class="chart">${chartSvg({ r, lod })}</g>${dots}</svg>`;

/** Descriptions [x, y] on the lab's flat view, as pixels on a map of radius r (its up is up). */
export const onMap = (pts, r) => pts.map(([x, y]) => [n((x / RIM) * r), n((-y / RIM) * r)]);

/** 312 dots, placed at `pts` (pixels). Each is a circle at the origin with a translate. */
export const dotsSvg = (id, pts, { rad = 5.2, cls = "dt" } = {}) => `<g id="${id}">${pts.map(([x, y]) => `<circle class="${cls}" r="${rad}" transform="translate(${x} ${y})"/>`).join("")}</g>`;
export const dotCss = (s) => `${s} .dt { fill: var(--link); fill-opacity: .62; stroke: none; }`;

/** Steps of a run as one compact attribute: [[step, x0, y0, x1, y1, ...], ...], in pixels. */
export const runAttr = (map, steps, r) => JSON.stringify(steps.map((s) => [Number(s), ...onMap(map[s], r).flat()]));
