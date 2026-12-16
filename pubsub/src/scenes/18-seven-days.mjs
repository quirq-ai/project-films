// 18 · Seven days, and rent. A left-luggage cabinet. It opens on the last locker, where the cabinet
// stops; then the camera pulls back to all seven, and the kettle goes from day to day behind the
// windows until it is out. You may ask for more days (dashed). Then once more, with the price: the
// first day is free, and every day after that costs a coin. The bill comes over from 17 as it was,
// in the same hands, and the rent is added under the sale that was counted twice.

import { base } from "./_mount.mjs";
import { billBox, billCss, billHtml } from "./_bill.mjs";

export default {
  id: "18",
  css: `${base("#s18")}${billCss("#s18")}
#s18 .d7 { left: 130px; top: 208px; font-size: 72px; color: var(--link); }
#s18 .d31 { position: absolute; right: ${1920 - 1378}px; top: 232px; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s18 .rent { left: 1200px; top: 756px; font-size: 72px; color: var(--link); }
#s18 .plate-svg .lf { fill: var(--link); }
`,
  html(ctx) {
    return `<div class="win"><div class="cam" id="s18-cam"><div class="pw">${ctx.plate("lockers")}</div></div></div>
<div class="big d7" id="s18-d7">seven days</div>
<div class="d31" id="s18-d31">or up to 31</div>
<div class="big rent" id="s18-rent">rent</div>
${billBox(billHtml("s18", { held: [["Google", "until someone says done"], ["&nbsp;", "for seven days"]], paid: ["you"], amounts: ["a sale counted twice", ["and rent: $0.27<br>per GiB a month", 35]], hands: { b1: "bare", b2: "bare" } }))}
${ctx.fig(15, "GOOGLE PUB/SUB, DOCS AND PRICES, DEC 2026")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.counter(S, "DAYS UNREAD", 0, 0.1);
    k.fade($(".fig"), S, 0.4);
    // close on the last locker, where it ends; then back to the first
    const cam = $("#s18-cam"), o = w("Google") - 0.35;
    tl.fromTo(cam, { scale: 1.46, x: -180, y: 30, transformOrigin: "1190px 520px" }, { scale: 1.42, x: -180, y: 30, duration: o - S, ease: "power1.out" }, S);
    tl.fromTo(cam, { scale: 1.42, x: -180, y: 30 }, { scale: 1, x: 0, y: 0, duration: 1.15, ease: "power3.inOut", immediateRender: false }, o);
    k.drawPlate(el, S - 0.15, 1.3, { mainSpread: 0.45, detSpread: 0.5, lbl: 0.7, lblSpan: 0.35 });
    k.fade($(".K-chute"), S + 0.5, 0.35);
    tl.fromTo($(".K-chute"), { scaleX: 1, transformOrigin: "0% 50%" }, { scaleX: 1.18, duration: 0.16, ease: "power2.out" }, w("end") - 0.04);
    tl.fromTo($(".K-chute"), { scaleX: 1.18 }, { scaleX: 1, duration: 0.6, ease: "elastic.out(1,0.45)", immediateRender: false }, w("end") + 0.12);
    // day after day
    const kx = $(".K-kettle .kx"), a = w("keeps") + 0.1, n = 6, step = (w("days") - 0.1 - a) / n;
    k.fade($(".K-kettle"), o + 0.2, 0.3);
    k.counter(o + 0.4, "DAYS UNREAD", 1, 0.2);
    for (let i = 1; i <= n; i++) {
      tl.fromTo(kx, { x: 148 * (i - 1) }, { x: 148 * i, duration: 0.24, ease: "power2.inOut", immediateRender: i === 1 }, a + i * step - 0.2);
      k.counter(a + i * step - 0.05, "DAYS UNREAD", i + 1, 0.1);
    }
    k.rise($("#s18-d7"), w("seven") - 0.1, { y: 16, dur: 0.45 });
    tl.fromTo($("#s18-h0 em"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none" }, w("seven") - 0.1);
    k.rise($("#s18-h1 em"), w("seven") + 0.1, { y: 10, dur: 0.35 });
    // and out
    const x = w("days") + 0.22, ko = $(".K-out .ko");
    tl.fromTo(kx, { x: 888 }, { x: 1046, duration: 0.24, ease: "power2.in", immediateRender: false }, x - 0.1);
    tl.fromTo(ko, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, x + 0.08);
    tl.fromTo(ko, { x: -118, y: -62, rotation: 0, transformOrigin: "50% 60%" }, { x: 0, y: 0, rotation: 26, duration: 0.24, ease: "power1.in" }, x + 0.08);
    tl.fromTo(ko, { x: 0, y: 0, rotation: 26 }, { x: 44, y: 152, rotation: 96, duration: 0.3, ease: "power2.in", immediateRender: false }, x + 0.32);
    tl.fromTo(ko, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, x + 0.64);
    // unless you ask
    const m = w("longer") - 0.42;
    tl.fromTo($(".K-chute"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, m - 0.2);
    tl.fromTo($(".K-more"), { clipPath: "inset(-2% 100% -2% -2%)" }, { clipPath: "inset(-2% -2% -2% -2%)", duration: 0.6, ease: "power2.out" }, m);
    k.rise($("#s18-d31"), w("longer") - 0.1, { y: 12, dur: 0.4 });
    // once more, with the price
    const f = w("first"), c = w("charges") - 0.1, st = 0.2;
    tl.fromTo($(".K-kettle"), { opacity: 1 }, { opacity: 0, duration: 0.05, ease: "none", immediateRender: false }, x + 0.4);
    tl.fromTo(kx, { x: 0 }, { x: 0.01, duration: 0.05, ease: "none", immediateRender: false }, x + 0.5);
    tl.fromTo($(".K-kettle"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, w("After") - 0.1);
    k.counter(w("After"), "DAYS OF RENT", 0, 0.2);
    k.pop($(".K-free"), f - 0.06, { from: 0.6, dur: 0.4 });
    $$(".K-coins .cn").forEach((q, i) => {
      const t = c + i * st;
      tl.fromTo(kx, { x: 148 * i }, { x: 148 * (i + 1), duration: 0.18, ease: "power2.inOut", immediateRender: false }, t - 0.06);
      tl.fromTo(q, { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, t + 0.06);
      tl.fromTo(q, { y: -64 }, { y: 0, duration: 0.34, ease: "bounce.out" }, t + 0.06);
      k.counter(t + 0.08, "DAYS OF RENT", i + 1, 0.1);
    });
    // the same slip, still in the same hands: one more line on it
    const bill = $("#s18-bill");
    k.rise($("#s18-a1"), c, { y: 12, dur: 0.35 });
    tl.fromTo(bill, { rotation: 0 }, { rotation: 1.8, duration: 0.16, ease: "power2.out" }, c);
    tl.fromTo(bill, { rotation: 1.8 }, { rotation: 0, duration: 1.1, ease: "elastic.out(1,0.4)", immediateRender: false }, c + 0.16);
    k.rise($("#s18-rent"), c + 0.18, { y: 18, dur: 0.45 });
  },
  sfx(ctx) {
    const w = ctx.word, s = ctx.seg.start, a = w("keeps") + 0.1, st = (w("days") - 0.1 - a) / 6, c = w("charges") - 0.1;
    return [
      { name: "pencil", at: s + 0.1, vol: 0.16 }, { name: "whoosh", at: w("Google") - 0.3, vol: 0.18 }, ...[1, 2, 3, 4, 5, 6].map((i) => ({ name: "tick", at: a + i * st - 0.06, vol: 0.14 })),
      { name: "page", at: w("days") + 0.5, vol: 0.22 }, ...[0, 1, 2, 3, 4, 5].map((i) => ({ name: "tick", at: c + i * 0.2 + 0.1, vol: 0.16 })), { name: "page", at: c + 0.05, vol: 0.28 },
    ];
  },
};
