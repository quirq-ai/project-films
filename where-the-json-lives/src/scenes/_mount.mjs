// Shared by the scenes. Every plate of this film is drawn in screen pixels, so it is mounted at 1:1
// over the whole frame (.pw) and a label is placed by the same numbers as the drawing. (From the
// publish and subscribe film of the same batch.)

/** A plate that two scenes mount brings its ids into the page twice. This gives one copy its own.
 * The layout check skips the drawing: cards and slips lie on top of it on purpose. */
export const own = (svg, sc) => svg.replace("<svg", "<svg data-layout-ignore").replace(/(id="|url\(#|href="#)(?=[\w-]+[")])/g, `$1s${sc}p-`);

/** Plates, their keyed groups and the few text styles every scene uses. */
export const base = (sc) => `
${sc} .fig { top: 148px; }
${sc} .pw, ${sc} .cam, ${sc} .win { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
${sc} .win { clip-path: inset(43px 47px 43px 47px); }
${sc} .plate-svg .K { color: var(--ink); }
${sc} .plate-svg .K text { fill: var(--ink); }
${["plate-svg", "over"].map((p) => `
${sc} .${p} .a { stroke: var(--link); }
${sc} .${p} .d2 { stroke: var(--ink2); }
${sc} .${p} .bg { fill: var(--bg); stroke: none; }
${sc} .${p} .dk { fill: color-mix(in oklab, var(--ink) 84%, var(--bg)); stroke: none; }
${sc} .${p} .lt { stroke: color-mix(in oklab, var(--ink) 42%, var(--bg)); }
${sc} .${p} .bf { fill: var(--bg); }
${sc} .${p} .sf { fill: var(--surface); }
${sc} .${p} .kt, ${sc} .${p} .af { fill: color-mix(in oklab, var(--link) 24%, var(--bg)); stroke: var(--link); }
${sc} .${p} .kf { fill: color-mix(in oklab, var(--link) 12%, var(--surface)); stroke: var(--link); }
${sc} .${p} .al { fill: var(--link); stroke: none; }
${sc} .${p} .halo { stroke: var(--bg); }
${sc} .${p} text { stroke: none; fill: var(--ink); }
${sc} .${p} text.ta { fill: var(--link); }
${sc} .${p} text.tm { fill: var(--muted); }`).join("")}
${sc} .over { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
${sc} .over .dr { stroke-dasharray: 100 110; }
${sc} .lab { position: absolute; font: 500 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .code { position: absolute; font: 500 24px/1.4 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; font-variant-ligatures: none; }
${sc} .note { position: absolute; font: italic var(--serif-w) 28px/1.28 var(--serif); color: var(--ink2); white-space: nowrap; }
${sc} .ttl { position: absolute; font: var(--display-w) 60px/1 var(--display); color: var(--ink); white-space: nowrap; letter-spacing: -0.005em; }
${sc} .big { position: absolute; font: var(--display-w) 120px/1 var(--display); color: var(--ink); white-space: nowrap; letter-spacing: -0.01em; }
${sc} .acc { color: var(--link); }
${sc} .c { text-align: center; } ${sc} .r { text-align: right; }
`;
/** Inline position: p(x, y, w). */
export const at = (x, y, w, h) => `style="left:${x}px;top:${y}px${w ? `;width:${w}px` : ""}${h ? `;height:${h}px` : ""}"`;
