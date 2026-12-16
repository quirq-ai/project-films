// 04 · The copies pile up. The camera goes in on the server in the middle, until its three tubes fill
// the frame. Sales fall straight through two of them; in the report's they stay. Then the bill drops
// in on its nail, with its two questions and no answers: held by, paid by.

import { base, own } from "./_mount.mjs";
import { billBox, billCss, billHtml } from "./_bill.mjs";
import { T as M } from "../../assets/plates/src/tubes-geo.mjs";

// The pile is 43 slabs for 32,286 sales; 23 of them are the 17,298 held after 20,000 sales.
const thru = (i, n) => Array.from({ length: n }, (_, j) => `<rect class="sf th th${i}" x="${M.cx[i] - 73}" y="${M.t0}" width="146" height="7" rx="1.6" stroke-width="1.5"/>`).join("");

export default {
  id: "04",
  css: `${base("#s04")}${billCss("#s04")}
#s04 .shop { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
#s04 .plate-shop .K-kettle { color: var(--link); }
#s04 .plate-tubes .K-s32 { display: none; }
#s04 .plate-shop .K-mid *, #s04 .plate-shop .K-midx * { vector-effect: non-scaling-stroke; stroke-dasharray: none; }
#s04 .name { left: ${M.x + M.w / 2 - 210}px; width: 420px; top: ${M.top + 43}px; }
#s04 .wait { left: 1056px; top: 617px; width: 320px; }
#s04 .full { left: 1056px; top: 387px; width: 320px; color: var(--link); }
`,
  html(ctx) {
    return `<div class="win"><div class="shop" id="s04-shop">${ctx.plate("shop")}</div></div>
<div class="cam" id="s04-cam"><div class="pw">${own(ctx.plate("tubes"), "04")}</div>
<svg class="over" viewBox="0 0 1920 1080"><defs><clipPath id="s04-bore"><path d="M${M.cx[0] - 85} ${M.t0}H${M.cx[1] + 85}V${M.t1}H${M.cx[0] - 85}Z"/></clipPath></defs><g clip-path="url(#s04-bore)">${thru(0, 7)}${thru(1, 7)}</g>
<path class="a dr" id="s04-l1" pathLength="100" d="M${M.cx[2] + 90} ${M.t1 - 4 - 12 * 8}H1042"/><path class="a dr" id="s04-l2" pathLength="100" d="M${M.cx[2] - 85} ${M.t0 + 4}H1042" stroke-dasharray="3 3"/></svg>
<div class="note wait" id="s04-wait">its copies, waiting<br>to be read</div>
<div class="note full" id="s04-full">full</div></div>
<div class="name" id="s04-name">THE MIDDLE</div>
${billBox(billHtml("s04", { ask: [true, true] }))}
${ctx.fig(3, "INSIDE THE MIDDLE")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.counter(S, "HELD FOR THE REPORT", 1, 0.1);
    k.fade($(".fig"), S + 0.7, 0.4);
    // in on the middle: the shop and the desks run past the edges, and the machine they stood around
    // grows into the same machine up close, name and all
    const go = S + 0.22, dur = 0.85, ease = "power2.inOut", at = { svgOrigin: "908 571", x: 0 };
    const all = $$(".plate-shop g").filter((g) => !g.parentNode.closest("g")), isMid = (g) => g.matches(".K-mid, .K-midx");
    const far = all.filter((g) => !isMid(g)), near = all.filter(isMid);
    tl.fromTo(far, { ...at, scale: 1 }, { x: -318, scale: 1.9, duration: dur, ease }, go);
    tl.fromTo(far, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, go + 0.12);
    tl.fromTo(near, { ...at, scaleX: 1, scaleY: 1 }, { x: -318, scaleX: 1.923, scaleY: 1.297, duration: dur, ease }, go);
    tl.fromTo($("#s04-name"), { x: 318, y: 58.5, scale: 0.833 }, { x: 0, y: 0, scale: 1, duration: dur, ease }, go);
    tl.fromTo($("#s04-cam"), { opacity: 0 }, { opacity: 1, duration: 0.24, ease: "none" }, go + 0.72);
    tl.fromTo($("#s04-shop"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2, ease: "none" }, go + 0.84);
    // sales fall through two tubes
    [0, 1].forEach((i) => $$(`.th${i}`).forEach((c, j) => {
      tl.fromTo(c, { y: -12, opacity: 1 }, { y: 362, opacity: 1, duration: 0.62, ease: "power1.in" }, S + 1.3 + j * 1.0 + i * 0.42);
    }));
    // and stay in the third
    const rows = $$(".K-pile .sl"), n = 23, a = w("keep"), b = w("middle") + 0.3;
    tl.fromTo(rows.slice(n), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    rows.slice(0, n).forEach((c, i) => {
      const t = a + ((b - a) * i) / n;
      tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, t);
      tl.fromTo(c, { y: -Math.min(340, 350 - i * 8) }, { y: 0, duration: 0.26, ease: "power2.in" }, t);
    });
    k.counter(a, "HELD FOR THE REPORT", 17298, b - a + 0.4);
    k.draw([$("#s04-l1")], w("pile") + 0.2, 0.35, 0);
    k.rise($("#s04-wait"), w("pile") + 0.4, { y: 10, dur: 0.45 });
    // the bill
    const bill = $("#s04-bill"), t0 = w("middle") + 0.5;
    tl.fromTo(bill, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02, ease: "none" }, t0);
    tl.fromTo(bill, { y: -800, rotation: -7 }, { y: 0, rotation: 5, duration: 0.5, ease: "power2.in" }, t0);
    tl.fromTo(bill, { rotation: 5 }, { rotation: 0, duration: 1.5, ease: "elastic.out(1,0.34)", immediateRender: false }, t0 + 0.5);
    k.pop($("#s04-q1"), w("holds") - 0.06, { from: 0.4 });
    k.pop($("#s04-q2"), w("pays") - 0.06, { from: 0.4 });
    // when it is full
    k.draw([$("#s04-l2")], w("when") - 0.05, 0.5, 0);
    k.rise($("#s04-full"), w("when") + 0.02, { y: 8, dur: 0.35 });
  },
  sfx(ctx) {
    const w = ctx.word, s = ctx.seg.start;
    return [
      { name: "whoosh", at: s + 0.4, vol: 0.2 }, { name: "tick", at: w("coming"), vol: 0.16 }, { name: "tick", at: w("copies"), vol: 0.18 }, { name: "tick", at: w("pile"), vol: 0.2 },
      { name: "page", at: w("middle") + 0.9, vol: 0.34 }, { name: "tick", at: w("holds"), vol: 0.24 }, { name: "tick", at: w("pays"), vol: 0.24 },
    ];
  },
};
