// 16 · The answer, on the whole sheet by day. The five are counted once more, then the one room and the one
// place. The sheet steps back, and everything fades but the book with its pen and the board that repeats it.
import { ME, at, dashD, dcurve, p, r1 } from "../../assets/plates/src/kit.mjs";
import { markAt } from "../../assets/plates/src/parts.mjs";
import { BENCH, BOARD, BOOK, PEN, SIT } from "../../assets/plates/src/market-geo.mjs";
import { closeCss, closeHtml } from "./_close.mjs";
import { withKit } from "./_motion.mjs";
import { OFFICE, WORKSHOP, bookMarks, fig, sheetCss, stage } from "./_sheet.mjs";
import { WA, noteBox, wideBoard, wideCss, wideWire } from "./_wide.mjs";

const B = at(BOOK.x, BOOK.y), P = at(PEN.x, PEN.y, 1, PEN.deg);
const tick = (x, y) => `M${x - 9} ${y}L${x - 2.5} ${y + 7}L${x + 10} ${y - 8}`;
const FIVE = [[SIT.nina + 56, 668], [SIT.tom + 56, 668], [BENCH.poster - 62, 520], [BENCH.map - 62, 520], [BENCH.letters - 62, 520]];
// row by row from the book to the board: the same lines that made it a mirror in frame 11
const JOIN = [0, 1, 2, 3, 4, 5].map((i) => dashD([[BOOK.x + 120, B(...markAt(i))[1]], [BOARD.x - 18, WA.row(i)]], 9, 7)).join("");
// a ring by hand round the one pen
const RING = (() => { const c = P(58, 0), a = (PEN.deg * Math.PI) / 180, q = (u, v) => [c[0] + u * Math.cos(a) - v * Math.sin(a), c[1] + u * Math.sin(a) + v * Math.cos(a)].map(r1).join(" "); return `M${q(-78, -12)}C${q(-60, -44)} ${q(66, -40)} ${q(80, -2)}C${q(88, 38)} ${q(-62, 42)} ${q(-80, 4)}C${q(-86, -14)} ${q(-58, -34)} ${q(-20, -36)}`; })();

