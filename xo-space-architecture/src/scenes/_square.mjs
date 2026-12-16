// The stage every frame from 04 to 15 is played on: the square with its ten shops, and the hut with
// the lens. Places come from square-geo.mjs, so they are the same in every frame. Blue is kept for
// one thing: what the watcher sees and what it writes. Everything else is ink.
//
// --lit: the light in the tea shop's window (0 to 1). --on: the watcher is on (0 to 1).

export const squareCss = (sc) => `
${sc} .sq { position: absolute; inset: 0; }
${sc} .sq svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
${sc} svg .K { color: var(--ink); }
${sc} svg .f { fill: color-mix(in oklab, var(--ink) 3%, var(--bg)); }
${sc} svg .s { fill: color-mix(in oklab, var(--ink) 13%, var(--bg)); }
${sc} svg .r { fill: color-mix(in oklab, var(--ink) 8%, var(--bg)); }
${sc} svg .g { fill: color-mix(in oklab, var(--ink) 9%, var(--bg)); }
${sc} svg .k { fill: color-mix(in oklab, var(--ink) 24%, var(--bg)); }
${sc} svg .t { fill: color-mix(in oklab, var(--ink) 30%, var(--bg)); }
${sc} svg .p { fill: var(--surface); }
${sc} svg .pv { color: var(--con); stroke: var(--con); }
${sc} svg .lit { fill: color-mix(in oklab, var(--ink) calc(9% + var(--lit, 0) * 78%), var(--bg)); }
${sc} svg .glow { fill: var(--ink); stroke: none; opacity: calc(var(--lit, 0) * 0.13); }
${sc} svg .hatch { fill: color-mix(in oklab, var(--link) calc(var(--on, 1) * 46%), color-mix(in oklab, var(--ink) 24%, var(--bg))); }
${sc} .lite path, ${sc} .lens path { stroke-dasharray: none; }
${sc} .lite .bm { fill: var(--link); fill-opacity: calc(0.13 + var(--night) * 0.07); stroke: none; }
${sc} .lite .pt { fill: var(--link); fill-opacity: calc(0.17 + var(--night) * 0.1); stroke: var(--link); stroke-width: 1.6; stroke-opacity: 0.55; stroke-linejoin: round; }
${sc} .lens { color: var(--ink); stroke: var(--ink); stroke-width: 2.2; stroke-linejoin: round; }
${sc} .lens .lb { fill: color-mix(in oklab, var(--ink) 16%, var(--bg)); }
${sc} .lens .lf { fill: color-mix(in oklab, var(--link) calc(var(--on, 1) * 80%), color-mix(in oklab, var(--ink) 16%, var(--bg))); }
${sc} .lens .le { fill: color-mix(in oklab, var(--link) calc(var(--on, 1) * var(--glass, 0) * 72%), color-mix(in oklab, var(--ink) 9%, var(--bg))); }
${sc} .lens .lr { fill: none; stroke-width: 1.2; }
${sc} .ttl { position: absolute; left: 118px; top: 194px; font: var(--display-w) 56px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .sm { position: absolute; font: 400 18px/1.55 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
${sc} .say { position: absolute; font: italic var(--serif-w) 30px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
${sc} .say.b { color: var(--link); }
`;

const LITE = `<g class="lite" stroke="none"><path class="bm" d="M0 0"/><path class="pt" d="M0 0"/></g>`;
const LENS = `<g class="lens"><path class="lf" d="M0 0"/><path class="lb" d="M0 0"/><path class="le" d="M0 0"/><path class="lr" d="M0 0"/></g>`;
/** Put the light behind the hut and the lens on top of it. */
export const withLight = (svg) => svg.replace('<g class="K K-hut"', `${LITE}\n<g class="K K-hut"`).replace(/<\/svg>\s*$/, `${LENS}\n</svg>`);

/** The whole square, smaller: k times as large, moved to x, y. */
export const small = (k, x, y) => `transform-origin:0 0;transform:translate(${x}px,${y}px) scale(${k})`;
/** The square. id: the wrapper's id. without: keyed parts left out (the dashed plot, unless asked for). vb: the part of it in view. */
export function square(ctx, id, { without = ["plot"], vb = null, style = "" } = {}) {
  let svg = withLight(ctx.plate("square"));
  for (const n of without) svg = svg.replace(new RegExp(`<g class="K K-${n}"[\\s\\S]*?\\n</g>`), "");
  if (vb) svg = svg.replace(/viewBox="[^"]*"/, `viewBox="${vb.join(" ")}"`);
  return `<div class="sq" id="${id}"${style ? ` style="${style}"` : ""}>${svg}</div>`;
}
