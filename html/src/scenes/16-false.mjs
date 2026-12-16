// 16 · Hidden is set to false. Mistake 5, the last line. What the line says, then what its attribute
// looks like: a switch turned off. So on the page you'd expect the line to be there: the same file
// with only hidden="false" taken out, in Chrome.

import { sold, soldCss } from "./_sold.mjs";

export default {
  id: "16",
  css: soldCss("#s16"),
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "LOCAL RUN · CHROME 159, 2026")}
${sold(ctx, "s16", [1, 2, 3, 4])}
<div class="pn a" id="s16-p1" data-layout-allow-overlap>WHAT YOU'D EXPECT</div>
<div class="hole" id="s16-ho"></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // the file sheet is there from the frame before, and stands still
    k.draw([$("#s16-m-ld")], S + 0.3, 0.4, 0);
    k.rise([$("#s16-s"), $("#s16-s-d")], S + 0.15, { y: 18, dur: 0.5 });
    k.rise([$("#s16-p0"), $("#s16-pg")], S + 0.35, { y: 24, dur: 0.6, stagger: 0.08 });
    // what it says
    k.rise($("#s16-say"), w("says") - 0.15, { y: 22, dur: 0.5 });
    // what it looks like: a switch, turned off
    const h = w("Hidden") - 0.35, kn = $("#s16-kn");
    k.rise($("#s16-sk"), h, { y: 10, dur: 0.4 });
    k.draw($$("#s16-sw rect,#s16-sw path"), h, 0.6, 0.3);
    tl.fromTo(kn, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, h + 0.25);
    k.rise([$("#s16-of"), $("#s16-tr")], h + 0.35, { y: 8, dur: 0.35, stagger: 0.08 });
    const f = w("false") - 0.2;
    tl.fromTo(kn, { x: +kn.dataset.x }, { x: 0, duration: 0.4, ease: "power3.inOut" }, f);
    tl.fromTo([$("#s16-u"), $("#s16-of2")], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, f + 0.2);
    // so the line should be there
    const e = w("expect") - 0.1;
    tl.fromTo($("#s16-p0"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, e);
    k.rise($("#s16-p1"), e + 0.1, { y: 8, dur: 0.35 });
    tl.fromTo($("#s16-sh"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, e + 0.15);
    tl.fromTo($("#s16-ho"), { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }, w("see") - 0.1);
  },
  sfx(ctx) {
    return [
      { name: "lock", at: ctx.word("false") + 0.05, vol: 0.2 },
      { name: "tick", at: ctx.word("see"), vol: 0.18 },
    ];
  },
};
