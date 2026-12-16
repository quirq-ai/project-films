// 21 · A small pile, then drop the rest. One of the houses from 20, close, and beside it a rack with
// 32 places for one slow neighbour. The rack fills; what comes after it falls in the grass, the kettle
// too. A live score can lose one: the next one is right again. A sale cannot. The report's hand takes
// the bill, as it did in 07.

import { base } from "./_mount.mjs";
import { billBox, billCss, billHtml } from "./_bill.mjs";
import { R } from "../../assets/plates/src/rack-geo.mjs";

const right = R.x + R.cols * R.cw;

export default {
  id: "21",
  css: `${base("#s21")}${billCss("#s21")}
#s21 .win { clip-path: inset(43px 360px 43px 47px); -webkit-mask-image: linear-gradient(to bottom, transparent 188px, #000 208px); mask-image: linear-gradient(to bottom, transparent 188px, #000 208px); }
#s21 .plate-svg .lf2 { fill: color-mix(in oklab, var(--link) 30%, var(--bg)); }
#s21 .head { position: absolute; left: ${R.x - 12}px; top: 226px; font: 600 19px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink); white-space: nowrap; }
#s21 .pl { position: absolute; right: ${1920 - right - 14}px; top: 208px; font: var(--display-w) 52px/1 var(--display); color: var(--link); white-space: nowrap; }
#s21 .dflt { left: 702px; top: 586px; width: 560px; font-size: 25px; }
#s21 .ttl { position: absolute; left: 1072px; width: 190px; top: 686px; text-align: center; font: 600 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; text-indent: 3px; color: var(--ink); white-space: nowrap; }
#s21 .sc { position: absolute; top: 714px; width: 60px; height: 84px; text-align: center; font: var(--display-w) 84px/1 var(--display); color: var(--ink); }
#s21 .sc span { position: absolute; left: 0; right: 0; top: 0; }
#s21 .clip { overflow: hidden; }
`,
  html(ctx) {
    return `<div class="win"><div class="cam" id="s21-cam"><div class="pw">${ctx.plate("rack")}</div>
<div class="head" id="s21-head">FOR ONE SLOW NEIGHBOUR</div><div class="pl" id="s21-pl">32 places</div>
<div class="note dflt" id="s21-dflt">32 is this library&rsquo;s default;<br>Prysm, an Ethereum client, sets 1,000</div>
<div id="s21-board"><svg class="over" viewBox="0 0 1920 1080"><path class="bf" d="M1100 806H1112V856H1100ZM1222 806H1234V856H1222Z"/><rect class="sf" x="1072" y="668" width="190" height="140" rx="5"/><path class="d2" stroke-width="1.4" d="M1082 708H1252"/></svg>
<div class="ttl">LIVE SCORE</div><div class="sc clip" style="left:1086px"><span id="s21-g0">2</span><span class="acc" id="s21-g1">3</span></div><div class="sc" style="left:1137px;top:706px">:</div><div class="sc" style="left:1188px">1</div></div>
<svg class="over" viewBox="0 0 1920 1080"><path class="dr" id="s21-x1" pathLength="100" stroke-width="6" d="M800 712L966 856"/><path class="dr" id="s21-x2" pathLength="100" stroke-width="6" d="M962 704L806 866"/></svg></div></div>
${billBox(billHtml("s21", { held: [["each neighbour", "32 at most"]], paid: ["the slow one"], amounts: ["misses the rest, unless<br>another one sends it"], hands: { r: "plain" }, ask: [true, true] }))}
${ctx.fig(17, "FROM THE SOURCE, GO-LIBP2P-PUBSUB 0.19")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.counter(S, "HELD FOR A SLOW NEIGHBOUR", 0, 0.1);
    k.fade($(".fig"), S, 0.4);
    const bill = $("#s21-bill");
    tl.fromTo(bill, { rotation: -2.2 }, { rotation: 0, duration: 1.5, ease: "elastic.out(1,0.36)" }, S);
    // one house; then the camera goes over to its rack
    const cam = $("#s21-cam"), o = w("each") - 0.45;
    tl.fromTo(cam, { x: 372, scale: 1.05, transformOrigin: "345px 856px" }, { x: 360, scale: 1.04, duration: o - S, ease: "none" }, S);
    tl.fromTo(cam, { x: 360, scale: 1.04 }, { x: 0, scale: 1, duration: 1.05, ease: "power3.inOut", immediateRender: false }, o);
    k.drawPlate(el, S - 0.12, 1.5, { mainSpread: 0.5, detSpread: 0.55 });
    k.fade($(".K-sky"), S + 0.1, 0.6);
    k.fade($(".K-win"), S + 0.45, 0.4);
    k.rise($("#s21-head"), w("slow") + 0.55, { y: 10, dur: 0.4 });
    // the rack fills
    const a = w("keeps") - 0.05, b = w("pile") + 0.22, cd = $$(".cd");
    cd.forEach((c, i) => {
      const t = a + (b - a) * (i / cd.length);
      tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, t);
      tl.fromTo(c, { x: -70, y: -12 }, { x: 0, y: 0, duration: 0.22, ease: "power2.out" }, t);
    });
    k.counter(a, "HELD FOR A SLOW NEIGHBOUR", 32, b - a + 0.15);
    k.rise($("#s21-pl"), b - 0.15, { y: 12, dur: 0.4 });
    tl.fromTo($("#s21-b1"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none" }, b - 0.2);
    k.rise($("#s21-h0"), b - 0.08, { y: 12, dur: 0.4 });
    // the rest falls, from the top edge of the rack: any higher and it would cross the label
    const f = w("drops") - 0.28, at = [0, 0.17, 0.38, 0.56, w("rest") - 0.3 - f], fa = $$(".fa");
    fa.forEach((c, i) => {
      const t = f + at[i], top = [-538, -542, -498, -540, -440][i], d = 0.46;
      tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, t);
      tl.fromTo(c, { y: top, rotation: [-50, 40, 70, -44, 34][i], transformOrigin: "50% 50%" }, { y: 0, rotation: 0, duration: d, ease: "power2.in" }, t);
      tl.fromTo(c, { y: 0 }, { y: [-12, -10, -8, -12, -22][i], duration: 0.12, ease: "power2.out", immediateRender: false }, t + d);
      tl.fromTo(c, { y: [-12, -10, -8, -12, -22][i] }, { y: 0, duration: 0.16, ease: "power2.in", immediateRender: false }, t + d + 0.12);
    });
    const p = w("rest") + 0.2;
    tl.fromTo($("#s21-b2"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none" }, p - 0.1);
    k.rise([$("#s21-p0"), $("#s21-a0")], p, { y: 12, dur: 0.35, stagger: 0.12 });
    tl.fromTo($$(".hd-r"), { x: 380 }, { x: 0, duration: 0.5, ease: "power3.out" }, p);
    tl.fromTo(bill, { rotation: 0 }, { rotation: -3.2, duration: 0.24, ease: "power2.out", immediateRender: false }, p + 0.36);
    tl.fromTo(bill, { rotation: -3.2 }, { rotation: -1, duration: 1.1, ease: "elastic.out(1,0.4)", immediateRender: false }, p + 0.6);
    k.rise($("#s21-dflt"), p + 0.08, { y: 8, dur: 0.4 });
    // fine for a live score
    const q = w("Fine") - 0.1, s = w("score") - 0.05;
    tl.fromTo($("#s21-board"), { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.45, ease: "back.out(1.5)" }, q);
    tl.fromTo($("#s21-g0"), { y: 0, opacity: 1 }, { y: 84, opacity: 0, duration: 0.22, ease: "power2.in" }, s - 0.1);
    tl.fromTo($("#s21-g1"), { y: -84, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "back.out(1.7)" }, s + 0.08);
    // not for a sale
    const n = w("not") - 0.02;
    k.draw([$("#s21-x1")], n, 0.22, 0);
    k.draw([$("#s21-x2")], n + 0.2, 0.22, 0);
    tl.fromTo($(".kf1"), { scale: 1, transformOrigin: "50% 60%" }, { scale: 1.08, duration: 0.14, ease: "power2.out", immediateRender: false }, w("sale") - 0.02);
    tl.fromTo($(".kf1"), { scale: 1.08 }, { scale: 1, duration: 0.5, ease: "elastic.out(1,0.5)", immediateRender: false }, w("sale") + 0.12);
    k.pulseMeter(w("sale"), 1.2);
  },
  sfx(ctx) {
    const w = ctx.word, f = w("drops") - 0.28;
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 }, { name: "keys", at: w("keeps"), vol: 0.2 }, { name: "page", at: f + 0.46, vol: 0.2 }, { name: "page", at: f + 0.84, vol: 0.18 }, { name: "seal", at: w("rest") + 0.16, vol: 0.28 },
      { name: "page", at: w("rest") + 0.5, vol: 0.26 }, { name: "tick", at: w("score"), vol: 0.26 }, { name: "pencil", at: w("not"), vol: 0.24 },
    ];
  },
};
