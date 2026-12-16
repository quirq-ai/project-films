// What every scene shares: how the plates are coloured, and the type of titles, notes and labels.
// A plate is the size of the picture, so it is mounted at 0,0 and a place in it is a place on
// the screen.

export const look = (sc) => `
${sc} .pl { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
${sc} .plate-svg .K { color: var(--ink); }
${sc} svg .surf { fill: var(--surface); }
${sc} svg .paper { fill: var(--bg); }
${sc} svg .shade { fill: color-mix(in oklab, var(--ink) 9%, var(--bg)); }
${sc} svg .dark { fill: color-mix(in oklab, var(--ink) 22%, var(--bg)); }
${sc} svg .solid { fill: currentColor; }
${sc} svg .gone { stroke-dasharray: 1 1.1; }
${sc} svg .blue { color: var(--link); stroke: var(--link); }
${sc} svg .tint { fill: color-mix(in oklab, var(--link) 13%, var(--surface)); }
${sc} .ttl { position: absolute; font: var(--display-w) 58px/1.08 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .sm { position: absolute; font: 500 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--ink2); white-space: nowrap; }
${sc} .nt { position: absolute; font: italic var(--serif-w) 28px/1.3 var(--serif); color: var(--ink2); white-space: nowrap; }
${sc} .num { position: absolute; font: var(--display-w) 150px/1 var(--display); color: var(--ink); white-space: nowrap; font-variant-numeric: tabular-nums; letter-spacing: -0.01em; }
${sc} .code { font-family: "JetBrains Mono", monospace; font-variant-ligatures: none; }
${sc} .bl { color: var(--link); }
`;
/** A plate without its keyed groups, or with only some of them. */
export const only = (ctx, id, keep) => ctx.plate(id).replace(/<g class="K K-([\w-]+)"[\s\S]*?\n<\/g>/g, (m, k) => (keep.includes(k) ? m : ""));
