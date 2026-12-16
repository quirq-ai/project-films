// How plates sit in the frame, and where a point of a plate lands on the screen. A plate is 1600 x 1000;
// a mount is { s, x, y }: its scale and its top left corner. Keep every mark between screen y 190 and 880.
import { B, WORLD, at, rectAt } from "../../assets/plates/src/box-geo.mjs";

export { B, WORLD, at, rectAt };
export { GATE, NEAR, STORE, PAIR, LAP, FLOOR, STEEL, DIAL, ROUND, LAST } from "../../assets/plates/src/box-geo.mjs";
export const WIDE = { s: 1.0625, x: 110, y: 90 }; // the world: 1700 wide
export const mountCss = (sel, m) => `${sel} { position: absolute; left: ${m.x}px; top: ${m.y}px; width: ${1600 * m.s}px; height: ${1000 * m.s}px; }`;
/** A plate point in screen pixels. */
export const px = (m, [x, y]) => [Math.round(m.x + x * m.s), Math.round(m.y + y * m.s)];

/** Colours for the keyed groups of a plate, and the overlay drawn in plate units on top of it. */
export const plateCss = (sc) => `
${sc} .plate-svg .K { color: var(--ink); }
${sc} .plate-svg .K text { fill: var(--ink); stroke: none; }
${sc} .ov { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3.4; stroke-linecap: round; stroke-linejoin: round; }
${sc} .ov .dr { stroke-dasharray: 100 110; }
${sc} .ov text { stroke: none; }
${sc} .ov .num { font-family: var(--display); font-weight: var(--display-w); }
${sc} .ov .mo { font-family: "JetBrains Mono", monospace; font-weight: 500; }
${sc} .ov .se { font-family: var(--serif); font-style: italic; font-weight: var(--serif-w); }
${sc} .slip .p { fill: var(--surface); stroke: var(--ink); stroke-width: 2.4; }
${sc} .slip .l { stroke: var(--ink2); stroke-width: 1.4; }
${sc} .slip text { fill: var(--ink); }
${sc} .slip.on .p { stroke: var(--link); }
${sc} .slip.on text { fill: var(--link); }
${sc} .tag .dot { fill: var(--ink); stroke: none; }
${sc} .tag.on .dot { fill: var(--link); }
${sc} .code { stroke: var(--ink2); stroke-width: 2.2; }
${sc} .tot { fill: var(--ink); }
${sc} .tot.on { fill: var(--link); }
${sc} .head { position: absolute; left: 118px; top: 204px; font: var(--display-w) 58px/1.05 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .cell rect { fill: var(--surface); }
${sc} .cell text { fill: var(--link); }
${sc} .lab { position: absolute; font: 500 19px/1.4 "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--muted); white-space: nowrap; }
${sc} .lab b { font-weight: 600; color: var(--ink); }
${sc} .lab.on { color: var(--link); }
${sc} .sub { position: absolute; font: italic var(--serif-w) 30px/1.25 var(--serif); color: var(--ink2); }
${sc} .tiny { position: absolute; font: 500 17px/1.5 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
`;

/** A plate without some of its keyed groups: what a scene never shows is not in the page at all. */
export const without = (svg, keys) => keys.reduce((s, k) => {
  const re = new RegExp(`<g class="K K-${k}"[^>]*>[\\s\\S]*?</g>`);
  if (!re.test(s)) throw new Error(`no keyed group ${k}`);
  return s.replace(re, "");
}, svg);
