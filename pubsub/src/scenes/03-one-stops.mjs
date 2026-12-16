// 03 · Two keep up, one stops. In close on the three desks. Each does its job with the kettle on its
// own word: the receipt is posted, the box is packed, the report writes, and then its lamp goes out
// with the pen in the air. The kettle's card comes up its pipe and nobody reads it.

import { base } from "./_mount.mjs";
import { D } from "../../assets/plates/src/desks-geo.mjs";
import { kettleArt } from "../../assets/plates/src/kettle-art.mjs";

const card = (i) => { const x = D.cx[i] - D.pipe, y = D.top - 34; return `<g id="s03-c${i}"><path class="sf" d="M${x - 56} ${y - 108}H${x + 56}V${y - 8}H${x - 56}Z"/>${kettleArt(x - 4, y - 22, 0.54, { w: 2.2, dw: 1 })}</g>`; };

export default {
  id: "03",
  css: `${base("#s03")}
#s03 .plate-svg .K-light { color: var(--link); }
#s03 .un { position: absolute; left: ${D.cx[2] - D.pipe - 58}px; width: 140px; top: 526px; text-align: center; font: italic var(--serif-w) 31px/1 var(--serif); color: var(--link); }
`,
  html(ctx) {
    return `<div class="cam" id="s03-cam"><div class="pw">${ctx.plate("desks")}</div>
<svg class="over" viewBox="0 0 1920 1080">${[0, 1, 2].map(card).join("")}</svg>
<div class="un" id="s03-un">unread</div></div>
${ctx.fig(2, "THREE LISTENERS, ONE KETTLE")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const K = (n) => $$(`.K-${n} path, .K-${n} rect, .K-${n} circle`);
    k.counter(S, "HELD FOR THE REPORT", 0, 0.1);
    k.fade($(".fig"), S, 0.5);
    k.drawPlate(el, S, 1.2, { acc: false });
    k.camera($("#s03-cam"), S, T, { from: { scale: 1.03, x: 0, y: 10 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1.018, x: 0, y: -4 }, settle: 1.1 });
    // the three desks stand in the first second
    [0, 1, 2].forEach((i) => {
      k.draw(K(`b${i + 1}`), S + 0.02 + i * 0.16, 0.6, 0.6);
      k.draw(K(`b${i + 1}x`), S + 0.4 + i * 0.16, 0.5, 0.5);
      tl.fromTo($$(`.K-b${i + 1} text`), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, S + 0.35 + i * 0.16);
      // the kettle's card comes up the pipe, for each of them
    });
    const up = (i, t) => tl.fromTo($(`#s03-c${i}`), { y: 70, scale: 0.4, opacity: 0, transformOrigin: "50% 100%" }, { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.5)" }, t);
    const off = (i, t, dx) => tl.fromTo($(`#s03-c${i}`), { x: 0, scale: 1, opacity: 1 }, { x: dx, scale: 0.6, opacity: 0, duration: 0.45, ease: "power2.in", immediateRender: false }, t);
    // the receipt is written and posted
    up(0, S + 0.7);
    tl.fromTo($(".K-env"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.95);
    off(0, w("emails") + 0.05, 150);
    tl.fromTo($(".K-slip .sl1"), { opacity: 0, y: -90 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.inOut" }, w("emails") + 0.2);
    tl.fromTo($(".K-slip .sl1"), { y: 0 }, { y: 62, duration: 0.5, ease: "power2.inOut", immediateRender: false }, w("receipt") + 0.34);
    tl.fromTo($(".K-post"), { opacity: 0, scale: 1.9, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.24, ease: "power3.in" }, w("receipt") + 0.5);
    // the box is packed
    tl.fromTo([$(".K-open"), $(".K-box")], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, w("One", 1) - 0.5);
    up(1, w("One", 1) - 0.05);
    off(1, w("gets") + 0.25, 160);
    tl.fromTo($(".K-kbox .kb"), { opacity: 0, y: -110 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, w("gets") + 0.4);
    tl.fromTo($(".K-kbox .kb"), { y: 0 }, { y: 120, duration: 0.4, ease: "power2.in", immediateRender: false }, w("packed") - 0.18);
    tl.fromTo($(".K-kbox"), { opacity: 1 }, { opacity: 0, duration: 0.06, ease: "none" }, w("packed") + 0.24);
    tl.fromTo($(".K-open"), { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, w("packed") + 0.2);
    tl.fromTo($(".K-shut"), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.22, ease: "power2.in" }, w("packed") + 0.16);
    // the report writes, and stops
    tl.fromTo([$(".K-page"), $(".K-lamp")], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, w("The") - 0.5);
    tl.fromTo($(".K-light"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, w("third") - 0.1);
    const rows = $$(".K-rows .rw"), t0 = w("writes") - 0.2, t1 = w("it");
    rows.slice(0, 4).forEach((r, i) => k.draw([r], t0 + i * ((t1 - t0) / 4.2), (t1 - t0) / 4.4, 0, "none"));
    tl.fromTo(rows.slice(4), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    tl.fromTo($(".K-pen"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, t0 - 0.2);
    for (let i = 0; i < 4; i++) {
      const a = t0 + i * ((t1 - t0) / 4.2), d = (t1 - t0) / 4.4, y = -158 + i * 33;
      tl.fromTo($(".K-pen .pn"), { x: -66, y }, { x: i === 3 ? 34 : 66, y, duration: d * 0.96, ease: "none", immediateRender: i === 0 }, a);
    }
    k.pulseMeter(t1 - 0.1, 2);
    tl.fromTo($(".K-light"), { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "none", immediateRender: false }, t1 + 0.02);
    tl.fromTo([$(".K-page"), $(".K-rows"), $(".K-pen"), $(".K-lamp")], { opacity: 1 }, { opacity: 0.42, duration: 0.35, ease: "none", immediateRender: false }, t1 + 0.04);
    up(2, t1 + 0.12);
    k.counter(t1 + 0.2, "HELD FOR THE REPORT", 1, 0.5);
    k.rise($("#s03-un"), t1 + 0.4, { y: 10, dur: 0.4 });
  },
  sfx(ctx) {
    const w = ctx.word;
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.18 }, { name: "seal", at: w("receipt") + 0.66, vol: 0.24 }, { name: "lock", at: w("packed") + 0.26, vol: 0.28 },
      { name: "pencil", at: w("writes"), vol: 0.22 }, { name: "tick", at: w("it"), vol: 0.34 },
    ];
  },
};
