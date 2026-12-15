// The reader's corner, shared by frames 17 and 18 so that they are one shot: the machine and its
// paper at the left, the reading program at the right with a lantern and a book of its own, its
// slip on the desk, and the ribbon that is its place in the list.

import { ASKED, viewOf } from "../../assets/plates/src/world.mjs";
import { HOOK, BOARD, q, lineAt } from "../../assets/plates/src/reader-geo.mjs";
import { cell, crank, slip, ribbon, lantern, glowDef, midOf, on } from "./_world.mjs";

export { ASKED, HOOK, BOARD, q, lineAt };
export const SLIP = [560, 430]; // on the desk, behind the paper
export const FROM = [1066, 300]; // where the reader lets go of it
export const readerCss = (sc) => `
${sc} .t1 { left: 1010px; top: 214px; line-height: 1; font-size: 56px; }
${sc} .t2 { left: 1010px; top: 276px; font-size: 56px; }
${sc} .place { left: 250px; top: 452px; width: 236px; text-align: right; font-size: 36px; }
${sc} .co { left: 220px; top: 500px; width: 266px; text-align: right; font-size: 17px; letter-spacing: 1.8px; }
${sc} .co b { font-weight: 700; color: var(--link); }
${sc} .ptr { stroke: var(--link); stroke-width: 2.6; }
${sc} .foot { position: absolute; left: 544px; top: 742px; font: 500 17px/1.5 "JetBrains Mono", monospace; letter-spacing: 0.8px; color: var(--muted); white-space: nowrap; }
${sc} .ribbon.ghost .b { fill: none; stroke: var(--ink2); stroke-dasharray: 6 7; stroke-width: 2; }
${sc} .write { font-family: var(--serif) !important; font-style: italic; font-size: 41px; fill: var(--link) !important; }
`;
export const defs = (id) => glowDef(id);
export const roll = (id) => `${crank(ASKED, id + "-k")}${[3, 2, 1].map((i) => cell(ASKED, i, { ruled: true })).join("")}${cell(ASKED, 0, { id: id + "-c0", me: true })}`;
export const lamp = (id) => lantern({ id, x: HOOK.x, y: HOOK.y - 40, s: 1.02 });
export const asking = (id) => slip({ id, x: SLIP[0], y: SLIP[1], text: "0, please", w: 162, h: 46, size: 24 });
export const mark = (id, i, ghost = false) => ribbon(ASKED, i, { id, w: 30, drop: 92 }).replace('class="ribbon"', `class="ribbon${ghost ? " ghost" : ""}"`);
/** From the words "its place" to the ribbon where it crosses the paper's far edge. */
export const pointer = (id) => { const p = viewOf(ASKED), [x, y] = on(p(18, 240, 312)); return `<path pathLength="100" class="ptr" id="${id}" d="M494 474H${x - 34}L${x - 4} ${y - 2}"/>`; };
export const cellTo = (() => { const [x, y] = midOf(ASKED, 0), [bx, by] = lineAt(0)[0]; return [(bx + 60 - x).toFixed(1), (by - 14 - y).toFixed(1)]; })();
