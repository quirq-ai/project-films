// Placement and labels shared by the scenes.
// PL: a 1600x1000 plate at 0.9; its y 40 sits at screen y 150, its y 850 at 879.
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };
export const mount = (s, x, y) => ({ s, x, y, w: 1600 * s, h: 1000 * s });
export const box = (m) => `left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px`;
/** Plate units to screen pixels. */
export const at = (x, y, m = PL) => [+(m.x + x * m.s).toFixed(1), +(m.y + y * m.s).toFixed(1)];

/** What ran, for the FIG line: this Mac's compiler, its chip, and the flag of this frame. */
export const run = (flag) => `LOCAL RUN · APPLE CLANG 17 · ARM64 · ${flag}`;

/** Keyed groups take the ink; a scene recolours the ones it needs. */
export const keyedCss = (sc) => `
${sc} .plate-svg .K { color: var(--ink); }
${sc} .plate-svg .K text { fill: var(--ink); }
`;

/** The engraved line style for an SVG a scene draws itself. */
export const inkCss = (sel) => `
${sel} { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
${sel} path, ${sel} rect, ${sel} circle, ${sel} line { stroke-dasharray: 100 110; }
${sel} .d { stroke: var(--ink2); stroke-width: 1.4; }
${sel} .c { stroke: var(--con); stroke-width: 1.2; }
${sel} .a { stroke: var(--link); stroke-width: 3.2; }
${sel} text { stroke: none; fill: var(--ink); font: 500 20px/1 "JetBrains Mono", monospace; }
`;
