// 22 · Dawn. All six bills, side by side on their nails: who held the pile, and who paid. The two
// questions of frame 04 light up across them on their words. Then the row moves up and the answer
// stands under it, between the kettle and a pile. Where to read more, the credit, and stillness.

import { base, pathOf } from "./_mount.mjs";
import { grip, paper } from "./_bill.mjs";
import { closeCss, closeHtml } from "./_close.mjs";
import { rect } from "../../assets/plates/src/ink.mjs";
import { kettleArt } from "../../assets/plates/src/kettle-art.mjs";

const W = 262, H = 312, GAP = 22, X0 = 119, Y0 = 205;
const BILLS = [
  ["Redis", "32 MB, in memory", "the report", "32,286 sales, gone", "plain"],
  ["NATS", "64 MB, in memory", "the shop", "20 times slower", "shop"],
  ["Postgres", "8 GB, on disk", "everyone", "no sale can be saved", "bare", "bare"],
  ["a log", "on disk, on purpose", "you", "the space it takes", "bare"],
  ["Google", "for seven days", "you", "rent, and repeats", "bare"],
  ["gossip", "32 at most", "the slow one", "misses the rest", "plain"],
];
const hands = (cuffs, part) => (cuffs.length > 1 ? cuffs.map((c, j) => grip(c, [84, 178][j], H + 22, 0.7, part, j)).join("") : grip(cuffs[0], W / 2, H + 28, 0.8, part));
const slip = ([name, held, who, cost, ...cuffs], i) => `<div class="slip" id="s22-b${i}" style="left:${X0 + i * (W + GAP)}px"><svg viewBox="0 0 ${W} ${H}">${hands(cuffs, "back")}<path class="sheet" d="${paper(W, H, 16)}"/><circle class="nail" cx="${W / 2}" cy="16" r="5.5"/><path class="rule" d="M22 88H${W - 22}M22 93H${W - 22}"/><path class="rule da" d="M22 178H${W - 22}"/></svg>
<div class="t">${name}</div><div class="k" style="top:110px">HELD</div><div class="h"><span data-layout-allow-overlap>${held}</span><u class="hu"></u></div>
<div class="k" style="top:194px">PAID BY</div><div class="p"><span class="p0" data-layout-allow-overlap>${who}</span><span class="p1 acc" data-layout-allow-overlap>${who}</span></div><div class="c">${cost}</div><svg viewBox="0 0 ${W} ${H}">${hands(cuffs, "front")}</svg></div>`;
// the pile, small: ten cards, the kettle's at the bottom
const PX = 1582, PY = 648;
const pile = Array.from({ length: 10 }, (_, i) => `<path class="sl ${i ? "sf" : "kt"}" d="${pathOf(rect(PX - 62 + [0, 3, -2, 4, 1, -3, 2, 0, -4, 3][i], PY - (i + 1) * 10, 124, 7))}"/>`).join("");

