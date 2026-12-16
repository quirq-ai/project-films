// 11 · The one rule. In the room you can look, and you can leave a note; turning the board is taken away. Then
// the pen gets a wire to the board, and the slat goes back to what the file says. Row for row the two lists
// are the same again: the board is a mirror (lab/out.txt, 5).
import { ME, at, dashD, dbox, mono, rbox, serif } from "../../assets/plates/src/kit.mjs";
import { halfBook, pageRows, wide, wire } from "../../assets/plates/src/close.mjs";
import { chain, pen } from "../../assets/plates/src/parts.mjs";
import { sheet } from "./_board.mjs";
import { AT, C, PG, hallClose, hallCss } from "./_hall.mjs";
import { withKit } from "./_motion.mjs";
import { fig, sheetCss } from "./_sheet.mjs";
import { PGR } from "./09-two-lists.mjs";

const K = (id, v, cls = "K") => `<g class="${cls}" id="${id}">${v.flat(9).join("")}</g>`;
const PEN = { x: 668, y: 560, s: 1.5, deg: -38 }, SG = { x: 716, y: 634, w: 168 }, pinX = AT.sl - C.gap / 2;
// what a person in the room may do: two slips that stay, and one that goes
const T = [["look", "*:read"], ["leave a note", "comments:write"], ["turn the board", "XO SPACE ONLY"]].map(([a, b], i) => ({ a, b, x: 120 + i * 284, w: 262 }));

export default {
  id: "11",
  css: `${sheetCss("#s11")}${hallCss("#s11")}
#s11 .mir { stroke: var(--link); stroke-width: 2; }
#s11 .x { stroke: var(--link); stroke-width: 3.2; }
#s11 .tk text { fill: currentColor; }
#s11 .tk .mono { font-size: 17px; letter-spacing: 1px; }`,
  html(ctx) {
    const P = at(PEN.x, PEN.y, PEN.s, PEN.deg), e = P(117, 0), y0 = 782;
    const w = wire("s11-w", [[e[0] + 8, e[1] - 4], [966, e[1] - 4], [966, 343], [pinX, 343], [pinX, AT.row(5)]], { wheels: [[959, e[1] - 11], [973, 350], [pinX - 7, 350]] });
    const tk = T.map((t, i) => `<g class="pr tk" id="s11-k${i}">${dbox(ME, t.x, y0, t.w, 90, 2, i < 2 ? "pa" : "bg", 11, 6)}${serif(ME, t.x + 20, y0 + 39, t.a, 30)}<text class="mono" x="${t.x + 20}" y="${y0 + 70}">${t.b}</text></g>`).join("");
    const mir = `<path class="mir" id="s11-mir" d="${[0, 1, 2, 3, 4, 5].map((i) => dashD([[654, AT.row(i)], [990, AT.row(i)]], 9, 7)).join("")}"/>`;
    return `${fig(ctx, 8, "THE PROPOSAL'S ONE RULE")}
<div class="ttl" id="s11-t">One rule</div>
<div class="lab" id="s11-lf" style="left:122px">the file</div><div class="lab b" id="s11-lb" style="left:1000px">the board <span id="s11-lm">is a mirror</span></div>
${sheet("s11-sh", `${K("s11-pg", halfBook(wide(PG.x, PG.y, PG.s, PG.sx)))}${pageRows("s11-g", PG, "dppddd", PGR).join("")}
${hallClose("s11", ["wd", "p", "p", "d", "d", "d"])}
${mir}${w}<g id="s11-go" opacity="0"><path class="pull" d="M-7 0A7 7 0 1 1 7 0A7 7 0 1 1 -7 0Z"/></g>
${K("s11-ch", [chain(`M${e[0] + 5} ${e[1] + 4}C${e[0] + 70} ${e[1] + 60} ${SG.x + SG.w + 40} ${SG.y - 70} ${SG.x + SG.w - 22} ${SG.y - 4}`, 21, 5.6, 1.4)])}${K("s11-pen", [pen(P, { fine: true })])}
${K("s11-sg", [rbox(ME, SG.x, SG.y, SG.w, 44, 3, 2.2, "pa"), mono(ME, SG.x + SG.w / 2, SG.y + 29, "XO SPACE", 21, { anchor: "middle", weight: 600, ls: 2.6 })])}
${tk}<path class="x" id="s11-x" d="M${T[2].x + 14} ${y0 + 31}L${T[2].x + 210} ${y0 + 31}"/>`)}
<div class="say b" id="s11-rl" style="left:120px;top:738px;font-size:29px">in the room you can</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const pull = w("what") - 0.05, turn = w("says") - 0.15;
    H.on(["#s11-pg"], 0.02, 0.5, 0.3);
    for (let i = 0; i < 6; i++) k.fade($("#s11-g-r" + i), S + 0.2 + i * 0.04, 0.25);
    // the hall stands as it was in frame 10
    k.fade([$("#s11-lf"), $("#s11-lb")], S + 0.4, 0.3);
    H.on(["#s11-pen", "#s11-ch"], 0.7, 0.6, 0.3);
    H.on(["#s11-sg"], 0.9, 0.5, 0.2);
    H.say("#s11-t", w("one") - 0.15);
    // what you may do in the room
    H.say("#s11-rl", w("In") - 0.05);
    H.on(["#s11-k0"], w("look") - 0.15, 0.4, 0.15);
    H.on(["#s11-k1"], w("leave") - 0.15, 0.4, 0.15);
    H.on(["#s11-k2"], w("Only") - 0.1, 0.4, 0.15);
    k.draw([$("#s11-x")], S + w("XO") - 0.05, 0.45, 0);
    // the pen gets a wire to the board
    H.on(["#s11-w"], w("writes") - 0.1, 0.85, 0.6);
    const path = $("#s11-w-p"), go = $("#s11-go"), g = $("#s11-b-r0");
    H.run((t) => {
      H.slat(g, G.h, [[0, "w"], [turn, "d"]], t, 0.65);
      const u = H.s01(t, pull, turn), q = H.alongPath(path, u * G.first);
      go.setAttribute("transform", "translate(" + q[0].toFixed(1) + " " + q[1].toFixed(1) + ")");
      go.setAttribute("opacity", (H.l01(t, pull, pull + 0.1) * (1 - H.l01(t, turn + 0.05, turn + 0.2))).toFixed(2));
    });
    // row for row the same
    k.draw([$("#s11-mir")], S + w("makes") + 0.05, 0.8, 0);
    k.fade($("#s11-lm"), S + w("mirror") - 0.1, 0.3);
    k.counter(S + w("mirror"), "ON THE SAME PAGE, OUT OF 5", 5, 0.6);
  }, { h: C.h, first: 0.71 }),
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("writes") - 0.05, vol: 0.16 }, { name: "lock", at: ctx.word("says") + 0.3, vol: 0.2 }];
  },
};
