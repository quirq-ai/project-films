// Chapter II (08 to 11): the stepper plate (assets/plates/steps.svg) over a station plate, both
// placed at PL. The stepper sits still from cut to cut; each scene colours the steps already
// done with the ink, draws the steps in hand in the accent on their words, and hides the
// rest. Station plates keep their parts in keyed groups (K-*) drawn on the words.

import { PL } from "./_mount.mjs";

const sel = (id, ns) => ns.map((n) => `#s${id} .steps-w .K-l${n}`).join(", ");

export function ch2Css(id, { done = [], lit = [], hide = [] } = {}) {
  return `
#s${id} .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s${id} .plate-svg text { font-variant-ligatures: none; }
#s${id} .plate-svg .K { color: var(--ink); }
#s${id} .plate-svg .K text { fill: var(--ink2); }
#s${id} .plate-svg .K .acc { color: var(--link); }
#s${id} .plate-svg .K .acc text { fill: var(--link); }
#s${id} .steps-w .K-base { color: var(--ink2); }
#s${id} .steps-w .K-base text { fill: var(--ink2); }
${done.length ? `${sel(id, done)} { color: var(--ink); }` : ""}
${lit.length ? `${sel(id, lit)} { color: var(--link); }` : ""}
${hide.length ? `${sel(id, hide)} { display: none; }` : ""}
`;
}

export const ch2Html = (ctx, id, plate, fig, title) => `${ctx.fig(fig, title)}
<div class="pw steps-w" id="s${id}-steps">${ctx.plate("steps")}</div>
<div class="pw" id="s${id}-pw">${ctx.plate(plate)}</div>`;
