// The three desks, shared by frames 10 to 15 and the close: where each machine's name, words,
// cells and slips go. Only the first desk has the stamp, because it alone gives numbers: the
// copies keep the numbers they are handed.

import { THREE } from "../../assets/plates/src/world.mjs";
import { cell, midOf, stamp, crank, slip, on } from "./_world.mjs";

/** On screen: the middle of each desk, its name on the apron, and the space between its legs. */
export const MID = THREE.map((m) => on([m.ox + m.s * (m.W / 2), 0])[0]);
export const NAME_Y = 689;
export const threeCss = (sc) => `
${sc} .mn { position: absolute; top: ${NAME_Y}px; width: 240px; margin-left: -120px; text-align: center; font: 600 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
${sc} .do { position: absolute; top: 752px; width: 190px; margin-left: -88px; text-align: center; font: italic var(--serif-w) 29px/1.12 var(--serif); color: var(--ink2); white-space: nowrap; }
${sc} .do.k { color: var(--link); }
${sc} .sm { position: absolute; top: 799px; width: 240px; margin-left: -113px; text-align: center; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2.6px; color: var(--muted); white-space: nowrap; }
${sc} .t1 { left: 124px; top: 212px; }
${sc} .note { position: absolute; font: 500 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 1.4px; color: var(--muted); white-space: nowrap; }
${sc} .ring { stroke: var(--link); stroke-width: 4; }
${sc} .ice path { fill: color-mix(in oklab, var(--link) 22%, var(--surface)); stroke: var(--link); stroke-width: 1.8; }
`;
/** The three machines as three pieces (#<id>-p0 to p2), inside a .pw at place m, so that one can
 *  fade and the others stay. The same drawing as the three-machine plate. */
export const trio = (ctx, id, m) => [0, 1, 2].map((i) => `<div class="one" id="${id}-p${i}" style="left:${(510 * i * m.s).toFixed(1)}px">${ctx.plate("one")}</div>`).join("");
export const trioCss = (sc) => `${sc} .one { position: absolute; top: 0; width: 100%; height: 100%; }\n`;
export const names = (id) => [0, 1, 2].map((i) => `<div class="mn" id="${id}-mn${i}" style="left:${MID[i]}px">MACHINE ${i + 1}</div>`).join("");
export const small = (id, i, text) => `<div class="sm" id="${id}" style="left:${MID[i]}px">${text}</div>`;
export const does = (id, i, text, cls = "") => `<div class="do ${cls}" id="${id}" style="left:${MID[i]}px">${text}</div>`;

/** Cell n of machine i. */
export const c3 = (i, n, o = {}) => cell(THREE[i], n, { size: 62, me: n === 0, ...o });
export const crank3 = (id, i) => crank(THREE[i], `${id}-k${i}`);
export const cranks = (id) => THREE.map((m, i) => crank(m, `${id}-k${i}`)).join("");
const S3 = 0.72;
export const stamp3 = (id, n, ns) => { const [x, y] = midOf(THREE[0], n); return stamp({ id, x, y: y + 5, s: S3, ns }); };
/** How far the stamp moves for one cell, in its own units. */
export const STEP = (112 * THREE[0].s) / S3;

/** Slips travel along one lane between the lamps and the paper; the first machine keeps them in
 *  a pile at its left. Plate coordinates. */
export const LANE = 404;
export const PILE = [[112, 424], [112, 480]];
export const START = [THREE[1], THREE[2]].map((m) => [m.ox + m.s * (m.W * 0.46 + 48), LANE]);
export const ask = (id, n, text) => slip({ id, x: PILE[n][0], y: PILE[n][1], text, w: 162, h: 46, size: 23 });
/** A circle to draw round cell n of machine i, or round the number on a slip of the pile. */
export const ring = (id, [x, y], r) => `<circle class="dr ring" pathLength="100" id="${id}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
export const ringAt = (i, n) => midOf(THREE[i], n);
export const ringSlip = (n) => [PILE[n][0] - 55, PILE[n][1]];
