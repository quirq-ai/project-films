// The page as it opens, at night, with the five numbers at the left ends of its lines: 19 ends on it
// and 20 starts on it. Hollow: dealt with. In 19 the three that did harm fill up again.
import { AT, disc, discCss } from "./_page.mjs";

export const OP = { x: 190, y: 292, w: 770 };
export const K = OP.w / 400;
export const PH = 216 * K;
/** Screen position of a point of the page, given in the page's own pixels. */
export const px = (x) => +(OP.x + x * K).toFixed(1);
export const py = (y) => +(OP.y + y * K).toFixed(1);
export const LINE = { 1: 39.5, 2: 89, 3: 123, 4: 158.5, 5: 194 }; // the middle of each line on the page
export const DX = OP.x - 48, DD = 48;

// Firefox's source view in 20, and where the numbers stand beside it at the end: 21 takes them from there.
export const SV = { x: 322, y: 226, w: 1478, crop: [0, 0, 490, 180] };
export const SX = 274;
export const sourceX = (x) => SV.x + (x * SV.w) / 490;
export const sourceY = (n) => SV.y + (SV.w / 490) * (16 + (AT[n] - 1) * 15.5);

export const openedCss = (sc) => `
${discCss(sc)}
${sc} .pgm { position: absolute; top: ${OP.y}px; width: ${OP.w}px; height: ${PH.toFixed(1)}px; }
${sc} .pgm img { position: absolute; left: 0; top: 0; width: 100%; height: auto; }
${sc} .pn { position: absolute; top: 246px; font: 600 23px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink2); white-space: nowrap; }
${sc} .pn.a { color: var(--link); }
`;
export const opened = (ctx, id) => `<div class="pn a" id="${id}-o" style="left:${OP.x}px">AS IT OPENED</div>
<div class="mount pgm" id="${id}-op" style="left:${OP.x}px"><div class="shot"><img src="${ctx.capture("chrome-kettle.png")}" alt=""/><img id="${id}-hi" src="${ctx.capture("chrome-hello-typed.png")}" alt=""/></div></div>
${[1, 2, 3, 4, 5].map((n) => disc(n, `${id}-d${n}`, DX, py(LINE[n]), DD)).join("")}`;
