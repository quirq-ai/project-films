// The plan of the shore in a scene: the same place and the same scale in every frame that has it.
// Positions come from assets/plates/src/shore-geo.mjs, so nothing moves between frames.
import { PW, PH } from "../../assets/plates/src/shore-geo.mjs";

export const PLAN = { x: 110, y: 204, w: PW, h: PH };
/** How the plan's parts are coloured. `s` is the scene's root, "#s04". */
export const shoreCss = (s) => `
${s} .plan { position: absolute; left: ${PLAN.x}px; top: ${PLAN.y}px; width: ${PLAN.w}px; height: ${PLAN.h}px; }
${s} .plate-shore .L-con { color: color-mix(in oklab, var(--ink) 62%, var(--bg)); }
${s} .plate-shore .L-con .bar { stroke-width: 4.2; stroke-linecap: butt; }
${s} .plate-shore .L-main { color: var(--ink); }
${s} .plate-shore .L-det { color: var(--ink2); }
${s} .plate-shore .w { color: var(--ink); }
${s} .plate-shore .w1 { opacity: .62; } ${s} .plate-shore .w2 { opacity: .48; } ${s} .plate-shore .w3 { opacity: .37; } ${s} .plate-shore .w4 { opacity: .28; } ${s} .plate-shore .w5 { opacity: .2; } ${s} .plate-shore .w6 { opacity: .14; }
${s} .plate-shore .rd { opacity: .62; } ${s} .plate-shore .pt { opacity: .5; } ${s} .plate-shore .st { opacity: .4; } ${s} .plate-shore .hl { opacity: .45; }
${s} .plate-shore .K { color: var(--ink); }
${s} .plate-shore .bo { opacity: .78; } ${s} .plate-shore .bh { stroke-width: .75; opacity: .5; } ${s} .plate-shore .gh { stroke-width: .8; }
${s} .plate-shore .K-tree { opacity: .8; }
${s} .plate-shore .K-names text { fill: var(--ink); }
${s} .plate-shore .K-dots { color: var(--link); } ${s} .plate-shore .K-dots path { stroke-dasharray: none; }
${s} .plate-shore .off { display: none; }
`;
/** The plan's drawing without some of its keyed parts, for a scene that shows it more than once. */
export function without(svg, ...keys) {
  for (const key of keys) {
    const a = svg.indexOf(key[0] === "." ? `<g class="${key.slice(1)}"` : `<g class="K K-${key}"`); // ".L-lbl" is a whole layer
    if (a < 0) continue;
    let depth = 0, b = a;
    for (const m of svg.slice(a).matchAll(/<g[\s>]|<\/g>/g)) { depth += m[0] === "</g>" ? -1 : 1; if (!depth) { b = a + m.index + 4; break; } }
    svg = svg.slice(0, a) + svg.slice(b);
  }
  return svg;
}
/** Marks the words of a layer that lies over the same words on purpose, for the layout check. */
export const over = (html) => html.replace(/<text /g, "<text data-layout-allow-overlap ");
