// 07 · The hall from close by. On its wall the board: six names, and beside each name a slat with three
// painted sides. The slats turn to what the list says. Then the poster is done: first the file changes,
// then a wire from the pen turns the slat, and ten seats see it at the same moment (lab/out.txt, 3).
import { ME, at, p } from "../../assets/plates/src/kit.mjs";
import { hallFrame, seats, strip, wire } from "../../assets/plates/src/close.mjs";
import { book, chain, mark, markAt, pen, rows } from "../../assets/plates/src/parts.mjs";
import { board, boardAt, sheet } from "./_board.mjs";
import { withKit } from "./_motion.mjs";
import { fig, sheetCss } from "./_sheet.mjs";

const B = { x: 640, names: 500, gap: 16, slats: 560, y: 324, pitch: 60, h: 49 }, A = boardAt(B);
const BK = { x: 292, y: 542, s: 1.3 }, S7 = { floor: 872, s: 0.92, x: (i) => 668 + i * 117, nina: 0, tom: 7 };
const pinX = A.sl - B.gap / 2;

export default {
  id: "07",
  css: `${sheetCss("#s07")}
#s07 .wr { color: var(--link); }
#s07 .pull { fill: var(--link); stroke: none; }
#s07 .inv { fill: var(--bg) !important; }
#s07 .see { fill: var(--link); stroke: none; }
#s07 .num { position: absolute; left: 116px; top: 640px; font: var(--display-w) 92px/1 var(--display); color: var(--link); white-space: nowrap; }
#s07 .sm { font-size: 17px; line-height: 1.5; }`,
  html(ctx) {
    const f = at(BK.x, BK.y, BK.s), P = at(BK.x - 11 * BK.s, BK.y - 112 * BK.s, BK.s, -38), e = P(117, 0);
    const K = (id, v, more = "") => `<g class="K" id="${id}"${more}>${v.flat(9).join("")}</g>`;
    const w = wire("s07-w", [[e[0] + 6, e[1] - 3], [598, e[1] - 3], [598, 268], [pinX, 268], [pinX, A.row(5)]], { wheels: [[598 - 7, e[1] - 10], [605, 275], [pinX - 7, 275]] });
    return `${fig(ctx, 5, "THE HALL, FROM CLOSE BY")}
<div class="ttl" id="s07-t">Everyone sees it turn</div>
${sheet("s07-sh", `${hallFrame("s07-hall", { x0: 606, x1: 1800, top: 236, hooks: [[760, 277], [1640, 277]] })}
${w}${board("s07-b", B, ["wpd", "wp", "wp", "wd", "wd", "wd"])}
<g id="s07-go" opacity="0"><path class="pull" d="M-7 0A7 7 0 1 1 7 0A7 7 0 1 1 -7 0Z"/></g>
${seats("s07-p", { S: S7 })}
<path class="see" id="s07-see" opacity="0" d="${Array.from({ length: 10 }, (_, i) => { const x = S7.x(i), y = 694; return `M${x - 7} ${y}A7 7 0 1 1 ${x + 7} ${y}A7 7 0 1 1 ${x - 7} ${y}Z`; }).join("")}"/>
${K("s07-bk", [book(f), rows(f), ..."pppddd".split("").map((c, i) => (i ? mark(f, ...markAt(i), 4.6, c) : [])), p(ME, `M${BK.x - 158} ${BK.y + 18}L${BK.x + 158} ${BK.y + 18}`, 2.4)])}
<g class="K" id="s07-m0">${mark(f, ...markAt(0), 4.6, "p").join("")}</g><g class="K" id="s07-m1" opacity="0">${mark(f, ...markAt(0), 4.6, "d").join("")}</g>
${K("s07-ch", [chain(`M${e[0] + 3} ${e[1] + 3}C${e[0] + 50} ${e[1] + 34} ${BK.x + 190} ${BK.y - 90} ${BK.x + 148} ${BK.y + 8}`, 31, 5, 1.3)])}${K("s07-pen", [pen(P)])}
${strip("s07-f0", 120, 598, 232, 10, 218, 39, "Make the poster", "p")}${strip("s07-f1", 120, 598, 232, 10, 218, 39, "Make the poster", "d").replace("<g ", '<g opacity="0" ')}`)}
<div class="num" id="s07-n">0.22</div>
<div class="sm b" id="s07-nl" style="left:296px;top:661px">THOUSANDTHS OF A SECOND,<br>FIRST SEAT TO LAST</div>
<div class="sm" id="s07-s" style="left:120px;top:764px">TEN SEATS: NINA, TOM AND EIGHT<br>STAND-INS, ALL ON ONE MAC.<br>OVER THE INTERNET, ADD THE TRIP.</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const set = w("list") - 0.15, done = w("done") - 0.05, turn = w("turns") - 0.1, B = G.B;
    // the hall, and the file that it stands beside
    H.on(["#s07-hall"], 0.02, 0.9, 0.5);
    H.on(["#s07-bk", "#s07-m0", "#s07-ch", "#s07-pen"], 0.1, 0.7, 0.4);
    H.on(["#s07-f0"], 0.4, 0.5, 0.2);
    H.on(["#s07-b-fr"], 0.2, 0.7, 0.3);
    for (let i = 0; i < 6; i++) {
      H.on(["#s07-b-n" + i, "#s07-b-p" + i], 0.45 + i * 0.07, 0.5, 0.2);
      k.fade($("#s07-b-r" + i), S + 0.55 + i * 0.07, 0.35);
    }
    for (let i = 0; i < 10; i++) H.on(["#s07-p-" + i], w("board") + 0.1 + i * 0.06, 0.5, 0.25);
    H.say("#s07-s", w("board") + 0.3);
    H.on(["#s07-w"], w("list") + 0.35, 0.7, 0.5);
    H.say("#s07-t", w("When") - 0.15);
    // the file first
    tl.set($("#s07-f1"), { opacity: 1 }, S + done);
    tl.set($("#s07-f0"), { opacity: 0 }, S + done);
    tl.set($("#s07-m1"), { opacity: 1 }, S + done);
    tl.set($("#s07-m0"), { opacity: 0 }, S + done);
    // then the board
    const path = $("#s07-w-p"), go = $("#s07-go"), slats = [0, 1, 2, 3, 4, 5].map((i) => $("#s07-b-r" + i)), says = ["p", "p", "p", "d", "d", "d"];
    H.run((t) => {
      slats.forEach((g, i) => H.slat(g, B.h, [[0, "w"], [set + i * 0.11, says[i]]].concat(i ? [] : [[turn, "d"]]), t));
      // the pull goes along the wire, to the first pin
      const u = H.s01(t, done + 0.15, turn), q = H.alongPath(path, u * G.first);
      go.setAttribute("transform", "translate(" + q[0].toFixed(1) + " " + q[1].toFixed(1) + ")");
      go.setAttribute("opacity", (H.l01(t, done + 0.12, done + 0.2) * (1 - H.l01(t, turn + 0.05, turn + 0.2))).toFixed(2));
    });
    H.say("#s07-n", w("everyone") - 0.1);
    H.say("#s07-nl", w("everyone") + 0.05);
    k.fade($("#s07-see"), S + w("together") - 0.05, 0.08);
    k.counter(S + w("together"), "ON THE SAME PAGE, OUT OF 5", 5, 0.6);
  }, { B, first: 0.837 }),
  sfx(ctx) {
    const set = ctx.word("list") - 0.15;
    return [...[0, 1, 2, 3, 4, 5].map((i) => ({ name: "tick", at: set + i * 0.11, vol: 0.12 })), { name: "pencil", at: ctx.word("done") - 0.05, vol: 0.14 }, { name: "lock", at: ctx.word("turns") + 0.3, vol: 0.2 }];
  },
};
