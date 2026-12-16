// The cabinet of 12 and 13: the same drawing at the same place, with the same eight names beside
// it. 12 writes where each folder starts, 13 writes how many rows each one shows.
import { CAB, DROP, NAMED } from "../../assets/plates/src/cabinet-geo.mjs";

export const CABX = 1132; // the right edge of the cabinet's side
const side = (mid) => CAB.y + mid - 30; // where a folder's side ends, on the screen
const OPEN = [322, 374, 523, 632, 668, 704, 740, 776], SHUT = [322, 374, 418, 462, 498, 534, 570, 606];
export const ROWS = NAMED.map((n, i) => ({ ...n, i, y: OPEN[i], move: SHUT[i] - OPEN[i], from: side(n.mid), fromShut: i < 2 ? side(n.mid) : i === 2 ? CAB.y + n.mid - (n.rows * (560 / 82612)) / 2 + 7 - 30 : side(n.mid) - DROP, yShut: SHUT[i] }));
export const cabinetCss = (s) => `
${s} .cab { position: absolute; left: ${CAB.x}px; top: ${CAB.y}px; width: ${CAB.w}px; height: ${CAB.h}px; }
${s} .plate-svg .K { color: var(--ink); }
${s} .plate-svg .K-shut { color: var(--link); }
${s} .plate-svg .K-shut rect { fill: var(--bg); }
${s} svg.ld { position: absolute; left: 0; top: 0; overflow: visible; fill: none; stroke: var(--ink2); stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }
${s} svg.ld path { stroke-dasharray: 100 110; }
${s} .nm { position: absolute; left: 1200px; width: 600px; height: 40px; margin-top: -20px; white-space: nowrap; }
${s} .nm em { position: absolute; left: 0; top: 0; font: italic var(--serif-w) 32px/40px var(--serif); color: var(--ink); }
${s} .nm b { position: absolute; right: 240px; top: 0; font: 500 27px/40px "JetBrains Mono", monospace; color: var(--ink); }
${s} .hd { position: absolute; right: 360px; top: 284px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--ink2); white-space: nowrap; }
${s} .all { position: absolute; left: 1194px; top: 196px; font: var(--display-w) 92px/1 var(--display); color: var(--ink); letter-spacing: -0.01em; white-space: nowrap; font-variant-numeric: tabular-nums; }
${s} .alt { position: absolute; left: 1452px; top: 238px; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
`;
const p = `pathLength="100"`;
const ld = (r, a, b) => `<path ${p} d="M${CABX} ${a.toFixed(1)}L1166 ${b}H1190"/>`;
/** The leaders, for the cabinet open and with `drivers` shut. */
export const leaders = (s) => `<svg class="ld" viewBox="0 0 1920 1080" width="1920" height="1080"><g id="${s}-la">${ROWS.slice(0, 2).map((r) => ld(r, r.from, r.y)).join("")}</g><g id="${s}-lo">${ROWS.slice(2).map((r) => ld(r, r.from, r.y)).join("")}</g><g id="${s}-ls">${ROWS.slice(2).map((r) => ld(r, r.fromShut, r.yShut)).join("")}</g></svg>`;
