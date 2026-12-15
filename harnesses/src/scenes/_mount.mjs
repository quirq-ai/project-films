// Placement shared by the scenes.
/** A 1600x1000 plate at 0.9: plate (x, y) lands at screen (240 + 0.9x, 114 + 0.9y). */
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };
/** The wide mount, for drawings that run across the whole frame: (120 + 1.05x, 60 + 1.05y). */
export const WIDE = { s: 1.05, x: 120, y: 60, w: 1680, h: 1050 };
/** One to one: plate (x, y) lands at screen (160 + x, 40 + y). */
export const ONE = { s: 1, x: 160, y: 40, w: 1600, h: 1000 };
/** Mount a plate so that its point (px, py) lands at screen (cx, cy), at scale s. */
export const at = (cx, cy, s, px = 800, py = 500) => ({ s, x: cx - px * s, y: cy - py * s, w: 1600 * s, h: 1000 * s });
export const box = (m) => `left:${m.x.toFixed(1)}px;top:${m.y.toFixed(1)}px;width:${m.w.toFixed(1)}px;height:${m.h.toFixed(1)}px`;

/** Strokes drawn straight into a scene: give shapes pathLength="100" (the L constant). */
export const L = 'pathLength="100"';
export const inkCss = (sc) => `
${sc} .ink { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
${sc} .ink path, ${sc} .ink line, ${sc} .ink rect, ${sc} .ink circle, ${sc} .ink ellipse, ${sc} .ink polyline { stroke-dasharray: 100 110; }
${sc} .ink .d { stroke: var(--ink2); stroke-width: 1.5; }
${sc} .ink .a { stroke: var(--link); stroke-width: 3; }
${sc} .ink .c { stroke: var(--con); stroke-width: 1.4; }
${sc} .ink text { stroke: none; fill: currentColor; }
${sc} .plate { position: absolute; }
${sc} .plate-svg .K { color: var(--ink); }
${sc} .plate-svg .K text { fill: currentColor; }
${sc} .small { position: absolute; font: 400 18px/27px "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--muted); white-space: nowrap; }
`;
