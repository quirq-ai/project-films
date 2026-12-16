// Chapter III: the thread with its two ends. Three frames show it without a cut between them, so what
// they share is here: where the new slips hang, where the ring stops, and the list of what is read.
import { A, COL, FREE, TH, art, css, knot1, lab, newCord, peg, right, ring, second, tie, trunk } from "./_world.mjs";

/** Upper edges of the slips on the new thread. */
export const Y = { 8: TH.t3[0], 9: TH.t3[1], 10: TH.t3[2], 11: TH.t3[3], 12: TH.t4[0], 13: TH.t4[1], 14: TH.t4[2], 15: TH.t4[3] };
const R = ring(TH, "CODEX READS");
/** The whole thread: the first turn, the loose end, and the new one with these slips. */
export const thread = (p, slips, more = "") => art([peg(), R.far, trunk(), newCord(`${p}-m`), second(), knot1(), tie(), slips.map((n) => right(n, Y[n])), slips.includes(11) ? A.knot(TH.x2, TH.knot2, 0.86, { name: "knot2" }) : "", R.near, more]);
/** The ring's way from the peg to note n on the new thread, as steps from where it is drawn. */
export const way = (n) => { const x = TH.x2 - TH.x, y = Y[n] + TH.h / 2 - TH.top - 46; return [[0, 0], [0, 122], [26, 130], [58, 144], [x, 172], [x, y]]; };
/** A line around one clock of the column. */
export const aroundCol = (cls, i = 2) => `<g class="${cls}"><ellipse class="ac" cx="${COL.x}" cy="${COL.ys[i] - 9}" rx="63" ry="75"/></g>`;

const ROWS = ["the packing list", "“Move it an hour later.”", "lunch at 12:00", "that you took it back"];
export const nightCss = (sc) => `${css(sc)}
${sc} .loose { opacity: .42; }
${sc} .rl text { fill: var(--link); }
${sc} .row { position: absolute; left: 866px; width: 486px; height: 50px; font: italic var(--serif-w) 37px/50px var(--serif); color: var(--ink); white-space: nowrap; }
${sc} .row i { position: absolute; left: 0; top: 10px; width: 30px; height: 30px; border: 2px solid var(--ink); border-radius: 5px; box-sizing: border-box; }
${sc} .row svg { position: absolute; left: 3px; top: 8px; width: 34px; height: 30px; overflow: visible; }
${sc} .row svg path { stroke: var(--link); stroke-width: 4.4; stroke-dasharray: 100 110; fill: none; stroke-linecap: round; stroke-linejoin: round; }
${sc} .row span { position: absolute; left: 52px; top: 0; }
${sc} .row b { position: absolute; right: 0; top: 0; font: var(--display-w) 50px/50px var(--display); color: var(--ink); }
${sc} .row b.y { color: var(--link); }
${sc} .num { position: absolute; top: 722px; font: var(--display-w) 138px/124px var(--display); color: var(--ink); }
${sc} .num.acc { color: var(--link); }`;
/** What is in the letter that is sent this time: one thing yes, three things no (lab/out.txt, A). */
export const rows = (p) => `<div class="full rd" id="${p}-rd">${lab(`${p}-rh`, 866, 540, "WHAT CODEX READS NOW")}${ROWS.map((t, i) => `<div class="row" id="${p}-r${i}" style="top:${584 + i * 56}px"><i></i>${i ? "" : `<svg viewBox="0 0 34 30"><path id="${p}-ok" pathLength="100" d="M5,15L13,24L30,3"/></svg>`}<span>${t}</span><b id="${p}-an${i}" class="${i ? "" : "y"}">${i ? "no" : "yes"}</b></div>`).join("")}</div>`;
/** Two large numbers: how often lunch was moved, and how much of that is on the thread that is read. */
export const tally = (p) => `${lab(`${p}-l0`, 866, 688, "TIMES LUNCH MOVED")}<div class="num" id="${p}-n0" style="left:864px">2</div>${lab(`${p}-l1`, 1180, 688, "KNOWN TO CODEX")}<div class="num acc" id="${p}-n1" style="left:1178px">1</div>
${lab(`${p}-x0`, 134, 748, "A REAL MODEL COULD ASK, OR LOOK IN GIT.")}${lab(`${p}-x1`, 134, 776, "NOTHING IT IS SENT TELLS IT.")}`;
export { FREE };
