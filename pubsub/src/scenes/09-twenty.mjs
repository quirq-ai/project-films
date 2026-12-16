// 09 · Twenty times slower, for one listener. The shop's speed on a dial, from the article's one run:
// the needle stands at 98 thousand sales a second and falls to four and a half. The shop's striped
// sleeve takes the bill. Then a watch runs its ten seconds and the line to the report is cut too.

import { base } from "./_mount.mjs";
import { billBox, billCss, billHtml } from "./_bill.mjs";

export default {
  id: "09",
  css: `${base("#s09")}${billCss("#s09")}
#s09 .now { left: 236px; width: 400px; top: 612px; font-size: 84px; text-align: center; color: var(--link); }
#s09 .dep { left: 800px; top: 648px; width: 240px; font-size: 25px; }
#s09 .fast { left: 1156px; top: 454px; width: 220px; font-size: 25px; }
`,
  html(ctx) {
    return `<div class="cam" id="s09-cam"><div class="pw">${ctx.plate("gauge")}</div>
<div class="big now" id="s09-now">98,000</div>
<div class="note dep" id="s09-dep">how much slower<br>depends on the test</div>
<div class="note fast" id="s09-fast">shown 5 times<br>faster</div></div>
${billBox(billHtml("s09", { held: [["NATS", "in memory"]], paid: ["the report", "the shop"], old: [0], amounts: ["20 times slower", "then the report, too"], hands: { l: "shop" } }))}
${ctx.fig(7, "MEASURED FOR THE ARTICLE, DEC 2026, ONE RUN")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const K = (n) => $$(`.K-${n} path, .K-${n} rect, .K-${n} circle`);
    k.counter(S, "HELD FOR THE REPORT", 50600, 0.1);
    k.fade($(".fig"), S, 0.4);
    k.drawPlate(el, S - 0.35, 1.5, { acc: false, mainSpread: 0.3, detSpread: 0.5, lbl: 0.75, lblSpan: 0.4 });
    // close on the dial, then back to make room for the watch
    const cam = $("#s09-cam"), out = w("After") - 0.75;
    tl.fromTo(cam, { scale: 1.06, x: 180, y: -14, transformOrigin: "436px 556px" }, { scale: 1.045, x: 172, y: -10, duration: out - S, ease: "none" }, S);
    tl.fromTo(cam, { scale: 1.045, x: 172, y: -10 }, { scale: 1, x: 0, y: 0, duration: 1.1, ease: "power3.inOut", immediateRender: false }, out);
    // full speed, then one stuck listener
    const a = (v) => 150 + 2.4 * v, nd = $(".K-needle .nd"), at = { svgOrigin: "436 556" };
    const go = w("shop") + 0.18, fall = 1.4;
    tl.fromTo($(".K-needle"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, S + 0.1);
    tl.fromTo(nd, { rotation: a(0), ...at }, { rotation: a(98), duration: 1.1, ease: "power2.out" }, S + 0.2);
    tl.fromTo(nd, { rotation: a(98) }, { rotation: a(97), duration: 0.5, ease: "sine.inOut", immediateRender: false }, S + 1.3);
    tl.fromTo(nd, { rotation: a(97) }, { rotation: a(98), duration: go - S - 1.8, ease: "sine.inOut", immediateRender: false }, S + 1.8);
    tl.fromTo(nd, { rotation: a(98) }, { rotation: a(4.5), duration: fall, ease: "power2.out", immediateRender: false }, go);
    k.fade($("#s09-now"), S + 0.5, 0.4);
    k.countUp($("#s09-now"), S + 0.2, 1.1, 0, 98000, (v) => (Math.round(v / 100) * 100).toLocaleString("en-US"));
    k.countUp($("#s09-now"), go, fall, 98000, 4500, (v) => (Math.round(v / 100) * 100).toLocaleString("en-US"));
    k.draw(K("trace"), go, fall, 0, "power2.out");
    // the shop pays: its striped sleeve takes the slip
    const bill = $("#s09-bill"), p = w("shop") - 0.02;
    k.rise($("#s09-p1"), p, { y: 12, dur: 0.4 });
    tl.fromTo($$(".hd-l"), { x: -230, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, p + 0.02);
    tl.fromTo(bill, { rotation: 0 }, { rotation: 3.4, duration: 0.24, ease: "power2.out" }, p + 0.38);
    tl.fromTo(bill, { rotation: 3.4 }, { rotation: 1.2, duration: 1.1, ease: "elastic.out(1,0.45)", immediateRender: false }, p + 0.62);
    k.rise($("#s09-a0"), w("twenty") + 0.1, { y: 10, dur: 0.4 });
    k.rise($("#s09-dep"), out + 0.8, { y: 8, dur: 0.45 });
    // ten seconds in two, and it says so
    const c = w("cut") + 0.06, t0 = c - 2;
    k.rise($("#s09-fast"), out + 0.95, { y: 8, dur: 0.4 });
    k.draw([...K("watch"), ...K("line"), ...K("booth")], out + 0.3, 0.6, 0.5);
    k.draw(K("watchx"), out + 0.6, 0.5, 0.4);
    tl.fromTo($$(".K-watch text, .K-booth text"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, out + 0.75);
    tl.fromTo($(".K-hand"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, out + 0.8);
    for (let i = 0; i < 10; i++) {
      const d = 0.2;
      tl.fromTo($(".K-hand .hh"), { rotation: i * 36, svgOrigin: "988 486" }, { rotation: (i + 1) * 36, duration: d * 0.55, ease: "power2.out", immediateRender: i === 0 }, t0 + i * d);
    }
    // and the listener is cut off anyway
    tl.fromTo([$(".K-cutl"), $(".K-cutr")], { opacity: 0 }, { opacity: 1, duration: 0.02, ease: "none" }, c);
    tl.fromTo($(".K-line"), { opacity: 1 }, { opacity: 0, duration: 0.02, ease: "none" }, c);
    tl.fromTo($(".K-cutl"), { x: 0, rotation: 0, transformOrigin: "0% 50%" }, { x: -8, rotation: 3, duration: 0.5, ease: "back.out(2.4)" }, c);
    tl.fromTo($(".K-cutr"), { x: 0, rotation: 0, transformOrigin: "100% 50%" }, { x: 5, rotation: -6, duration: 0.5, ease: "back.out(2.4)" }, c);
    tl.fromTo([$(".K-booth"), $(".K-cutr")], { opacity: 1 }, { opacity: 0.45, duration: 0.5, ease: "none", immediateRender: false }, c + 0.3);
    k.counter(c + 0.1, "HELD FOR THE REPORT", 0, 0.6);
    k.pulseMeter(c, 1.4);
    const e = w("off") + 0.1;
    tl.fromTo($("#s09-a0"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, e);
    k.rise($("#s09-a1"), e + 0.15, { y: 10, dur: 0.4 });
  },
  sfx(ctx) {
    const w = ctx.word, ticks = Array.from({ length: 5 }, (_, i) => ({ name: "tick", at: w("cut") - 1.9 + i * 0.4, vol: 0.16 }));
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.16 }, { name: "page", at: w("shop") + 0.3, vol: 0.32 }, { name: "whoosh", at: w("shop") + 0.3, vol: 0.16 }, ...ticks, { name: "lock", at: w("cut") + 0.06, vol: 0.34 }];
  },
};
