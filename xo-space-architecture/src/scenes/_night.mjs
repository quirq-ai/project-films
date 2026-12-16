// The one picture of chapter III, for 12, 13 and 14: the square by night, a little smaller, so that
// both papers fit under it. On the right, under the tea shop, the end of the agent's log. On the left
// the end of the watcher's notes. Their rows are at the same heights, so what is in one and not yet
// in the other can be seen, and then tied, straight across.
import { bell, bellCss } from "./_bells.mjs";
import { CUT, NOTES } from "./_lines.mjs";
import { cutLine, log, notes, paperCss } from "./_papers.mjs";
import { small, square, squareCss } from "./_square.mjs";

export const K = 0.86, X0 = 134.4, Y0 = 26;
export const LOG = { x: 900, y: 636, w: 738, h: 244 }, NB = { x: 118, y: 636, w: 560, h: 244 };
const HEAD = 40, ROW = 34;
/** The middle of row i, on the screen: row 0 is the last one by day, 1 to 5 are the night's. */
export const rowY = (i) => LOG.y + HEAD + ROW * (i + 0.5);
/** What the motion of these frames reads. */
export const NIGHT = { K, X0, Y0, LX: LOG.x + 30, LW: LOG.w - 60, LY: LOG.y + HEAD, ROW };

export const nightCss = (sc) => `${squareCss(sc)}${paperCss(sc)}${bellCss(sc)}
${sc} svg .awaylit { fill: color-mix(in oklab, var(--ink) calc(9% + var(--away, 0) * 78%), var(--bg)); }
${sc} .nb .rw, ${sc} .ff .rw { top: ${HEAD}px; }
${sc} .ph { top: 12px; }
${sc} .nb .r, ${sc} .ff .r { height: ${ROW}px; box-sizing: border-box; }
${sc} .nb .r { font-size: 20px; }
${sc} .nb .r i, ${sc} .ff .r i { font-style: normal; color: var(--ink2); font-weight: 400; position: relative; }
${sc} .nb .r b { font-weight: 500; width: 172px; }
${sc} .ff .r { font-size: 18px; padding-left: 14px; gap: 14px; }
${sc} .ff::before, ${sc} .ff::after { background-size: 28px ${ROW}px; background-position: 0 3px; }
${sc} .ff .r i u, ${sc} .nb .r i u { position: absolute; left: 0; right: 0; bottom: -5px; height: 2.4px; background: var(--link); transform-origin: 0 50%; }
${sc} .nb .r em, ${sc} .ff .r em { font: italic var(--serif-w) 26px/1 var(--serif); color: var(--ink); }
${sc} .over { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
${sc} .over > path { fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
${sc} .over .rib { fill: var(--surface); stroke: var(--ink); stroke-width: 1.8; stroke-dasharray: none; stroke-linejoin: round; }
${sc} .over .tie { stroke: var(--link); stroke-width: 2.4; }
${sc} .over .lp { stroke: var(--ink); stroke-width: 2.6; }
${sc} .bmk { position: absolute; left: ${LOG.x - 22}px; top: ${LOG.y + HEAD + ROW - 2.5}px; width: ${LOG.w + 22}px; height: 5px; background: var(--link); }
${sc} .bmk::before { content: ""; position: absolute; left: -14px; top: -8px; width: 30px; height: 21px; background: var(--link); clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 28% 50%); }
${sc} .clock { position: absolute; right: 118px; top: 200px; display: flex; align-items: baseline; gap: 14px; font: var(--display-w) 66px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; white-space: nowrap; }
${sc} .clock span { font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); }
${sc} .clock b { font-weight: inherit; min-width: 216px; text-align: right; }
${sc} .pace { right: 420px; top: 226px; line-height: 1; }
${sc} .fine { right: 118px; top: 280px; text-align: right; line-height: 1.5; }
`;

const CHANGES = [NOTES[3], ...NOTES.slice(5)];
/** The log's way out of the shop's door, down to the paper. */
const RIBBON = "M1574 571C1574 604 1560 606 1560 637H1604C1604 608 1596 600 1596 579Z";

// next: one more row in each, for what does not come
/** id: the frame's id. more: what else lies over the square. ties: lines between the rows of the two
 *  papers, and one under each time. */
export const stage = (ctx, id, { more = "", logHead = "THE AGENT'S LOG, CUT", noteHead = "THE WATCHER'S NOTES: CHANGES", ties = false, mark = true, bells = true, next = false } = {}) => `${square(ctx, `${id}-sq`, { style: `${small(K, X0, Y0)};--lit:1` })}
<svg class="over" viewBox="0 0 1920 1080"><path class="rib" d="${RIBBON}"/>${(ties ? [1, 2, 3, 4, 5] : []).map((i) => `<path class="tie" id="${id}-t${i}" pathLength="100" d="M${LOG.x} ${rowY(i)}H${NB.x + NB.w}"/>`).join("")}${more}</svg>
${log(`${id}-log`, { ...LOG, head: logHead, rows: ["edit", "n1", "n2", "n3", "n4", "n5"].map((c) => cutLine(CUT[c]).replace("</i>", ties ? "<u></u></i>" : "</i>")).concat(next ? [`<em id="${id}-e0">no new line</em>`] : []) })}
${notes(`${id}-nb`, { ...NB, head: noteHead, rows: CHANGES.map((n) => `<i>${n.t}${ties ? "<u></u>" : ""}</i><b>${n.type}</b><span>${n.path}</span>`).concat(next ? [`<em id="${id}-e1">no new note</em>`] : []) })}
${mark ? `<div class="bmk" id="${id}-bmk"></div>` : ""}
${bells ? `<svg class="over" viewBox="0 0 1920 1080">${[1, 2, 3, 4, 5].map((i) => bell(`${id}-g${i}`, i % 2 ? 1686 : 1756, rowY(i) - 20, 0.7, { hook: false })).join("")}</svg>` : ""}`;
/** A loop drawn by hand round the hut. */
export const LOOP = Array.from({ length: 40 }, (_, i) => { const a = -2.2 + (i / 39) * Math.PI * 2.1, g = 1 + i * 0.0012; return `${i ? "L" : "M"}${(960 + 148 * g * Math.cos(a)).toFixed(1)} ${(507 + 122 * g * Math.sin(a)).toFixed(1)}`; }).join("");
