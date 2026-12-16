// 23 · Always open, not always right. Dawn. The page's boxes come back as a ghost, the question is
// asked again and answered, and the film's two drawings land on their words: always a rule, always a
// default. They move up and make room for the last two sentences. Then where to read more, the
// writer's credit, and stillness.

import { BOOK, DRAWER, iconCss } from "./_icons.mjs";
import { PL, box } from "./_mount.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

export default {
  id: "23",
  css: `${iconCss("#s23")}
#s23 .ghost { position: absolute; inset: 0; color: var(--ink); }
#s23 .pw { position: absolute; ${box(PL)}; }
#s23 .q, #s23 .b, #s23 .z { position: absolute; left: 0; right: 0; text-align: center; white-space: nowrap; }
#s23 .q { top: 150px; font: italic var(--serif-w) 62px/1 var(--serif); color: var(--ink2); }
#s23 .b { top: 252px; font: var(--display-w) 138px/1 var(--display); letter-spacing: -0.005em; color: var(--ink); }
#s23 .b span { display: inline-block; }
#s23 .two { position: absolute; left: 0; right: 0; top: 448px; height: 200px; display: flex; justify-content: center; align-items: center; gap: 120px; transform-origin: 50% 50%; }
#s23 .two div { display: flex; align-items: center; gap: 34px; font: var(--display-w) 84px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s23 .two .ic { width: 214px; height: 180px; }
#s23 .z { font: var(--display-w) 138px/1 var(--display); letter-spacing: -0.005em; }
#s23 .z.o { top: 322px; color: var(--ink); }
#s23 .z.r { top: 474px; color: var(--link); }
#s23 .z span { display: inline-block; }
${closeCss("#s23")}`,
  html(ctx) {
    return `<div class="ghost" id="s23-ghost"><div class="pw">${ctx.plate("tray")}</div></div>
<div class="q" id="s23-q">Why does a broken web page still open?</div>
<div class="b" data-layout-allow-overlap><span id="s23-b1">To a browser,</span> <span id="s23-b2">it isn't broken.</span></div>
<div class="two" id="s23-two"><div id="s23-r"><svg class="ic" id="s23-i0" viewBox="0 0 250 210">${BOOK}</svg><span>always a rule</span></div><div id="s23-d"><svg class="ic" id="s23-i1" viewBox="0 0 250 210">${DRAWER}</svg><span>always a default</span></div></div>
<div class="z o" data-layout-allow-overlap><span id="s23-z1">It will always open.</span></div>
<div class="z r" data-layout-allow-overlap><span id="s23-z2">That doesn't mean it's right.</span></div>
${closeHtml("s23")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($("#s23-ghost"), { opacity: 0, scale: 1.1, transformOrigin: "50% 46%" }, { opacity: 0.09, scale: 1.04, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s23-ghost"), { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    // the question, and its answer
    k.rise($("#s23-q"), S + 0.15, { y: 20, dur: 0.7 });
    k.rise($("#s23-b1"), w("browser") - 0.2, { y: 24, dur: 0.6 });
    k.rise($("#s23-b2"), w("isn't") - 0.12, { y: 24, dur: 0.6 });
    const r = w("rule") - 0.25, d = w("default") - 0.25;
    k.draw($$("#s23-i0 path"), r - 0.15, 0.6, 0.4);
    k.rise($("#s23-r"), r, { y: 14, dur: 0.5 });
    k.draw($$("#s23-i1 path"), d - 0.15, 0.6, 0.4);
    k.rise($("#s23-d"), d, { y: 14, dur: 0.5 });
    // they make room for the last two sentences
    const m = w("It", 1) - 0.3; // the second "it": the first is in "it isn't broken"
    tl.fromTo([$("#s23-q"), $("#s23-b1"), $("#s23-b2")], { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, m);
    tl.fromTo($("#s23-ghost"), { opacity: 0.09 }, { opacity: 0.045, duration: 0.9, ease: "none", immediateRender: false }, m);
    tl.fromTo($("#s23-two"), { y: 0, scale: 1 }, { y: -338, scale: 0.62, duration: 0.8, ease: "power3.inOut" }, m + 0.05);
    k.rise($("#s23-z1"), w("always", 2) - 0.1, { y: 26, dur: 0.6 });
    k.pulseMeter(w("open", 1) - 0.1, 1.6);
    k.rise($("#s23-z2"), w("doesn't") - 0.15, { y: 26, dur: 0.6 });
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s23-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s23-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s23-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("rule"), vol: 0.16 },
      { name: "tick", at: ctx.word("default"), vol: 0.16 },
      { name: "whoosh", at: ctx.word("It", 1) - 0.25, vol: 0.1 },
      { name: "seal", at: ctx.word("right") - 0.05, vol: 0.26 },
    ];
  },
};
