// 09 · Now there are two lists. The page of the file on the left, the board on the right, row beside row. Between
// them the finished poster, with a wrong date. Nina gets up, takes a pole, hooks it to the poster's slat, and
// turns the board back to waiting. The file doesn't hear of it.
import { ME, at, rbox } from "../../assets/plates/src/kit.mjs";
import { halfBook, pageRows, poleAt, poster, wide } from "../../assets/plates/src/close.mjs";
import { person } from "../../assets/plates/src/parts.mjs";
import { SEAT } from "../../assets/plates/src/close.mjs";
import { sheet } from "./_board.mjs";
import { AT, C, PG, hallClose, hallCss } from "./_hall.mjs";
import { withKit } from "./_motion.mjs";
import { fig, sheetCss } from "./_sheet.mjs";

export const PGR = { size: 23.4, left: 8, right: 23, small: 16 };
const PO = { x: 702, y: 366, w: 226 }, N = poleAt(1688, SEAT.floor, 0.93, AT.sr + 12, C.y);

export default {
  id: "09",
  css: `${sheetCss("#s09")}${hallCss("#s09")}
#s09 .rg { stroke: var(--ink); }
#s09 .sm { font-size: 17px; }`,
  html(ctx) {
    const dy = PO.y + 264 * (PO.w / 250);
    return `${fig(ctx, 6, "THE FILE AND THE BOARD")}
<div class="ttl" id="s09-t">Now there are two lists</div>
<div class="lab" id="s09-lf" style="left:122px">the file</div><div class="lab b" id="s09-lb" style="left:1000px">the board</div>
${sheet("s09-sh", `<g class="K" id="s09-pg">${halfBook(wide(PG.x, PG.y, PG.s, PG.sx)).join("")}</g>${pageRows("s09-g", PG, "dppddd", PGR).join("")}
${hallClose("s09", ["dw", "p", "p", "d", "d", "d"], { up: true })}
<g class="K" id="s09-nina">${person(at(SEAT.x(0), SEAT.floor, SEAT.s), "nina").join("")}</g>
${poster("s09-po", PO.x, PO.y, PO.w)}${rbox(ME, PO.x + 24, dy - 33, PO.w - 48, 46, 12, 3.4, "rg").replace("<path", '<path id="s09-ring"')}
<g class="K" id="s09-up">${N.nina.join("")}</g><g class="pr" id="s09-pole">${N.pole.join("")}</g><g class="K" id="s09-hand">${N.hand.join("")}</g>`)}
<div class="sm" id="s09-sat" style="left:660px;width:310px;text-align:center;top:698px">12 JUNE 2027<br>IS A SATURDAY</div>
<div class="sm" id="s09-f" style="left:120px;top:790px">WE LEFT THE PROPOSAL'S RULE OUT,<br>TO SEE WHY IT IS THERE.</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const up = w("reaches") - 0.35, turn = w("turns") + 0.12;
    H.on(["#s09-pg"], 0.02, 0.7, 0.4);
    for (let i = 0; i < 6; i++) k.fade($("#s09-g-r" + i), S + 0.35 + i * 0.07, 0.3);
    H.on(["#s09-hall", "#s09-b-fr"], 0.1, 0.8, 0.4);
    for (let i = 0; i < 6; i++) {
      H.on(["#s09-b-n" + i, "#s09-b-p" + i], 0.4 + i * 0.06, 0.45, 0.2);
      k.fade($("#s09-b-r" + i), S + 0.5 + i * 0.06, 0.35);
    }
    H.on(["#s09-nina"], 0.6, 0.5, 0.25);
    for (let i = 1; i < 10; i++) H.on(["#s09-p-" + i], 0.6 + i * 0.04, 0.5, 0.25);
    k.fade($("#s09-p-0"), S + 0.6, 0.3);
    H.say("#s09-t", w("two") - 0.3);
    H.say("#s09-lf", w("file") - 0.12);
    H.say("#s09-lb", w("board") - 0.12);
    // the poster, and its date
    H.on(["#s09-po-paper", "#s09-po-pic"], w("Nina") - 0.25, 0.7, 0.4);
    k.fade([$("#s09-po-words"), $("#s09-po-date")], S + w("Nina") + 0.1, 0.35);
    k.draw([$("#s09-ring")], S + w("wrong") - 0.05, 0.55, 0);
    H.say("#s09-sat", w("date") + 0.1);
    // she gets up and takes the pole
    H.dim($("#s09-nina"), 1, 0, up - 0.2, 0.25);
    H.on(["#s09-up"], up, 0.5, 0.2);
    H.on(["#s09-hand"], up + 0.1, 0.4, 0.1);
    H.on(["#s09-pole"], up + 0.2, 0.55, 0.1);
    H.say("#s09-f", w("made") + 0.1);
    // and turns the board. The pole gives a short pull
    const g = $("#s09-b-r0"), pole = $("#s09-pole"), hand = $("#s09-hand");
    H.run((t) => {
      H.slat(g, G.h, [[0, "d"], [turn, "w"]], t, 0.7);
      const d = 11 * H.s01(t, turn - 0.05, turn + 0.3) * (1 - H.s01(t, turn + 0.55, turn + 1));
      pole.setAttribute("transform", "translate(0 " + d.toFixed(2) + ")");
      hand.setAttribute("transform", "translate(0 " + d.toFixed(2) + ")");
    });
    k.counter(S + w("waiting"), "ON THE SAME PAGE, OUT OF 5", 3, 0.6);
  }, { h: C.h }),
  sfx(ctx) {
    return [{ name: "page", at: ctx.seg.start + 0.1, vol: 0.16 }, { name: "pencil", at: ctx.word("wrong"), vol: 0.16 }, { name: "lock", at: ctx.word("turns") + 0.55, vol: 0.2 }];
  },
};
