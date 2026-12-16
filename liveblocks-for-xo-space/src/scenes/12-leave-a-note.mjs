// 12 · The same wish, done right, on the whole sheet. Nina leaves a note. XO Space takes it to the agent. The lamp
// goes on, the file changes, and only then the board turns. The numbers give the order, not the times
// (lab/out.txt, 5). For a moment the file is ahead of the board: three of five. Then all five.
import { at, p } from "../../assets/plates/src/kit.mjs";
import { note } from "../../assets/plates/src/close.mjs";
import { BENCH, BOOK, SIT } from "../../assets/plates/src/market-geo.mjs";
import { withKit } from "./_motion.mjs";
import { OFFICE, WORKSHOP, bookMarks, fig, sheetCss, stage } from "./_sheet.mjs";
import { laterMark, noteBox, step, wideBoard, wideCss, wideWire, WB } from "./_wide.mjs";

const N0 = [1112, 700];
// the way of the note: in at the office window, out on the other side, over the benches to the first one
const WAY = `M${N0.join(" ")}C1060 700 1040 630 996 630C930 630 940 540 860 540C780 540 760 620 704 620C640 620 660 506 560 506L364 506C314 506 302 520 300 554`;

export default {
  id: "12",
  css: `${sheetCss("#s12")}${wideCss("#s12")}
#s12 .hit { stroke: var(--ink); stroke-width: 3; }
#s12 .five { fill: var(--ink); stroke: none; }
#s12 .five.b { fill: var(--link); }
#s12 .sm { font-size: 17px; }`,
  html(ctx) {
    const tick = (x, y) => `M${x - 9} ${y}L${x - 2.5} ${y + 7}L${x + 10} ${y - 8}`;
    return `${fig(ctx, 9, "THE SAME WISH, AS A NOTE")}
<div class="ttl" id="s12-t">Leave a note instead</div>
${stage(ctx, "market", "s12-sh", ["floor", WORKSHOP, OFFICE.slice(0, 4), "rows", bookMarks("s12-m", "dppddd"), laterMark("s12-m0b", 0, "p"), "book-lamp", "chain", "pen", "hall", "cords", "bulbs",
    `<g class="pr" id="s12-pp"><path class="no bg" d="M1332 352L1464 352L1464 380L1332 380Z"/><text class="mono" x="1399.5" y="372" text-anchor="middle" font-size="18" letter-spacing="3">PROPOSED</text></g>`,
    wideBoard("s12", ["dp", "p", "p", "d", "d", "d"]), wideWire("s12"), noteBox("s12"), "sit-nina", "sit-tom",
    p(at(), `M${BOOK.x - 112} ${BOOK.y - 122}L${BOOK.x - 8} ${BOOK.y - 122}L${BOOK.x - 8} ${BOOK.y - 102}L${BOOK.x - 112} ${BOOK.y - 102}Z`, 3, "hit").replace("<path", '<path id="s12-hit"'),
    // the first number lies under the note, so that the words stay whole when the note goes past it
    step("s12-n1", 1, 1034, 644, true),
    `<path class="no" id="s12-way" d="${WAY}" stroke="none"/>`, `<g id="s12-nt"><g id="s12-ns">${note("s12-no", 0, 0, "The date is wrong.", { w: 190, h: 42, size: 22 })}</g></g>`,
    `<g id="s12-go" opacity="0"><path class="pull" d="M-6 0A6 6 0 1 1 6 0A6 6 0 1 1 -6 0Z"/></g>`,
    step("s12-n2", 2, 851, 374, true), step("s12-n3", 3, BENCH.poster + 46, 512), step("s12-n4", 4, 748, 541), step("s12-n5", 5, 1746, WB.y, true),
    `<path class="K" id="s12-v" stroke-width="3.6" d="${[[BENCH.poster - 62, 520], [BENCH.map - 62, 520], [BENCH.letters - 62, 520], [SIT.nina + 56, 668], [SIT.tom + 56, 668]].map(([x, y]) => tick(x, y)).join("")}"/>`])}
<div class="sm" id="s12-f" style="left:120px;top:836px">LOCAL RUN. THE NUMBERS GIVE THE ORDER, NOT THE TIMES.</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const leave = w("leaves") - 0.15, take = w("takes") - 0.75, there = w("agent") + 0.25, start = w("starts") - 0.1, file = w("changes") - 0.1, turn = w("turns") - 0.1;
    // the whole sheet again, all at once
    H.on(["floor", "workshop", "office", "hall"], 0.0, 0.6, 0.4);
    H.on(["desk-poster", "desk-map", "desk-letters", "stand", "book", "rows", "#s12-m", "book-lamp", "chain", "pen"], 0.12, 0.5, 0.25);
    H.on(["sheet-poster", "sheet-map", "sheet-letters", "art-poster", "art-map", "art-letters", "lamp-poster", "lamp-map", "lamp-letters", "cords", "bulbs"], 0.2, 0.5, 0.25);
    H.on(["#s12-b-fr"], 0.15, 0.5, 0.2);
    for (let i = 0; i < 6; i++) {
      H.on(["#s12-b-n" + i, "#s12-b-p" + i], 0.25 + i * 0.03, 0.35, 0.1);
      k.fade($("#s12-b-r" + i), S + 0.3 + i * 0.03, 0.3);
    }
    H.on(["sit-nina", "sit-tom", "#s12-w", "#s12-box"], 0.35, 0.5, 0.25);
    k.fade([$(".K-cone-map"), $(".K-cone-letters"), $(".K-rays-map"), $(".K-rays-letters"), $(".K-cone-book"), $("#s12-pp")], S + 0.7, 0.35);
    H.say("#s12-t", w("leaves") - 0.5);
    H.say("#s12-f", 1.4);
    // 1: the note
    const nt = $("#s12-nt"), ns = $("#s12-ns"), way = $("#s12-way"), go = $("#s12-go"), wp = $("#s12-w-p"), g = $("#s12-b-r0"), lamp = $(".K-lamp-poster");
    k.fade(nt, S + leave, 0.3);
    k.fade($("#s12-n1"), S + leave + 0.15, 0.3);
    k.fade($("#s12-n2"), S + w("XO") - 0.1, 0.3);
    H.run((t) => {
      const up = 26 * (1 - H.s01(t, leave, leave + 0.45)), u = H.s01(t, take, there), q = H.alongPath(way, u), z = 1 - 0.42 * H.s01(t, take, take + 0.6);
      nt.setAttribute("transform", "translate(" + q[0].toFixed(1) + " " + (q[1] + up).toFixed(1) + ")");
      ns.setAttribute("transform", "scale(" + z.toFixed(3) + ")");
      // 3: the agent starts again, its lamp goes on
      lamp.style.setProperty("--lit", H.l01(t, start, start + 0.15).toFixed(2));
      // 5: the pull along the wire, and the slat
      const v = H.s01(t, file + 0.5, turn), r = H.alongPath(wp, v);
      go.setAttribute("transform", "translate(" + r[0].toFixed(1) + " " + r[1].toFixed(1) + ")");
      go.setAttribute("opacity", (H.l01(t, file + 0.5, file + 0.6) * (1 - H.l01(t, turn, turn + 0.15))).toFixed(2));
      H.slat(g, G.h, [[0, "d"], [turn, "p"]], t, 0.6);
    });
    tl.fromTo([$(".K-cone-poster"), $(".K-rays-poster")], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, S + start);
    H.dim($(".K-art-poster"), 1, 0, start + 0.2, 0.3);
    H.dim($(".K-art-poster"), 0, 1, w("again") + 0.7, 0.9);
    k.fade($("#s12-n3"), S + start - 0.1, 0.3);
    // 4: the file changes first
    k.fade($("#s12-n4"), S + w("file") - 0.1, 0.3);
    tl.set($("#s12-m0b"), { opacity: 1 }, S + file);
    tl.set($("#s12-m0"), { opacity: 0 }, S + file);
    k.draw([$("#s12-hit")], S + file - 0.05, 0.45, 0);
    k.counter(S + file, "ON THE SAME PAGE, OUT OF 5", 3, 0.5);
    k.fade($("#s12-n5"), S + w("board") - 0.1, 0.3);
    // all five
    k.draw([$("#s12-v")], S + w("all") - 0.1, 0.8, 0);
    k.counter(S + w("five"), "ON THE SAME PAGE, OUT OF 5", 5, 0.6);
  }, { h: WB.h }),
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("leaves") - 0.1, vol: 0.16 }, { name: "whoosh", at: ctx.word("takes") - 0.5, vol: 0.1 }, { name: "tick", at: ctx.word("starts") - 0.1, vol: 0.18 }, { name: "pencil", at: ctx.word("changes") - 0.1, vol: 0.14 }, { name: "lock", at: ctx.word("turns") + 0.25, vol: 0.18 }];
  },
};
