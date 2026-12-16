// 03 · You only see fifty. The picture of 02, where every row is there. On "only" the rows
// outside the tab go back to dashed places; on "which fifty" the tab starts down the page, and
// the question is how far it has come. 47 rows of 20 px fit the 951 px the real page leaves for
// code in a window of 1600 by 1000 (FACTS.md, frame 03). The box on the right is the change as
// an area: 930 by 422 is 392,460 pixels, and 18,447,465 lines are 392,499 screens of 47, so
// the one pixel in the ring is the screen's true share of it.

import { COL, columnCss, edges, rowsPath, tabFill, tabPaths } from "./_column.mjs";

const X = 860, MOVE = 178.5; // 21 rows down
const BOX = { x: X, y: 454, w: 930, h: 422 }, ONE = { x: 1236, y: 690 }; // the change, and the one pixel
const IN = { t: COL.top, b: COL.top + COL.fit * COL.pitch + 2 }; // what the tab shows

export default {
  id: "03",
  css: `${columnCss("#s03")}
#s03 .ghost .ln { stroke: var(--con); stroke-width: 1.8; stroke-dasharray: none; }
#s03 .ov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#s03 .ov path { stroke-dasharray: 100 110; }
#s03 .win path { stroke: var(--link); }
#s03 .big { position: absolute; left: ${X - 8}px; top: 206px; font: var(--display-w) 270px/1 var(--display); color: var(--ink); letter-spacing: -0.02em; }
#s03 .ttl { position: absolute; left: 1130px; top: 296px; font: var(--display-w) 62px/1.04 var(--display); color: var(--ink); white-space: nowrap; }
#s03 .sub { position: absolute; left: 1132px; top: 372px; font: italic var(--serif-w) 34px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s03 .q { position: absolute; left: ${X}px; top: 560px; font: var(--display-w) 92px/1 var(--display); color: var(--link); white-space: nowrap; }
#s03 .q2 { position: absolute; left: ${X + 2}px; top: 688px; font: italic var(--serif-w) 40px/1.28 var(--serif); color: var(--ink); white-space: nowrap; }
#s03 .all { position: absolute; left: ${BOX.x}px; top: ${BOX.y}px; width: ${BOX.w}px; height: ${BOX.h}px; background: color-mix(in oklab, var(--ink) 7%, transparent); transform-origin: 0 0; }
#s03 .one { position: absolute; left: ${ONE.x}px; top: ${ONE.y}px; width: 1px; height: 1px; background: var(--link); }
#s03 .bx { position: absolute; font: italic var(--serif-w) 34px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s03 .rule { position: absolute; left: ${X}px; top: 516px; width: 930px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
`,
  html(ctx) {
    const p = `pathLength="100"`, dx = COL.x + COL.w + 46, y0 = COL.top - 2;
    const full = "position:absolute;left:0;top:0;width:1920px;height:1080px";
    return `${ctx.fig(2, "A WINDOW OF 1600 BY 1000 · 951 PIXELS OF CODE · 20 TO A LINE")}
<div class="fadeout ghost" style="${full}"><svg class="col" viewBox="0 0 1920 1080">${edges()}${rowsPath("ln")}</svg></div>
<div class="fadeout" style="${full}"><div id="s03-rest" style="${full}"><svg class="col" viewBox="0 0 1920 1080">${rowsPath("ln")}</svg></div></div>
<div id="s03-face" style="${full}"><svg class="col" viewBox="0 0 1920 1080">${tabFill()}</svg></div>
<div id="s03-solid" style="position:absolute;left:0;top:${IN.t - 6}px;width:1920px;height:${IN.b - IN.t + 6}px;overflow:hidden"><div id="s03-lines" style="position:absolute;left:0;top:${-(IN.t - 6)}px;width:1920px;height:1080px"><svg class="col" viewBox="0 0 1920 1080">${rowsPath("ln")}</svg></div></div>
<div id="s03-tab" style="${full}"><svg class="col" viewBox="0 0 1920 1080"><g class="win">${tabPaths()}</g></svg></div>
<svg class="ov" viewBox="0 0 1920 1080">
  <path ${p} id="s03-d1" d="M${dx - 26} ${y0}H${dx + 18}"/>
  <path ${p} id="s03-d2" d="M${dx} ${y0 + 4}V${y0 + MOVE - 4}M${dx - 9} ${y0 + MOVE - 20}L${dx} ${y0 + MOVE - 4}L${dx + 9} ${y0 + MOVE - 20}"/>
  <path ${p} id="s03-d3" d="M${dx - 26} ${y0 + MOVE}H${dx + 18}"/>
  <path ${p} id="s03-d4" d="M${dx + 10} ${y0 + MOVE / 2}C${dx + 70} ${y0 + MOVE / 2 + 20} ${dx + 34} 606 ${X - 22} 606"/>
</svg>
<div class="big" id="s03-big" data-layout-allow-overlap>47</div><div class="ttl" id="s03-t">lines fit this screen</div><div class="sub" id="s03-s">one in four hundred thousand</div>
<div style="${full}" id="s03-bx"><div class="all" id="s03-all"></div><div class="one" id="s03-one"></div>
<div class="bx" id="s03-b1" style="left:${BOX.x + 26}px;top:${BOX.y + 20}px">if this box is all 18,447,465 lines,</div>
<div class="bx" id="s03-b2" style="left:${ONE.x + 46}px;top:${ONE.y - 22}px;color:var(--link)">this one pixel is your screen</div>
<svg class="ov" viewBox="0 0 1920 1080"><path ${p} id="s03-ring" d="M${ONE.x + 0.5 + 17} ${ONE.y + 0.5}A17 17 0 1 1 ${ONE.x + 0.5} ${ONE.y + 0.5 - 17}A17 17 0 0 1 ${ONE.x + 0.5 + 17} ${ONE.y + 0.5}h18"/></svg></div>
<div class="rule" id="s03-r"></div>
<div class="q" id="s03-q">How far down?</div>
<div class="q2" id="s03-q2">The page must know where every line<br>would be, without putting it there.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const move = 178.5; // 21 rows
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.05);
    // what the last frame left: the tab and every row
    tl.fromTo($("#s03-tab"), { opacity: 0.6 }, { opacity: 1, duration: 0.3, ease: "none" }, S);
    tl.fromTo($("#s03-big"), { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, w("screen") - 0.1);
    k.rise($("#s03-t"), w("room") - 0.1, { y: 16, dur: 0.5 });
    // the whole change as a box, and the screen's share of it
    tl.fromTo($("#s03-all"), { opacity: 0, scaleY: 0.02 }, { opacity: 1, scaleY: 1, duration: 0.9, ease: "power3.inOut" }, S + 0.12);
    k.rise($("#s03-b1"), w("though") - 0.1, { y: 10, dur: 0.45 });
    const n = w("about") - 0.1;
    k.fade($("#s03-one"), n, 0.2);
    k.draw([$("#s03-ring")], n + 0.05, 0.7, 0);
    k.rise($("#s03-b2"), n + 0.35, { y: 8, dur: 0.45 });
    const o = w("only") - 0.2;
    tl.fromTo($("#s03-rest"), { opacity: 1 }, { opacity: 0, duration: 0.6, ease: "power1.inOut" }, o);
    k.counter(o + 0.1, "PIECES ON PAGE", 47, 0.9);
    k.rise($("#s03-s"), w("those") - 0.1, { y: 12, dur: 0.45 });
    // down the page
    const g = w("which") - 0.15, d = w("far") - g + 0.25;
    tl.fromTo($("#s03-tab"), { y: 0 }, { y: move, duration: d, ease: "power2.inOut" }, g);
    tl.fromTo($("#s03-face"), { y: 0 }, { y: move, duration: d, ease: "power2.inOut" }, g);
    tl.fromTo($("#s03-solid"), { y: 0 }, { y: move, duration: d, ease: "power2.inOut" }, g);
    tl.fromTo($("#s03-lines"), { y: 0 }, { y: -move, duration: d, ease: "power2.inOut" }, g);
    const f = w("far") - 0.2;
    tl.fromTo($("#s03-bx"), { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "none" }, f - 0.65);
    k.strike($("#s03-r"), f - 0.45, 0.8, 0);
    k.rise($("#s03-q"), f - 0.15, { y: 20, dur: 0.55 });
    k.draw([$("#s03-d1")], f, 0.3, 0);
    k.draw([$("#s03-d2")], f + 0.15, 0.6, 0);
    k.draw([$("#s03-d3")], f + 0.5, 0.3, 0);
    k.draw([$("#s03-d4")], f + 0.6, 0.6, 0);
    k.rise($("#s03-q2"), w("page") - 0.1, { y: 14, dur: 0.55 });
  },
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("only") - 0.1, vol: 0.12 },
      { name: "tick", at: ctx.word("far"), vol: 0.16 },
    ];
  },
};
