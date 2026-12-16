// 16 · Slow, or crashed? The report's desk and the middle. The report takes the kettle, and its
// shutter comes down. Behind it we may look, twice: once at a desk that is still writing, once (the
// camera slides over) at one that has fallen over. Then both shutters are solid again, with the same
// sign on them, because that is all the middle ever sees.

import { base } from "./_mount.mjs";
import { Q } from "../../assets/plates/src/shut-geo.mjs";

const px = Q.cx[0] - Q.pipe; // where the pipe comes up at the left desk
const two = (id, text) => `<span id="${id}">${text}</span><span class="acc" id="${id}a">${text}</span>`;

export default {
  id: "16",
  css: `${base("#s16")}
#s16 .ask { position: absolute; left: 660px; width: 600px; top: 292px; text-align: center; font: var(--display-w) 101px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s16 .ask span { display: inline-block; position: relative; }
#s16 .ask .eq { position: absolute; left: 0; right: 0; top: 0; text-align: center; }
#s16 .pnl { position: absolute; left: 834px; width: 252px; text-align: center; white-space: nowrap; }
#s16 .pnl span { position: absolute; left: 0; right: 0; top: 0; }
#s16 .p1 { top: 608px; height: 46px; font: var(--display-w) 46px/1 var(--display); color: var(--ink); }
#s16 .p2 { top: 664px; height: 40px; font: italic var(--serif-w) 31px/1.2 var(--serif); color: var(--ink2); }
#s16 .p1 .acc, #s16 .p2 .acc { color: var(--link); }
`,
  html(ctx) {
    return `<div class="win"><div class="cam" id="s16-cam"><div class="pw">${ctx.plate("shut")}</div>
<svg class="over" viewBox="0 0 1920 1080"><path d="M-300 ${Q.floor}H110" stroke-width="1.2" stroke="var(--con)" id="s16-gr"/><path d="M1343 ${Q.floor}H1373" stroke-width="1.2" stroke="var(--con)" id="s16-gap"/>
<rect class="af" id="s16-cap" x="-24" y="-7" width="48" height="14" rx="7" stroke-width="2"/>
<path class="a dr" id="s16-see" pathLength="100" stroke-width="3.6" d="M842 592H1078Q1086 592 1086 600V716Q1086 724 1078 724H842Q834 724 834 716V600Q834 592 842 592"/></svg>
<div class="ask"><span id="s16-slow">slow</span> <span id="s16-or"><span id="s16-or0">or</span><span class="eq acc" id="s16-eq">=</span></span> <span id="s16-cr">crashed<span id="s16-qm">?</span></span></div>
<div class="pnl p1" id="s16-p1">${two("s16-k", "the kettle")}</div>
<div class="pnl p2"><span id="s16-out">given out</span>${two("s16-n", "no answer yet")}</div></div></div>
${ctx.fig(13, "WHAT THE MIDDLE CAN SEE")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const K = (n) => $$(`.K-${n} path, .K-${n} rect, .K-${n} circle`);
    k.counter(S, "TAKEN, NOT DONE", 0, 0.1);
    k.fade($(".fig"), S, 0.4);
    // one desk and the middle; the other desk waits outside the picture
    const cam = $("#s16-cam"), or = w("or") - 0.2, pp = $(".K-pp");
    tl.fromTo(cam, { x: 330 }, { x: 316, duration: or - S, ease: "none" }, S);
    tl.fromTo(cam, { x: 316 }, { x: 0, duration: 1.05, ease: "power3.inOut", immediateRender: false }, or);
    k.drawPlate(el, S - 0.1, 1.2, {});
    k.fade([$("#s16-gr"), $("#s16-gap")], S + 0.1, 0.4);
    tl.fromTo($("#s16-gap"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, or + 0.3);
    k.draw(K("q1"), S + 0.02, 0.65, 0.4);
    k.draw(K("q1x"), S + 0.35, 0.5, 0.4);
    k.draw(K("mid"), S + 0.1, 0.65, 0.4);
    k.draw(K("midx"), S + 0.4, 0.5, 0.4);
    k.fade($$(".K-q1 text, .K-mid text"), S + 0.35, 0.3);
    k.draw(K("pp"), S + 0.25, 0.55, 0.2);
    k.fade($(".K-in1"), S + 0.4, 0.35);
    tl.fromTo(pp, { clipPath: "inset(-10% 37% -10% -5%)" }, { clipPath: "inset(-10% -5% -10% -5%)", duration: 0.7, ease: "power2.inOut" }, or + 0.15);
    // it is at work: the pen goes along the line
    const pen = $(".K-in1 .pen"), write = (t, n) => {
      for (let i = 0; i < n; i++) {
        tl.fromTo(pen, { x: -34, y: 0 }, { x: 46, y: i % 2 ? -4 : 3, duration: 0.3, ease: "sine.inOut", immediateRender: false }, t + i * 0.42);
        tl.fromTo(pen, { x: 46, y: i % 2 ? -4 : 3 }, { x: -34, y: 0, duration: 0.12, ease: "none", immediateRender: false }, t + i * 0.42 + 0.3);
      }
    };
    write(S + 0.75, 4);
    // it takes the kettle
    const cap = $("#s16-cap"), c = w("takes") - 0.75, px = 238;
    tl.fromTo(cap, { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, c);
    tl.fromTo(cap, { x: 866, y: 846, rotation: 0, transformOrigin: "50% 50%" }, { x: px + 34, y: 846, rotation: 0, duration: 0.62, ease: "power1.inOut" }, c);
    tl.fromTo(cap, { x: px, y: 826, rotation: 90 }, { x: px, y: 712, rotation: 90, duration: 0.16, ease: "none", immediateRender: false }, c + 0.62);
    tl.fromTo(cap, { opacity: 1 }, { opacity: 0, duration: 0.05, ease: "none", immediateRender: false }, c + 0.76);
    tl.fromTo($(".K-t1 .tk"), { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.6)" }, c + 0.78);
    k.rise($("#s16-k"), w("takes") + 0.06, { y: 12, dur: 0.4 });
    k.rise($("#s16-out"), w("takes") + 0.12, { y: 10, dur: 0.4 });
    k.counter(w("kettle"), "TAKEN, NOT DONE", 1, 0.3);
    // and goes quiet
    const q = w("quiet") - 0.12;
    tl.fromTo($(".K-sh1 .sh"), { y: -408 }, { y: 0, duration: 0.62, ease: "bounce.out" }, q);
    tl.fromTo($("#s16-out"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, w("Is") - 0.02);
    k.rise($("#s16-n"), w("Is") + 0.14, { y: 10, dur: 0.4 });
    // behind it: slow
    const a = w("slow") - 0.22;
    tl.fromTo($(".K-sh1"), { opacity: 1 }, { opacity: 0.16, duration: 0.3, ease: "none" }, a);
    k.rise($("#s16-slow"), a + 0.08, { y: 26, dur: 0.45 });
    write(a + 0.1, 5);
    // or crashed
    const b = w("crashed") - 0.2;
    k.draw(K("q2"), or + 0.1, 0.65, 0.4);
    k.draw(K("q2x"), or + 0.4, 0.5, 0.4);
    k.fade($$(".K-q2 text"), or + 0.4, 0.3);
    k.fade($(".K-sh2"), or + 0.3, 0.3);
    k.rise($("#s16-or0"), w("or") - 0.05, { y: 26, dur: 0.4 });
    tl.fromTo($(".K-sh2"), { opacity: 1 }, { opacity: 0.16, duration: 0.3, ease: "none", immediateRender: false }, b);
    k.fade([$(".K-in2"), $(".K-t2")], b, 0.3);
    k.rise($("#s16-cr"), b + 0.08, { y: 26, dur: 0.45 });
    // from the middle there is no looking behind a shutter
    const m = w("middle") - 0.2;
    tl.fromTo([$(".K-sh1"), $(".K-sh2")], { opacity: 0.16 }, { opacity: 1, duration: 0.4, ease: "none", immediateRender: false }, m);
    k.draw([$("#s16-see")], m, 0.6, 0);
    tl.fromTo([$("#s16-ka"), $("#s16-na")], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, m + 0.1);
    // the same
    const e = w("same") - 0.06, sg = w("look") - 0.22;
    $$(".sg").forEach((g) => {
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, sg);
      tl.fromTo(g, { y: -70, rotation: 0, transformOrigin: "50% 0%" }, { y: 0, rotation: 2.6, duration: 0.24, ease: "power2.in" }, sg);
      tl.fromTo(g, { rotation: 2.6 }, { rotation: 0, duration: 1.0, ease: "elastic.out(1,0.36)", immediateRender: false }, sg + 0.24);
    });
    tl.fromTo([$("#s16-or0"), $("#s16-qm")], { opacity: 1 }, { opacity: 0, duration: 0.14, ease: "none", immediateRender: false }, e - 0.06);
    tl.fromTo($(".ask"), { x: 0 }, { x: 16, duration: 0.4, ease: "power2.out" }, e);
    tl.fromTo($("#s16-eq"), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, e);
    k.pulseMeter(e, 1.4);
  },
  sfx(ctx) {
    const w = ctx.word;
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.16 }, { name: "page", at: w("takes") + 0.05, vol: 0.26 }, { name: "lock", at: w("quiet") + 0.1, vol: 0.34 },
      { name: "tick", at: w("slow"), vol: 0.22 }, { name: "whoosh", at: w("or"), vol: 0.18 }, { name: "tick", at: w("crashed"), vol: 0.22 }, { name: "seal", at: w("look") + 0.02, vol: 0.32 }, { name: "tick", at: w("same"), vol: 0.2 },
    ];
  },
};
