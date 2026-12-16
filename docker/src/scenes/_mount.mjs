// Placement shared by the scenes. Plates are 1600x1000 and mostly mounted at 0.9.
import { cell, cabAt, ME } from "../../assets/plates/src/hall-geo.mjs";
import { ST, FLOOR, WIRE } from "../../assets/plates/src/relay-geo.mjs";

export const mount = (s, x, y) => ({ s, x, y, w: 1600 * s, h: 1000 * s });
export const PL = mount(0.9, 240, 114);
export const HALL = PL;
/** The booth, with a line of heading above it and a column of labels on either side. */
export const BOOTH = mount(0.84, 288, 203);
export const box = (m) => `left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px`;
/** A plate point on the screen. */
export const on = (m, [x, y]) => [Math.round(m.x + x * m.s), Math.round(m.y + y * m.s)];

/** Your shell's figure in the hall: its feet and its height, on the plate. */
export const me = () => { const [x, y, , h] = cell(...ME); return { x, y, h }; };
export { cabAt, ST, FLOOR, WIRE };

/** Keyed groups take the ink, and their solid parts hide what stands behind them. */
export const keyedCss = (sc) => `
${sc} .plate-svg .K { color: var(--ink); }
${sc} .plate-svg .K .solid, ${sc} .plate-svg .K .back { fill: var(--bg); }
${sc} .plate-svg .K text { fill: currentColor; }
`;
/** The hall: everyone else in the second ink, yours in the accent. */
export const hallCss = (sc) => `${keyedCss(sc)}
${sc} .plate-hall [class*="K-row"] { color: var(--ink2); }
${sc} .plate-hall .K-me, ${sc} .plate-hall .K-tile { color: var(--link); }
${sc} .plate-hall .K-me .solid { fill: color-mix(in oklab, var(--link) 22%, var(--bg)); }
${sc} .plate-hall .K-tile path { fill: color-mix(in oklab, var(--link) 12%, transparent); }
`;
/** Parts of a plate that are still to come, in pencil behind the ink: an empty place waits as an
 *  empty place. The scene fades #<p>-gh in and draws the ink over it on the word. */
export const pencilCss = (sc) => `
${sc} .gh { position: absolute; inset: 0; }
${sc} .gh [class*="L-"], ${sc} .gh .K { display: none; }
${sc} .gh .on { display: inline !important; }
`;
export const pencil = (ctx, p, plate, keys) => {
  let h = ctx.plate(plate);
  for (const k of keys) h = h.replace(`class="K K-${k}"`, 'class="K on"');
  return `<div class="gh" id="${p}-gh">${h.replace(/\bK-/g, "G-")}</div>`;
};
/** A small label for what a card is: LOCAL RUN, EXAMPLE, and so on. */
export const tagCss = (sc) => `
${sc} .tag { position: absolute; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .real { font: 400 19px/1.3 "JetBrains Mono", monospace; letter-spacing: 0.4px; color: var(--ink2); white-space: nowrap; }
${sc} .say { font: italic var(--serif-w) 30px/1.28 var(--serif); color: var(--ink2); }
${sc} .ttl { font: var(--display-w) 56px/1.04 var(--display); color: var(--ink); }
`;
