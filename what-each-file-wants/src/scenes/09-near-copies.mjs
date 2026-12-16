// 09 · Near copies. Two real pictures in a row, out of frame 07, whole and side by side: the second
// one slides off the first. On "only what changed" the second gives up every dot that stayed the
// same, and what is left is inked: letters fading, arrows growing, the bar's edge, a number
// counting. Pictures, changed dots and the share come out of the film (lab/shots.py).

import fs from "node:fs";
import { folderCss, folderHtml, withFolder } from "./_folder.mjs";
import { N, com } from "./_numbers.mjs";

const CUT = JSON.parse(fs.readFileSync(new URL("../../lab/shown/cut.json", import.meta.url), "utf8"));
const P = { w: 836, h: 470, y: 346, a: 112, b: 972 };

export default {
  id: "09",
  css: `${folderCss("#s09")}
#s09 .pc { position: absolute; top: ${P.y}px; width: ${P.w}px; height: ${P.h}px; box-sizing: border-box; border: 2px solid var(--ink); background: var(--surface); box-shadow: 0 24px 40px -26px rgba(28,27,24,.55); } #s09 .pc img { position: absolute; left: 0; top: 0; width: ${P.w - 4}px; height: ${P.h - 4}px; display: block; }
#s09 .wait { position: absolute; top: ${P.y}px; left: ${P.b}px; width: ${P.w}px; height: ${P.h}px; box-sizing: border-box; border: 1.8px dashed color-mix(in oklab, var(--ink) 38%, var(--bg)); }
#s09 .l { position: absolute; top: ${P.y + P.h + 20}px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
#s09 .s { position: absolute; right: ${1920 - P.b - P.w + 40}px; top: ${P.y + 336}px; white-space: nowrap; display: flex; align-items: baseline; gap: 18px; } #s09 .s b { font: var(--display-w) 112px/1 var(--display); color: var(--link); } #s09 .s i { font: italic var(--serif-w) 40px/1 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(6, "TWO PICTURES OF THIS FILM, ONE AFTER THE OTHER")}${folderHtml("09", { on: ["film"] })}
<div class="wait" id="s09-w"></div>
<div class="pc" id="s09-a" style="left:${P.a}px"><img src="${ctx.capture("pair-a.jpg")}" alt=""></div>
<div class="pc" id="s09-b" style="left:${P.b}px"><img id="s09-bp" src="${ctx.capture("pair-b.jpg")}" alt=""><img id="s09-bc" src="${ctx.capture("changed.png")}" alt=""></div>
<div class="l" id="s09-l0" style="left:${P.a}px">PICTURE ${com(CUT.pair)}</div>
<div class="l" id="s09-l1" style="left:${P.b}px">PICTURE ${com(CUT.pair + 1)}, A THIRTIETH OF A SECOND LATER</div>
<div class="l" id="s09-l2" style="left:${P.b}px">INKED: THE DOTS THAT CHANGED BY MORE THAN 8 OF 255</div>
<div class="s" id="s09-s"><b>${CUT.more}%</b><i>of its dots</i></div>`;
  },
  motion: withFolder("09", function (tl, S, T, k, seg, el, F) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const show = (e, at, dur = 0.3) => tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    const gone = (e, at, dur = 0.3) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, at);
    F.dots();
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // one picture, and a place for the next
    tl.fromTo($("#s09-a"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.05);
    show($("#s09-w"), S + 0.5, 0.4);
    show($("#s09-l0"), S + 0.7);
    // the next one lies on it, and slides off
    const b = $("#s09-b"), go = w("Each") - 0.1;
    tl.fromTo(b, { opacity: 0, x: -860 }, { opacity: 1, x: -860, duration: 0.05, ease: "none" }, go - 0.3);
    tl.fromTo(b, { x: -860 }, { x: 0, duration: 0.95, ease: "power3.inOut", immediateRender: false }, go);
    show($("#s09-l1"), w("almost") - 0.1);
    // only what changed
    const c = w("writes") + 0.1;
    show($("#s09-bc"), c - 0.1, 0.35);
    gone($("#s09-bp"), c + 0.15, 0.7);
    gone($("#s09-l1"), c + 0.2, 0.2);
    show($("#s09-l2"), c + 0.4);
    k.rise($("#s09-s"), w("only") - 0.1, { y: 14, dur: 0.45 });
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.1, vol: 0.16 },
      { name: "page", at: ctx.word("Each"), vol: 0.2 },
      { name: "pencil", at: ctx.word("writes"), vol: 0.2 },
      { name: "tick", at: ctx.word("changed"), vol: 0.18 },
    ];
  },
};
