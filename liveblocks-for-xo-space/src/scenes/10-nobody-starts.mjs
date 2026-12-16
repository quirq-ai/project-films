// 10 · The turn of the film. On the right ten seats in front of one board: ten agree. On the left the agent that
// made the poster, its lamp out, and the file, which still says done. After "nobody starts" nothing moves for
// a second and a half. Then the count: ten agree, none is right (lab/out.txt, 4).
import { ME, at, p } from "../../assets/plates/src/kit.mjs";
import { strip } from "../../assets/plates/src/close.mjs";
import { book, chain, desk, lamp, mark, markAt, pen, rows, work } from "../../assets/plates/src/parts.mjs";
import { sheet } from "./_board.mjs";
import { C, hallClose, hallCss } from "./_hall.mjs";
import { withKit } from "./_motion.mjs";
import { fig, sheetCss } from "./_sheet.mjs";

const FL = 872, BK = { x: 742, y: 776, s: 1.15 };
const K = (id, v, more = "") => `<g class="K" id="${id}"${more}>${v.flat(9).join("")}</g>`;

export default {
  id: "10",
  css: `${sheetCss("#s10")}${hallCss("#s10")}
#s10 .K-l { --lit: 0; }
#s10 .big { position: absolute; top: 207px; font: var(--display-w) 138px/1 var(--display); color: var(--ink); white-space: nowrap; letter-spacing: -1px; }
#s10 .ld { stroke: var(--ink2); stroke-width: 1.6; }
#s10 .un { stroke: var(--ink); stroke-width: 5; }
#s10 .un.b { stroke: var(--link); }
#s10 .sm { font-size: 17px; line-height: 1.5; }`,
  html(ctx) {
    const f = at(300, FL, 1.4), b = at(BK.x, BK.y, BK.s), P = at(BK.x - 11 * BK.s, BK.y - 112 * BK.s, BK.s, -38), e = P(117, 0), w = work.poster(f);
    return `${fig(ctx, 7, "TEN MINUTES LATER")}
<div class="big b" id="s10-a" style="left:114px">10 agree</div><div class="big" id="s10-r" style="left:560px">0 right</div>
${sheet("s10-sh", `${hallClose("s10", ["w", "p", "p", "d", "d", "d"])}
<path class="K" id="s10-fl" stroke-width="2.2" d="M118 ${FL}L940 ${FL}"/>
${K("s10-ds", desk(f, "poster-agent", 15.5))}${K("s10-sh2", w.sheet)}${K("s10-ar", w.art)}<g class="K K-l" id="s10-lm">${lamp(f).flat(9).join("")}</g>
${K("s10-st", [p(ME, `M${BK.x - 142} ${BK.y + 9}L${BK.x + 142} ${BK.y + 9}L${BK.x + 126} ${BK.y + 27}L${BK.x - 126} ${BK.y + 27}Z`, 2, "bg"), p(ME, `M${BK.x - 15} ${BK.y + 27}L${BK.x - 15} ${FL}M${BK.x + 15} ${BK.y + 27}L${BK.x + 15} ${FL}`, 2)])}
${K("s10-bk", [book(b), rows(b), ..."dppddd".split("").map((c, i) => mark(b, ...markAt(i), 4.6, c)), chain(`M${e[0] + 3} ${e[1] + 3}C${e[0] + 48} ${e[1] + 28} ${BK.x + 178} ${BK.y - 84} ${BK.x + 130} ${BK.y + 8}`, 29, 4.8, 1.2), pen(P)])}
<path class="ld" id="s10-ld" d="M636 ${C.y + 20}L636 ${BK.y - 112 * BK.s - 4}L650 ${BK.y - 112 * BK.s - 4}"/>
${strip("s10-f", 120, C.y, 400, 14, 400, C.h, "Make the poster", "d")}
<path class="un b" id="s10-u1" d="M120 345L478 345"/><path class="un" id="s10-u2" d="M566 345L856 345"/>`)}
<div class="say" id="s10-lf" style="left:120px;top:424px">the file still says done</div>
<div class="sm" id="s10-n1" style="left:1010px;top:200px">THREE STAND-INS LOOKED AT THE LIST 894 TIMES,<br>STARTED 0 JOBS.</div>
<div class="sm" id="s10-n2" style="left:1010px;top:262px">XO SPACE TELLS ITS AGENTS TO GO BY THE FILE.</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const left = ["#s10-st", "#s10-bk", "#s10-ld", "#s10-f"], go = w("agents") - 0.1;
    // the room stands as frame 09 left it, only Nina is back on her stool: nothing of it draws itself again
    H.say("#s10-a", w("agrees") - 0.12, { y: 18 });
    // the workshop: faint at first; the dark lamp comes forward on "nobody starts"
    H.on(["#s10-fl"], 0.02, 0.4, 0);
    ["#s10-ds", "#s10-sh2", "#s10-ar", "#s10-lm"].forEach((q) => { tl.fromTo($(q), { opacity: 0 }, { opacity: 0.22, duration: 0.35, ease: "none" }, S + 0.05); H.dim($(q), 0.22, 1, w("And") - 0.05, 0.35); });
    left.forEach((q) => { tl.fromTo($(q), { opacity: 0 }, { opacity: 0.22, duration: 0.35, ease: "none" }, S + 0.1); H.dim($(q), 0.22, 1, go, 0.35); });
    // nothing moves here for a second and a half
    H.say("#s10-lf", w("file", 1) - 0.1);
    H.say("#s10-r", w("done") - 0.12, { y: 18 });
    H.say("#s10-n1", w("We") - 0.1);
    H.say("#s10-n2", w("ten") - 0.05);
    k.draw([$("#s10-u1")], S + w("agree", 0) - 0.1, 0.4, 0);
    k.draw([$("#s10-u2")], S + w("right") - 0.1, 0.4, 0);
  }),
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("done") - 0.05, vol: 0.2 }];
  },
};