export default {
  id: "16",
  css: `${sheetCss("#s16")}${wideCss("#s16")}${closeCss("#s16")}
#s16 #s16-W { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 0 0; }
#s16 .mir { stroke: var(--link); stroke-width: 2.4; }
#s16 .rg { stroke: var(--ink); stroke-width: 4; }
#s16 .ttl { line-height: 1.02; }
#s16 .one { font-size: 44px; text-align: center; }
#s16 .last { position: absolute; left: 0; right: 0; top: 590px; text-align: center; font: var(--display-w) 64px/1.04 var(--display); color: var(--ink); white-space: nowrap; }
#s16 .last span { display: inline-block; }`,
  html(ctx) {
    return `${fig(ctx, 12, "ONE ROOM, ONE PLACE")}
<div class="ttl" id="s16-t">How do you keep all five<br>on the same page?</div>
<div id="s16-W">${stage(ctx, "market", "s16-sh", [`<g id="s16-WS">`, "floor", WORKSHOP, `</g>`, `<g id="s16-OF">`, "cone-book", "office", "stand", "book-lamp", `</g>`,
    `<g id="s16-BK">`, "book", "rows", bookMarks("s16-m", "dddddd"), "chain", "pen", `</g>`,
    `<g id="s16-HL">`, "hall", "cords", "bulbs", noteBox("s16"), `</g>`, `<g id="s16-BD">`, wideBoard("s16", ["d", "d", "d", "d", "d", "d"]), wideWire("s16"), `</g>`, `<g id="s16-PP">`, "sit-nina", "sit-tom", `</g>`,
    `<path class="mir" id="s16-mir" d="${JOIN}"/><path class="rg" id="s16-rg" d="${RING}"/>`,
    `<g class="K" id="s16-v">${FIVE.map(([x, y], i) => `<path id="s16-v${i}" stroke-width="3.6" d="${tick(x, y)}"/>`).join("")}</g>`])}
<div class="say one b" id="s16-o1" style="left:1094px;width:608px;top:334px"><span style="padding:0 16px;background:var(--bg)">one room</span></div>
<div class="say one" id="s16-o2" style="left:701px;width:300px;top:254px;color:var(--ink)">one place</div></div>
<div class="last"><span id="s16-l1">The room is a mirror,</span> <span id="s16-l2">never a second pen.</span></div>
${closeHtml("s16")}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const back = w("The", 2) - 0.6, g = ["WS", "OF", "BK", "HL", "BD", "PP"].reduce((o, n) => Object.assign(o, { [n]: $("#s16-" + n) }), {});
    // morning: the whole sheet again
    H.on(["floor", "workshop", "office", "hall"], 0.02, 0.8, 0.5);
    H.on(["desk-poster", "desk-map", "desk-letters", "stand", "book", "rows", "#s16-m", "book-lamp", "chain", "pen"], 0.2, 0.6, 0.3);
    H.on(["sheet-poster", "sheet-map", "sheet-letters", "art-poster", "art-map", "art-letters", "lamp-poster", "lamp-map", "lamp-letters", "cords", "bulbs"], 0.3, 0.6, 0.3);
    H.on(["#s16-b-fr"], 0.25, 0.5, 0.2);
    for (let i = 0; i < 6; i++) {
      H.on(["#s16-b-n" + i, "#s16-b-p" + i], 0.35 + i * 0.03, 0.35, 0.1);
      k.fade($("#s16-b-r" + i), S + 0.4 + i * 0.03, 0.3);
    }
    H.on(["sit-nina", "sit-tom", "#s16-w", "#s16-box"], 0.45, 0.5, 0.25);
    k.fade($(".K-cone-book"), S + 0.8, 0.35);
    H.say("#s16-t", w("how") - 0.2);
    // two people, and three agents: each one's lamp goes on as it is counted
    [w("two") - 0.05, w("people") + 0.05].forEach((t, i) => k.draw([$("#s16-v" + i)], S + t, 0.3, 0));
    ["poster", "map", "letters"].forEach((n, i) => {
      const t = w("three") - 0.05 + i * 0.2;
      k.draw([$("#s16-v" + (i + 2))], S + t, 0.3, 0);
      tl.fromTo([$(".K-cone-" + n), $(".K-rays-" + n)], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, S + t);
      tl.fromTo($(".K-lamp-" + n), { "--lit": 0 }, { "--lit": 1, duration: 0.2, ease: "none" }, S + t);
    });
    H.dim($("#s16-v"), 1, 0, w("Put") - 0.1, 0.3, true);
    // everyone who's watching, in one room
    H.dim([g.WS, g.OF, g.BK], 1, 0.3, w("Put"), 0.5, true);
    H.say("#s16-o1", w("one", 0) - 0.12);
    // the truth, in one place
    H.dim([g.OF, g.BK], 0.3, 1, w("keep", 1) - 0.1, 0.4);
    H.dim([g.HL, g.BD, g.PP], 1, 0.3, w("keep", 1), 0.5, true);
    H.say("#s16-o2", w("one", 1) - 0.12);
    // the sheet steps back, and is in place before the last line comes; what stays is the book with its pen, and the board
    H.dim($("#s16-t"), 1, 0, back, 0.3);
    H.dim([$("#s16-o1"), $("#s16-o2")], 1, 0, w("mirror") + 0.1, 0.35);
    H.dim(g.OF, 1, 0.3, back + 0.1, 0.5);
    H.dim(g.BD, 0.3, 1, back + 0.3, 0.5);
    const W = $("#s16-W");
    H.run((t) => {
      const u = H.s01(t, back, back + 0.85), s = 1 - (1 - G.s) * u;
      W.style.transform = "translate(" + (G.x * u).toFixed(2) + "px," + (G.y * u).toFixed(2) + "px) scale(" + s.toFixed(4) + ")";
    });
    H.say("#s16-l1", w("room", 1) - 0.1, { y: 16 });
    k.draw([$("#s16-mir")], S + w("mirror") - 0.1, 0.7, 0);
    H.say("#s16-l2", w("never") - 0.1, { y: 16 });
    k.draw([$("#s16-rg")], S + w("pen") - 0.1, 0.6, 0);
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s16-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s16-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s16-credit"), end + 0.8, { y: 12, dur: 0.8 });
  }, { s: 0.62, x: 368, y: 62 }),
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("mirror") - 0.05, vol: 0.14 }, { name: "seal", at: ctx.word("pen"), vol: 0.18 }];
  },
};
