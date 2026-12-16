// 14 · Night. The same cabinet, the same 54 boxes. The app starts again and reads its cards, the
// calculator's too. The slip that was turned away goes through the door, and the calculator answers. Then every
// box is looked at: none of them has changed (lab/out.txt, step 3).

import { withKit } from "./_motion.mjs";
import { BOOTH, BOXES, PLATES, STRIP, room } from "../../assets/plates/src/geo.mjs";
import { boxesHtml, leafHtml, mapCss, platesHtml, railHtml, roomNames, routesHtml, slipCss, slipHtml } from "./_map.mjs";
import { OVER_ROOMS, panelCss, panelHtml } from "./_panel.mjs";

const F = room(4).top;

export default {
  id: "14",
  css: `${mapCss("#s14")}${slipCss("#s14")}${panelCss("#s14")}
#s14 .ring { position: absolute; left: ${PLATES[0].x - 5}px; top: ${PLATES[0].y - 5}px; width: ${PLATES[0].w + 10}px; height: ${PLATES[0].h + 10}px; border: 3.4px solid var(--link); border-radius: 9px; box-sizing: border-box; }
#s14 .said { position: absolute; left: ${STRIP.x}px; top: ${F + 26}px; font: 500 19px/32px "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink2); white-space: pre; }
#s14 .sum { position: absolute; left: ${STRIP.x}px; top: ${F + 36}px; font: 600 46px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s14 .ans { position: absolute; left: ${STRIP.x + 262}px; top: ${F + 10}px; font: var(--display-w) 102px/1 var(--display); color: var(--link); white-space: nowrap; }
#s14 .by { position: absolute; left: ${STRIP.x + 432}px; top: ${F + 48}px; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s14 .eq path { stroke: var(--ink); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
#s14 .tks path { stroke: var(--link); stroke-width: 3.6; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
#s14 .zero { position: absolute; left: 46px; top: 72px; width: 220px; text-align: center; font: var(--display-w) 300px/1 var(--display); color: var(--link); }
#s14 .of { position: absolute; left: 300px; top: 128px; font: var(--display-w) 72px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s14 .of2 { position: absolute; left: 302px; top: 222px; font: italic var(--serif-w) 38px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s14 .fp { position: absolute; left: 40px; font: 500 24px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s14 .fp b { font-weight: 700; color: var(--link); }
#s14 .fp i { font-style: normal; color: var(--muted); }`,
  html(ctx) {
    const tick = ([x, y]) => `<path d="M${x + 13} ${y + 15}l6.5 7.5l12 -14" pathLength="100"/>`;
    const y = F + 60;
    return `${ctx.fig(ctx.seg.fig, "THE SAME 54 PLACES")}
<div id="s14-all"><div class="map core">${ctx.plate("core")}</div>${boxesHtml("s14-boxes")}${railHtml("THE CORE")}
<div class="map rooms" id="s14-rooms">${ctx.plate("rooms")}</div>
${routesHtml("s14", [4])}
<div class="map front">${ctx.plate("front")}</div>
${platesHtml("s14", 5)}${roomNames("s14", 4)}</div>
${leafHtml("s14-leaf")}
<div class="ring" id="s14-ring"></div>
<svg class="over tks" id="s14-ticks">${BOXES.map(tick).join("")}</svg>
<div class="said" id="s14-said">THE APP READS ITS CARDS WHEN IT STARTS.<br>NOW THE CALCULATOR HAS ONE.</div>
<div class="sum" id="s14-sum">17*23</div>
<svg class="over eq"><path id="s14-eq" d="M${STRIP.x + 160} ${y}h72M${STRIP.x + 222} ${y - 10}l11 10l-11 10" pathLength="100"/></svg>
<div class="ans" id="s14-ans">391</div><div class="by" id="s14-by">says the calculator</div>
<div class="minis"><div class="mini" id="s14-mini4" style="left:${BOOTH - 26}px;top:${room(4).floor - 72}px">?</div></div>
${panelHtml("s14-pn", OVER_ROOMS, "the core, before the calculator and after", "", `
<div class="zero" id="s14-zero" data-layout-allow-overlap>0</div><div class="of" id="s14-of">of 54 places changed</div><div class="of2" id="s14-of2">and nothing else in the core did either</div>
<div class="fp" id="s14-f0" style="top:404px"><i>before:</i> 489 core files, sha256 <b>4c3b67ec0002eea6</b></div>
<div class="fp" id="s14-f1" style="top:450px"><i>after: </i> 489 core files, sha256 <b>4c3b67ec0002eea6</b></div>`)}
${slipHtml("s14", ["calculator"])}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const slip = $("#s14-slip"), K = (n) => $$("#s14-rooms .K-" + n);
    tl.fromTo(K("fill4"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    // the app starts again: it goes dark, and comes back reading its cards
    const all = $("#s14-all"), s = w("started");
    tl.fromTo(all, { opacity: 1 }, { opacity: 0.16, duration: 0.4, ease: "power1.inOut" }, S + 0.1);
    tl.fromTo(all, { opacity: 0.16 }, { opacity: 1, duration: 0.6, ease: "power1.inOut", immediateRender: false }, s + 0.1);
    k.fade($("#s14-said"), S + 0.35, 0.3);
    tl.fromTo($("#s14-ring"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, s + 0.2);
    for (let i = 1; i < 5; i++) tl.fromTo($("#s14-ring"), { y: (i - 1) * 83 }, { y: i * 83, duration: 0.16, ease: "power2.inOut", immediateRender: false }, s + 0.3 + i * 0.28);
    tl.fromTo($("#s14-ring"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, w("calculator") + 0.4);
    // once more, with calculator on the label
    const tag = $("#s14-tag-calculator"), c = w("calculator");
    tl.fromTo(tag, { scale: 1 }, { scale: 1.12, duration: 0.18, ease: "power2.out" }, c - 0.1);
    tl.fromTo(tag, { scale: 1.12 }, { scale: 1, duration: 0.25, ease: "power2.inOut", immediateRender: false }, c + 0.12);
    const g = w("on") - 0.1;
    H.door($("#s14-leaf"), g, w("ninety-one") + 0.95);
    H.goIn(slip, g + 0.02, 0.5, true);
    H.route($("#s14-way4"), g + 0.55, 0.25);
    H.land($("#s14-mini4"), g + 0.7);
    tl.fromTo($("#s14-said"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, g + 0.45);
    H.wipe($("#s14-sum"), g + 0.95, 0.35);
    k.draw([$("#s14-eq")], g + 1.2, 0.3, 0);
    k.pop($("#s14-ans"), w("Three") - 0.06, { from: 0.6, dur: 0.45 });
    k.counter(w("Three"), "ANSWERS", 5, 0.8);
    k.rise($("#s14-by"), w("hundred"), { y: 8, dur: 0.4 });
    H.comeOut(slip, w("ninety-one") + 0.1, 0.55);
    // and the fifty-four places?
    const f = w("fifty-four");
    tl.fromTo($("#s14-pn"), { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, w("And", 2) + 0.1);
    tl.fromTo([0, 1, 2, 3].map((i) => $("#s14-rn" + i)), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("And", 2) + 0.15);
    k.fade($("#s14-f0"), w("And", 2) + 0.35, 0.35);
    k.draw($$("#s14-ticks path"), f - 0.05, 0.25, 1.75);
    H.wipe($("#s14-f1"), f + 0.35, 0.8);
    k.pop($("#s14-zero"), w("Not") - 0.08, { from: 0.7, dur: 0.5 });
    k.rise($("#s14-of"), w("one") - 0.15, { y: 14, dur: 0.45 });
    k.rise($("#s14-of2"), w("changed") - 0.05, { y: 10, dur: 0.45 });
  }),
  sfx(ctx) {
    const g = ctx.word("on") - 0.1;
    return [
      ...[1, 2, 3, 4].map((i) => ({ name: "tick", at: ctx.word("started") + 0.35 + i * 0.28, vol: 0.14 })),
      { name: "lock", at: g, vol: 0.26 }, { name: "keys", at: g + 0.95, vol: 0.18 }, { name: "bell", at: ctx.word("Three") - 0.04, vol: 0.3 },
      { name: "pencil", at: ctx.word("fifty-four"), vol: 0.2 }, { name: "seal", at: ctx.word("Not"), vol: 0.26 },
    ];
  },
};
