// The new file's first line, read large on its label, and the old file's fingerprint before and after.
// Frame 12 writes it and frame 13 starts with the same picture, so both take it from here.
import { OLD } from "./_lab.mjs";
import { A, TH, lab, say } from "./_world.mjs";

const X = 866; // where the words on the label start
const CW = 18.2; // how wide one letter of the line is
const line = (p, id, y, html) => `<div class="js" id="${p}-${id}" style="left:${X}px;top:${y}px">${html}</div>`;
const mark = (p, id, from, n) => `<u id="${p}-${id}" style="left:${Math.round(from * CW)}px;width:${Math.round(n * CW)}px"></u>`;

export const labelCss = (sc) => `
${sc} .js { position: absolute; font: 500 31px/44px "JetBrains Mono", monospace; font-variant-ligatures: none; letter-spacing: -0.4px; color: var(--ink); white-space: pre; }
${sc} .js i { font-style: normal; color: var(--muted); font-weight: 400; }
${sc} .js u { position: absolute; top: 40px; height: 4px; background: var(--link); transform-origin: 0 50%; }
${sc} .mean { font-size: 39px; line-height: 46px; color: var(--link); }
${sc} .fp { position: absolute; top: 684px; width: 424px; height: 88px; border: 2px solid var(--ink); border-radius: 8px; background: var(--surface); display: grid; place-items: center; font: 500 42px/1 "JetBrains Mono", monospace; color: var(--ink); }
${sc} .eq { position: absolute; left: 1296px; top: 684px; width: 80px; text-align: center; font: var(--display-w) 84px/84px var(--display); color: var(--link); }`;

/** The cord over the label's eyelet, so that the label hangs on the new thread. */
export const overCord = () => A.cord([[TH.x2, 428], [TH.x2, 452]], { name: "over" });

/** Everything that is written there, in one group (class "wr"). */
export const labelWords = (p) => `<div class="full wr">
${lab(`${p}-new`, X, 312, "A NEW FILE. ITS FIRST LINE:")}
${line(p, "j0", 363, `<i>... "history_base": {"thread_id":</i> "01a27d68..."<i>,</i>${mark(p, "u0", 34, 13)}`)}
${say(`${p}-m0`, X + Math.round(34 * CW), 405, "read the old one", "mean")}
${line(p, "j1", 452, `<i>"end_ordinal_exclusive":</i> 20<i>, ...</i>${mark(p, "u1", 25, 2)}`)}
${say(`${p}-m1`, X + Math.round(25 * CW), 494, "up to here", "mean")}
${lab(`${p}-old`, X, 604, "THE OLD FILE'S FINGERPRINT, MADE FROM ALL ITS BYTES")}
${lab(`${p}-b`, X, 648, "BEFORE")}${lab(`${p}-a`, 1378, 648, "AFTER")}
<div class="fp" style="left:${X}px"><span id="${p}-f0">${OLD.print}...</span></div><div class="fp" style="left:1378px"><span id="${p}-f1">${OLD.print}...</span></div><div class="eq" id="${p}-eq">=</div>
${lab(`${p}-same`, X, 796, `${OLD.bytes} BYTES, AND NOT ONE OF THEM CHANGED`)}
${lab(`${p}-x0`, 134, 748, "CHATS FROM BEFORE LATE SEPTEMBER 2026")}${lab(`${p}-x1`, 134, 776, "MAY REFUSE TO GO BACK")}
${lab(`${p}-l20`, 134, 388, `LINE ${OLD.upTo} OF ${OLD.lines}`, "acc")}</div>`;
export const flag = () => `<g class="flag"><path class="ac" d="M330,400H716"/></g>`;
