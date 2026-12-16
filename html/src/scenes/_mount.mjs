// Where the plates sit on the screen. A plate is 1600 x 1000; `at(m, x, y)` gives the screen position
// of one of its points, so type set over a plate stays on it.
export const PL = { s: 0.9, x: 240, y: 114 }; // the usual place
export const BOOK = { s: 0.98, x: 176, y: 24 }; // the rule book, larger (06, 22)
export const box = (m) => `left:${m.x}px;top:${m.y}px;width:${1600 * m.s}px;height:${1000 * m.s}px`;
export const at = (m, x, y) => [+(m.x + x * m.s).toFixed(1), +(m.y + y * m.s).toFixed(1)];
/** Keyed groups take the ink, and the accent where a scene names them. */
export const keyedCss = (sc, accent = []) => `
${sc} .plate-svg .K { color: var(--ink); }
${sc} .plate-svg .K text { fill: var(--ink); }
${accent.map((k) => `${sc} .plate-svg .K-${k} { color: var(--link); }\n${sc} .plate-svg .K-${k} text { fill: var(--link); }`).join("\n")}
`;
// The book's two pages, as boxes for type (screen pixels).
export const LEFT = { x: 392, y: 246, w: 510 };
export const RIGHT = { x: 1030, y: 246, w: 500 };
export const bookCss = (sc) => `
${sc} .pw { position: absolute; ${box(BOOK)}; }
${sc} .plate-book .L-acc path { fill: color-mix(in oklab, var(--link) 18%, var(--bg)); }
${sc} .pg { position: absolute; white-space: nowrap; color: var(--ink); }
${sc} .pg.sec { font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
${sc} .pg.ttl { font: var(--display-w) 56px/1 var(--display); }
${sc} .rl { position: absolute; height: 2px; background: var(--ink); transform-origin: 0 50%; }
${sc} .wr { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink2); stroke-width: 1.4; opacity: .62; }
${sc} .wr path { stroke-dasharray: 100 110; }
`;
