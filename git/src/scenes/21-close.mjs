// 21 · Add, then point. Dawn. The cabinet returns as a ghost with every drawer the lab used, the
// name draws, the two ideas land on their words as the two halves of one line, and the film's
// answer follows in three words. Then where to read more, the writer's credit, and stillness.

import { keyedCss } from "./_mount.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

export default {
  id: "21",
  css: `${keyedCss("#s21")}
#s21 .ghost { position: absolute; inset: 0; }
#s21 .pw { position: absolute; left: 160px; top: 60px; width: 1600px; height: 1000px; }
#s21 .wm { position: absolute; left: 0; right: 0; top: 128px; height: 300px; }
#s21 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s21 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 270px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s21 .two { position: absolute; left: 0; right: 0; top: 452px; display: flex; justify-content: center; align-items: center; gap: 34px; font: italic var(--serif-w) 42px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s21 .two .p { font: var(--display-w) 54px/1 var(--display); color: var(--link); }
#s21 .ans { position: absolute; left: 0; right: 0; top: 536px; text-align: center; font: var(--display-w) 104px/1 var(--display); color: var(--ink); }
#s21 .ans span { display: inline-block; }
${closeCss("#s21")}`,
  html(ctx) {
    return `<div class="ghost" id="s21-ghost"><div class="pw">${ctx.plate("cabinet")}</div></div>
<div class="wm" id="s21-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">Git</text></svg></div>
<div class="two"><span id="s21-a">a few files that never change</span><span class="p" id="s21-p">+</span><span id="s21-b">one small pointer, moved</span></div>
<div class="ans" id="s21-ans"><span id="s21-a1">Add,</span> <span id="s21-a2">then point.</span></div>
${closeHtml("s21")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($("#s21-ghost"), { opacity: 0, scale: 1.1, transformOrigin: "50% 46%" }, { opacity: 0.1, scale: 1.04, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s21-ghost"), { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    const text = $("#s21-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, S + 0.05);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, S + 0.9);
    tl.fromTo($("#s21-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, S + 0.05);
    k.rise($("#s21-a"), w("files") - 0.2, { y: 14, dur: 0.6 });
    k.pulseMeter(w("never") - 0.1, 1.8);
    k.rise($("#s21-p"), w("and") - 0.05, { y: 14, dur: 0.5 });
    k.rise($("#s21-b"), w("pointer") - 0.2, { y: 14, dur: 0.6 });
    k.rise($("#s21-a1"), w("Add") - 0.12, { y: 24, dur: 0.6 });
    k.rise($("#s21-a2"), w("then") - 0.08, { y: 24, dur: 0.6 });
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s21-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s21-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s21-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 }, { name: "seal", at: ctx.word("point") - 0.05, vol: 0.26 }];
  },
};
