// The surveyor's counting wheel as the scenes use it (drawn in assets/plates/src/parts.mjs).
// Its place is the point where it touches the road: move #<id> along x, turn #<id>-r by the
// distance over the radius, and the hand of the dial with it.
import { wheel } from "../../assets/plates/src/parts.mjs";

const W = wheel();
/** Degrees the wheel turns when it rolls `px` along the screen at size s. */
export const turnOf = (px, s) => (px / (100 * s)) * (180 / Math.PI);
export const wheelCss = (sc) => `
${sc} .whl { position: absolute; left: 0; width: 0; height: 0; }
${sc} .whl svg { position: absolute; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.3; stroke-linecap: round; stroke-linejoin: round; }
${sc} .whl svg * { vector-effect: non-scaling-stroke; }
${sc} .whl .face { fill: color-mix(in oklab, var(--bg) 88%, transparent); stroke: none; }
${sc} .whl .thin { stroke-width: 1.5; }
${sc} .whl .hot { stroke: var(--link); }
${sc} .whl .hot circle { fill: var(--link); }
`;
/** The wheel, standing on the road at screen y, at size s. */
export const wheelHtml = (id, y, s) => `<div class="whl" id="${id}" style="top:${y - 100 * s}px"><svg viewBox="-220 -350 330 460" style="left:${-220 * s}px;top:${-350 * s}px;width:${330 * s}px;height:${460 * s}px">
<circle class="face" r="97"/><circle class="face" cx="${W.D.x}" cy="${W.D.y}" r="${W.D.r}" style="fill:var(--bg)"/>
<g id="${id}-r"><g class="thin">${W.turn.slice(3).join("")}</g>${W.turn.slice(0, 3).join("")}<g class="hot">${W.mark.join("")}</g></g>
<g>${W.still.join("")}</g><g class="thin"><circle class="face" cx="${W.D.x}" cy="${W.D.y}" r="${W.D.r}" style="fill:var(--bg)"/>${W.dial.join("")}</g><g class="hot" id="${id}-h">${W.hand.join("")}</g>
</svg></div>`;
/** Where the dial's hand turns, for svgOrigin. */
export const DIAL = `${W.D.x} ${W.D.y}`;
