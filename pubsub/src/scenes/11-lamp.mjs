// 11 · The sale it would not save. The one pile from the side, filling to the brim. Then the camera
// slides back to let the next sale in from the left: a lamp. Save and announce are two halves of one
// step, so when the second cannot go in, neither can the first. The real lines from the run on this
// Mac stand under it. Every hand takes the bill.

import { base } from "./_mount.mjs";
import { billBox, billCss, billHtml } from "./_bill.mjs";
import { termCard, termCss } from "./_term.mjs";
import { B } from "../../assets/plates/src/brim-geo.mjs";

export default {
  id: "11",
  css: `${base("#s11")}${billCss("#s11")}${termCss("#s11", { font: 19, lh: 32, pad: 16, padX: 26 })}
#s11 .name { left: ${B.x + B.w / 2 - 130}px; width: 260px; top: ${B.y0 + 35}px; font-size: 24px; letter-spacing: 6px; text-indent: 6px; }
#s11 .term { left: 120px; top: 462px; width: 704px; height: 238px; }
#s11 .big { left: 1262px; top: 336px; font-size: 108px; color: var(--link); }
#s11 .in56 { left: 1266px; top: 464px; width: 400px; }
#s11 .man { left: 122px; top: 748px; width: 720px; font-size: 26px; }
#s11 .man span { color: var(--ink); }
`,
  html(ctx) {
    return `<div class="cam" id="s11-cam"><div class="pw">${ctx.plate("brim")}</div>
<div class="name">POSTGRES</div>
<svg class="over" viewBox="0 0 1920 1080"><path class="a dr" id="s11-lim" pathLength="100" stroke-width="3.4" d="M${B.x + 36} ${B.t0 + 5}H1248"/></svg>
<div class="big" id="s11-num">8 GB</div>
<div class="note in56" id="s11-in56">filled in 56 seconds</div>
<div class="term" id="s11-term">${termCard(ctx, "s11t", {
  label: "THE NEXT SALE",
  lines: [["c", "insert into sales values (1053501, 'lamp');", "shop=# "], ["o", "ERROR:  too many notifications in the NOTIFY queue"], ["g", ""], ["c", "select count(*) from sales where sale = 1053501;", "shop=# "], ["o", "0"]],
  under: { 1: "too many notifications" },
})}</div>
<div class="note man" id="s11-man">Filled on purpose, with 7.9 KB announcements. The manual calls<br>8 GB <span>&ldquo;sufficiently sized for almost every use case&rdquo;</span>.</div></div>
${billBox(billHtml("s11", { held: [["Postgres", "one pile, on disk"]], paid: ["the report", "the shop", "everyone"], old: [0, 1], amounts: ["no sale can be saved"], hands: { b1: "bare", b2: "bare", r: "plain", l: "shop" } }))}
${ctx.fig(9, "LOCAL RUN, POSTGRES 16.2")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const K = (n) => $$(`.K-${n} path, .K-${n} rect, .K-${n} circle`);
    k.counter(S, "HELD FOR THE REPORT", 260001, 0.1);
    k.fade($(".fig"), S, 0.4);
    // close on the pile while it fills, then back to let the next sale in
    const cam = $("#s11-cam"), out = w("next") - 0.3;
    tl.fromTo(cam, { x: -420, scale: 1.04, transformOrigin: "1022px 560px" }, { x: -408, scale: 1, duration: out - S, ease: "power1.out" }, S);
    tl.fromTo(cam, { x: -408 }, { x: 0, duration: 1.15, ease: "power3.inOut", immediateRender: false }, out);
    // the pile, from a quarter to the brim
    const rows = $$(".K-pile .sl"), n0 = 13, a = S + 0.15, b = w("pile") + 0.25;
    rows.slice(n0).forEach((r, j) => {
      const t = a + (b - a) * (j / (rows.length - n0));
      tl.fromTo(r, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, t);
      tl.fromTo(r, { y: -Math.max(20, 300 - j * 8) }, { y: 0, duration: 0.24, ease: "power2.in" }, t);
    });
    k.counter(a, "HELD FOR THE REPORT", 1048501, b - a + 0.2);
    k.draw([$("#s11-lim")], S + 0.35, 0.5, 0);
    k.rise($("#s11-num"), S + 0.45, { y: 18, dur: 0.45 });
    k.rise($("#s11-in56"), S + 1.0, { y: 10, dur: 0.4 });
    const gone = [$("#s11-num"), $("#s11-in56"), $("#s11-lim")];
    tl.fromTo(gone, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.25, ease: "none", immediateRender: false }, out + 0.2);
    // the next sale is a lamp
    k.draw(K("lamp"), w("lamp") - 0.5, 0.6, 0.4);
    k.draw(K("lampx"), w("lamp") - 0.15, 0.5, 0.4);
    // its window waits, empty, for the two steps to be ready
    tl.fromTo($("#s11-term"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, w("sale") + 0.05);
    // how the pile was filled, and what the manual says of its size: up long enough to be read
    k.rise($("#s11-man"), w("lamp") + 0.35, { y: 10, dur: 0.45 });
    // save it, announce it: one step
    tl.fromTo($(".K-two .h1"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, w("saving") - 0.1);
    tl.fromTo($(".K-two .h2"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, w("announcing") - 0.1);
    k.pop($(".K-link"), w("one") - 0.02, { from: 0.3 });
    tl.fromTo($(".K-two .h1"), { x: 0 }, { x: 5, duration: 0.18, ease: "power2.out" }, w("one"));
    tl.fromTo($(".K-two .h2"), { x: 0 }, { x: -5, duration: 0.18, ease: "power2.out" }, w("one"));
    k.draw(K("go"), w("step") + 0.15, 0.4, 0.1);
    // refused
    const r = w("refused") - 0.02, typed = 1.15;
    k.typeOn($("#s11t-c0"), r - typed - 0.25, typed);
    tl.fromTo($(".K-go"), { x: 0 }, { x: 9, duration: 0.16, ease: "power2.in" }, r - 0.16);
    tl.fromTo($(".K-go"), { x: 9 }, { x: -8, duration: 0.5, ease: "back.out(2)", immediateRender: false }, r);
    tl.fromTo($(".K-stop"), { opacity: 0, scaleY: 0.2, transformOrigin: "50% 50%" }, { opacity: 1, scaleY: 1, duration: 0.14, ease: "power2.out" }, r - 0.05);
    k.fade($("#s11t-l1"), r, 0.12);
    k.strike($("#s11t-u1"), r + 0.12, 0.4);
    tl.fromTo([$(".K-two"), $(".K-lamp"), $(".K-lampx")], { opacity: 1 }, { opacity: 0.5, duration: 0.5, ease: "none" }, r + 0.5);
    k.pulseMeter(r, 1.6);
    // the row is not there
    k.fade($("#s11t-l3"), r + 0.5, 0.1);
    k.typeOn($("#s11t-c3"), r + 0.5, 0.65);
    k.fade($("#s11t-l4"), r + 1.25, 0.1);
    // everyone pays
    const bill = $("#s11-bill"), p = r + 0.12;
    k.rise([$("#s11-p2"), $("#s11-a0")], p, { y: 12, dur: 0.4, stagger: 0.14 });
    tl.fromTo($$(".hd-r"), { x: 380 }, { x: 0, duration: 0.5, ease: "power3.out" }, p);
    tl.fromTo($$(".hd-l"), { x: -230, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, p + 0.14);
    tl.fromTo($$(".hd-b1"), { y: 200, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, p + 0.26);
    tl.fromTo($$(".hd-b2"), { y: 200, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, p + 0.38);
    tl.fromTo(bill, { rotation: 0 }, { rotation: -1.8, duration: 0.2, ease: "power2.out" }, p + 0.3);
    tl.fromTo(bill, { rotation: -1.8 }, { rotation: 0, duration: 0.9, ease: "elastic.out(1,0.4)", immediateRender: false }, p + 0.5);  },
  sfx(ctx) {
    const w = ctx.word, r = w("refused");
    return [
      { name: "tick", at: w("filled"), vol: 0.2 }, { name: "whoosh", at: w("next") - 0.3, vol: 0.16 }, { name: "pencil", at: w("lamp") - 0.4, vol: 0.2 },
      { name: "lock", at: w("one"), vol: 0.24 }, { name: "keys", at: r - 1.4, vol: 0.26 }, { name: "seal", at: r, vol: 0.34 }, { name: "page", at: r + 0.4, vol: 0.32 },
    ];
  },
};
