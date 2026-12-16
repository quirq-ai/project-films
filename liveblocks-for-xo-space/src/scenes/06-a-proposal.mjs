// 06 · The whole building for the first time. Everything in ink is there today: the workshop, the book, the
// pen, and on open ground two people whose screens keep asking. Then the hall draws itself round them, in
// blue dashes, and with it the key: built, proposed. It stays over every frame after this one.
import { SCREENS } from "../../assets/plates/src/market-geo.mjs";
import { withKit } from "./_motion.mjs";
import { OFFICE, WORKSHOP, bookMarks, fig, sheetCss, stage } from "./_sheet.mjs";

const [nx, ny] = SCREENS.clock.nina, [tx, ty] = SCREENS.clock.tom;
export const ASK = { nina: "M1146 612C1096 612 1060 628 1004 628L970 636", tom: "M1500 552C1464 552 1462 452 1420 452L1084 452C1040 452 1046 606 1004 610L970 618" };

export default {
  id: "06",
  css: `${sheetCss("#s06")}
#s06 .K-lamp-poster { --lit: 0; }
#s06 .ask { stroke: var(--ink2); stroke-width: 1.5; }
#s06 .dot { fill: var(--ink); stroke: none; }
#s06 .slip { fill: var(--surface); stroke: var(--ink); stroke-width: 1.6; stroke-dasharray: none; }
#s06 .key { position: absolute; left: 120px; top: 318px; display: flex; gap: 44px; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 2px; white-space: nowrap; }
#s06 .key span { display: flex; align-items: center; gap: 16px; }
#s06 .key svg { width: 74px; height: 10px; overflow: visible; }
#s06 .key path { stroke: currentColor; stroke-width: 3.4; fill: none; stroke-linecap: round; }
#s06 .sm { font-size: 17px; line-height: 1.45; }`,
  html(ctx) {
    return `${fig(ctx, 4, "THE NIGHT MARKET, CUT OPEN")}
${stage(ctx, "market", "s06-sh", ["floor", WORKSHOP, OFFICE, "hall", "cords", "bulbs",
    `<g id="s06-asks"><path class="ask" id="s06-an" d="${ASK.nina}"/><path class="ask" id="s06-at" d="${ASK.tom}"/></g>`,
    bookMarks("s06-m", "dppddd"), "screen-nina", "clock-nina", "sit-nina", "screen-tom", "clock-tom", "sit-tom",
    `<path class="hd" stroke-width="2.4" id="s06-hn" d="M${nx} ${ny}L${nx} ${ny - 19}"/><path class="hd" stroke-width="2.4" id="s06-ht" d="M${tx} ${ty}L${tx} ${ty - 19}"/>`,
    `<g id="s06-dot" opacity="0"><path class="dot" d="M-6 0A6 6 0 1 1 6 0A6 6 0 1 1 -6 0Z"/></g><g id="s06-slip" opacity="0"><path class="slip" d="M-8 -10L8 -10L8 10L-8 10Z"/><path class="slip" d="M-4 -4L4 -4M-4 1L4 1"/></g>`])}
<div class="ttl" id="s06-t">XO Space has no such room</div>
<div class="say" id="s06-l1" style="left:120px;top:268px">today: the file,</div><div class="say" id="s06-l2" style="left:295px;top:268px">and screens that keep asking</div>
<div class="say" id="s06-no" style="left:1010px;width:780px;top:322px;text-align:center">open ground</div>
<div class="key" id="s06-key"><span id="s06-k1"><svg viewBox="0 0 74 10"><path d="M2 5H72"/></svg>BUILT TODAY</span><span class="b" id="s06-k2"><svg viewBox="0 0 74 10"><path d="M2 5H14M22 5H34M42 5H54M62 5H72"/></svg>ONLY PROPOSED</span></div>
<div class="say b" id="s06-own" style="left:1602px;top:556px;font-size:29px">our own<br>small one,<br>to try it</div>
<div class="sm" id="s06-f1" style="left:120px;top:832px">XO SPACE'S CHATS AND TERMINALS ALREADY STREAM.<br>THE LIST OF JOBS DOES NOT.</div>
<div class="sm b" id="s06-f2" style="left:1020px;top:832px">A PROPOSAL OF SEPTEMBER 2026. NOT IN XO SPACE 2.3.0,<br>NOR IN ITS CODE ON 15 DEC 2026.</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const say = w("screens"), hall = w("room", 1) - 0.12, prop = w("proposal") - 0.5, built = w("built") - 0.15;
    // today
    H.on(["floor", "workshop", "office"], 0.02, 0.75, 0.55);
    H.on(["desk-poster", "desk-map", "desk-letters", "stand"], 0.25, 0.55, 0.3);
    H.on(["sheet-poster", "sheet-map", "sheet-letters", "art-poster", "art-map", "art-letters", "lamp-poster", "lamp-map", "lamp-letters"], 0.45, 0.6, 0.3);
    H.on(["book", "rows", "#s06-m", "book-lamp", "chain", "pen"], 0.5, 0.65, 0.4);
    H.on(["screen-nina", "screen-tom", "sit-nina", "sit-tom"], 0.6, 0.6, 0.35);
    H.on(["clock-nina", "clock-tom", "#s06-hn", "#s06-ht"], 0.85, 0.5, 0.2);
    k.fade([$(".K-cone-map"), $(".K-cone-letters"), $(".K-rays-map"), $(".K-rays-letters")], S + 1.1, 0.4);
    tl.set([$(".K-cone-poster"), $(".K-rays-poster")], { opacity: 0 }, S);
    H.say("#s06-t", w("XO") - 0.1);
    H.say("#s06-no", w("no") - 0.2);
    H.dim($("#s06-no"), 1, 0, hall - 0.15, 0.3);
    // the file
    H.say("#s06-l1", w("Today") - 0.08);
    k.fade($(".K-cone-book"), S + w("file") - 0.15, 0.35);
    H.say("#s06-l2", say - 0.12);
    H.say("#s06-f1", say);
    // the screens ask. Nina's clock has ten seconds to go, so her copy stays behind
    k.draw([$("#s06-at"), $("#s06-an")], S + say - 0.05, 0.6, 0.2);
    const pt = $("#s06-at"), dot = $("#s06-dot"), slip = $("#s06-slip"), go = w("keep") + 0.05;
    H.run((t) => {
      H.hand($("#s06-ht"), G.tx, G.ty, t - go);
      H.hand($("#s06-hn"), G.nx, G.ny, t - go - 13.4);
      const a = H.s01(t, go, go + 0.62), b = H.s01(t, go + 0.74, go + 1.4), p = H.alongPath(pt, a), q = H.alongPath(pt, 1 - b);
      dot.setAttribute("transform", "translate(" + p[0].toFixed(1) + " " + p[1].toFixed(1) + ")");
      dot.setAttribute("opacity", (H.l01(t, go, go + 0.08) * (1 - H.l01(t, go + 0.62, go + 0.72))).toFixed(2));
      slip.setAttribute("transform", "translate(" + q[0].toFixed(1) + " " + q[1].toFixed(1) + ")");
      slip.setAttribute("opacity", (H.l01(t, go + 0.7, go + 0.78) * (1 - H.l01(t, go + 1.4, go + 1.5))).toFixed(2));
    });
    // the proposal
    H.on(["hall"], hall, 0.95, 0.5);
    H.on(["cords", "bulbs"], hall + 0.9, 0.5, 0.5);
    k.rise($("#s06-k1"), S + prop, { y: 10, dur: 0.4 });
    k.rise($("#s06-k2"), S + prop + 0.2, { y: 10, dur: 0.4 });
    k.fade($$(".fig .ky"), S + prop + 0.6, 0.4);
    H.say("#s06-f2", hall + 0.15);
    H.say("#s06-own", built);
    H.dim($("#s06-asks"), 1, 0.3, hall + 0.2, 0.5);
  }, { nx, ny, tx, ty }),
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.18 }, { name: "tick", at: ctx.word("keep") + 0.05, vol: 0.2 }, { name: "pencil", at: ctx.word("room", 1) - 0.1, vol: 0.2 }];
  },
};
