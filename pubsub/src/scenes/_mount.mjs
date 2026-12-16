// Shared by the scenes. Every plate of this film is drawn in screen pixels, so it is mounted at 1:1
// over the whole frame (.pw) and a label is placed by the same numbers as the drawing.

/** A drawing helper's shapes (assets/plates/src/ink.mjs) as path data, for art drawn in a scene. */
export const pathOf = (...shapes) => shapes.flat(3).map((q) => `M${q.pts.map((p) => p.map((v) => +v.toFixed(1)).join(",")).join("L")}${q.closed ? "Z" : ""}`).join("");

/** A plate that two scenes mount brings its clip ids into the page twice, and a clip whose scene is over
 *  clips everything away. This gives the ids of one copy to the scene that mounts it. */
export const own = (svg, sc) => svg.replace(/(id="|url\(#)(?=[\w-]+[")])/g, `$1s${sc}p-`);

/** Plates, their keyed groups and the few text styles every scene uses. .win is the plate border: a
 *  camera that moves in close is cut there. */
export const base = (sc) => `
${sc} .pw, ${sc} .cam { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
${sc} .win { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; clip-path: inset(43px 47px 43px 47px); }
${sc} .plate-svg .K { color: var(--ink); }
${sc} .plate-svg .K text { fill: var(--ink); }
${sc} .plate-svg .K text.ta { fill: var(--link); }
${sc} .plate-svg .a { stroke: var(--link); }
${sc} .plate-svg .bf { fill: var(--bg); }
${sc} .plate-svg .sf { fill: var(--surface); }
${sc} .plate-svg .d2 { stroke: var(--ink2); }
${sc} .plate-svg .kt, ${sc} .plate-svg .af { fill: color-mix(in oklab, var(--link) 24%, var(--bg)); stroke: var(--link); }
${sc} .plate-svg .kf { fill: color-mix(in oklab, var(--link) 14%, var(--surface)); }
${sc} .over { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
${sc} .over .a { stroke: var(--link); }
${sc} .over .d2 { stroke: var(--ink2); }
${sc} .over .bf { fill: var(--bg); }
${sc} .over .sf { fill: var(--surface); }
${sc} .over .kt, ${sc} .over .af { fill: color-mix(in oklab, var(--link) 24%, var(--bg)); stroke: var(--link); }
${sc} .over .kf { fill: color-mix(in oklab, var(--link) 14%, var(--surface)); }
${sc} .over .dr { stroke-dasharray: 100 110; }
${sc} .name { position: absolute; text-align: center; font: 600 30px/1 "JetBrains Mono", monospace; letter-spacing: 9px; text-indent: 9px; color: var(--ink); white-space: nowrap; }
${sc} .lab { position: absolute; font: 500 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .code { position: absolute; font: 400 17px/1.55 "JetBrains Mono", monospace; color: var(--ink2); white-space: pre; font-variant-ligatures: none; }
${sc} .note { position: absolute; font: italic var(--serif-w) 27px/1.28 var(--serif); color: var(--ink2); }
${sc} .big { position: absolute; font: var(--display-w) 120px/1 var(--display); color: var(--ink); white-space: nowrap; letter-spacing: -0.01em; }
${sc} .acc { color: var(--link); }
`;