export default {
  id: "22",
  css: `${base("#s22").replace(/#s22 \.name \{[^}]*\}/, "")}
#s22 .slip .pf { fill: var(--bg); }
#s22 .slip .pn { fill: color-mix(in oklab, var(--ink) 7%, var(--bg)); stroke-width: 1.6; }
#s22 .slip .pl { stroke: var(--ink2); stroke-width: 1.5; }
#s22 .slip .pt { fill: color-mix(in oklab, var(--ink) 80%, var(--bg)); stroke: none; }
#s22 .drop { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; -webkit-mask-image: linear-gradient(transparent 187px, #000 203px); mask-image: linear-gradient(transparent 187px, #000 203px); }
#s22 .slip { position: absolute; top: ${Y0}px; width: ${W}px; height: ${H}px; transform-origin: 50% 16px; }
#s22 .slip svg { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.3; stroke-linejoin: round; stroke-linecap: round; }
#s22 .slip .sheet { fill: var(--surface); filter: drop-shadow(0 18px 22px rgba(28,27,24,.18)); }
#s22 .slip .nail { fill: var(--ink); stroke: none; }
#s22 .slip .rule { stroke: var(--ink2); stroke-width: 1.3; }
#s22 .slip .da { stroke-dasharray: 7 6; }
#s22 .slip .t { position: absolute; left: 0; right: 0; top: 33px; text-align: center; font: var(--display-w) 46px/1 var(--display); color: var(--ink); }
#s22 .slip .k { position: absolute; left: 23px; font: 500 14px/1 "JetBrains Mono", monospace; letter-spacing: 3.6px; color: var(--muted); }
#s22 .slip .h { position: absolute; left: 22px; top: 130px; font: italic var(--serif-w) 26px/1.2 var(--serif); color: var(--ink); white-space: nowrap; }
#s22 .slip .h u { position: absolute; left: 0; right: 0; bottom: -4px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s22 .slip .p { position: absolute; left: 22px; top: 214px; height: 44px; font: var(--display-w) 44px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s22 .slip .p1 { position: absolute; left: 0; top: 0; }
#s22 .slip .c { position: absolute; left: 22px; top: 262px; font: italic var(--serif-w) 22px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s22 .ans { position: absolute; left: 0; right: 0; top: 557px; text-align: center; font: var(--display-w) 92px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s22 .ans span { display: inline-block; }
${closeCss("#s22")}`,
  html(ctx) {
    return `<div class="drop"><div class="cam" id="s22-row">${BILLS.map(slip).join("")}</div>
<svg class="over" viewBox="0 0 1920 1080"><g id="s22-k">${kettleArt(338, 650, 0.62, { w: 2.5, dw: 1.1 })}</g><g id="s22-pile">${pile}</g></svg>
<div class="ans"><span id="s22-a1">Choose who,</span> <span id="s22-a2">before the pile does.</span></div>
${closeHtml("s22")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.counter(S, "BILLS", 0, 0.1);
    // one by one onto their nails
    const row = $("#s22-row"), slips = $$(".slip"), a = S + 0.12, step = (w("slow") + 0.1 - a) / 6;
    tl.fromTo(row, { y: 96 }, { y: 88, duration: w("Choose") - 0.3 - S, ease: "none" }, S);
    slips.forEach((b, i) => {
      const t = a + i * step, tilt = i % 2 ? -5 : 5;
      tl.fromTo(b, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02, ease: "none" }, t);
      tl.fromTo(b, { y: -680, rotation: tilt * 1.2 }, { y: 0, rotation: tilt * 0.8, duration: 0.36, ease: "power2.in" }, t);
      tl.fromTo(b, { rotation: tilt * 0.8 }, { rotation: 0, duration: 1.2, ease: "elastic.out(1,0.36)", immediateRender: false }, t + 0.36);
      k.counter(t + 0.3, "BILLS", i + 1, 0.1);
    });
    // who holds it
    const h = w("hold") - 0.12, p = w("pay") - 0.3;
    $$(".hu").forEach((u, i) => {
      tl.fromTo(u, { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.out" }, h + i * 0.08);
      tl.fromTo(u, { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none" }, p - 0.1 + i * 0.05);
    });
    // who pays
    $$(".p").forEach((q, i) => {
      const t = p + i * 0.09;
      tl.fromTo(q.querySelector(".p1"), { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "none" }, t);
      tl.fromTo(q.querySelector(".p0"), { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none" }, t + 0.16);
      tl.fromTo(q, { scale: 1, transformOrigin: "0% 60%" }, { scale: 1.09, duration: 0.14, ease: "power2.out" }, t);
      tl.fromTo(q, { scale: 1.09 }, { scale: 1, duration: 0.45, ease: "elastic.out(1,0.5)", immediateRender: false }, t + 0.14);
    });
    slips.forEach((b, i) => tl.fromTo(b.querySelectorAll(".hd"), { y: 190, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, ease: "power3.out" }, p - 0.04 + i * 0.09));
    k.pulseMeter(p, 1.4);
    // the answer: they let go, and the row makes room
    const c = w("Choose") - 0.3;
    slips.forEach((b, i) => tl.fromTo(b.querySelectorAll(".hd"), { y: 0, opacity: 1 }, { y: 150, opacity: 0, duration: 0.3, ease: "power2.in", immediateRender: false }, c - 0.04 + i * 0.015));
    tl.fromTo(row, { y: 88 }, { y: 0, duration: 0.62, ease: "power3.inOut", immediateRender: false }, c - 0.16);
    k.rise($("#s22-a1"), w("Choose") - 0.02, { y: 26, dur: 0.6 });
    k.rise($("#s22-k"), w("who") - 0.05, { y: 18, dur: 0.55 });
    k.rise($("#s22-a2"), w("before") - 0.08, { y: 26, dur: 0.6 });
    const g = w("before") + 0.02;
    $$("#s22-pile .sl").forEach((s, i) => {
      tl.fromTo(s, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, g + i * 0.075);
      // from under the bills, never across them
      tl.fromTo(s, { y: -Math.min(60, 112 - 10 * i) }, { y: 0, duration: 0.22, ease: "power2.in" }, g + i * 0.075);
    });
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s22-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s22-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s22-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    const w = ctx.word, a = ctx.seg.start + 0.12, step = (w("slow") + 0.1 - a) / 6;
    return [
      ...[0, 1, 2, 3, 4, 5].map((i) => ({ name: "page", at: a + i * step + 0.34, vol: 0.16 })), { name: "tick", at: w("hold"), vol: 0.2 }, { name: "tick", at: w("pay") - 0.2, vol: 0.2 },
      { name: "seal", at: w("pile") + 0.05, vol: 0.26 },
    ];
  },
};
