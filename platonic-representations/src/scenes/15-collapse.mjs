// 15 · Thirteen becomes less than one. Four times the same hundred places, so that the scores are
// seen on one scale: one model of each kind before and after the crowd grew (Koepke 2026, section
// 3.2.1), and the control, two models that read (appendix A.1, figure S1: the nearest one, up to
// a million, two sizes of one model). Small print: the ten nearest on the same million, both ways.

import { hundred, hundredCss, icon, iconCss, smallCss } from "./_parts.mjs";

const SZ = 336, Y = 400;
const G = [
  { id: "a", x: 120, v: 13.5, n: "13.5", c: "1,024" },
  { id: "b", x: 508, v: 0.8, n: "0.8", c: "15,000,000" },
  { id: "c", x: 1076, v: 62, n: "62", c: "1,024" },
  { id: "d", x: 1464, v: 59, n: "59", c: "1,000,000" },
];

export default {
  id: "15",
  css: `${hundredCss("#s15")}${iconCss("#s15")}${smallCss("#s15")}
#s15 .g { position: absolute; top: ${Y}px; width: ${SZ}px; height: ${SZ}px; }
#s15 .v { position: absolute; top: 284px; font: var(--display-w) 124px/0.9 var(--display); color: var(--ink); white-space: nowrap; }
#s15 .v.b { color: var(--link); }
#s15 .cr { position: absolute; top: ${Y + SZ + 14}px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s15 .hd { position: absolute; top: 216px; display: flex; align-items: center; gap: 14px; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s15 .ctl .hundred .f { fill: color-mix(in oklab, var(--ink) 62%, var(--bg)); }
#s15 .rule { position: absolute; left: 959px; top: 222px; width: 2px; height: 630px; background: var(--con); transform-origin: 50% 0; }
#s15 .big { font-size: 19px; color: var(--ink2); }`,
  html(ctx) {
    const g = (o) => `<div class="g" id="s15-g${o.id}" style="left:${o.x}px">${hundred(o.v, SZ)}</div><div class="v${o.id < "c" ? " b" : ""}" id="s15-v${o.id}" style="left:${o.x - 4}px">${o.n}</div><div class="cr" id="s15-c${o.id}" style="left:${o.x}px">CROWD: ${o.c}</div>`;
    return `${ctx.fig(10, "KOEPKE AND OTHERS, 2026 · MATCHED, IN A HUNDRED PLACES")}
<div class="hd" id="s15-h1" style="left:120px">${icon("sees", 48)}${icon("reads", 48)}<span>One of each kind</span></div>
${g(G[0])}${g(G[1])}
<div class="small" id="s15-p1" style="left:120px;top:784px">THE TEN NEAREST. A PICTURE MODEL AND A READING MODEL.</div>
<div class="rule" id="s15-rule"></div>
<div class="ctl"><div class="hd" id="s15-h2" style="left:1076px">${icon("reads", 48)}${icon("reads", 48)}<span>Two that read</span></div>
${g(G[2])}${g(G[3])}</div>
<div class="small big" id="s15-p2" style="left:1076px;top:784px">THE NEAREST ONE, UP TO A MILLION,<br>TWO SIZES OF ONE MODEL</div>
<div class="small" id="s15-p3" style="left:120px;top:814px">WITH THE TEN NEAREST AND THE SAME MILLION FOR BOTH:<br>13.5 TO 2.4 HERE, 72 TO 61 THERE.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // four empty hundreds, all one size
    tl.fromTo($$(".g .b"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none", stagger: 0.08 }, S + 0.1);
    tl.fromTo($("#s15-rule"), { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: "power3.out" }, S + 0.2);
    k.rise($("#s15-h1"), S + 0.15, { y: 12, dur: 0.5 });
    k.draw($$("#s15-h1 .ico path, #s15-h1 .ico circle"), S + 0.2, 0.6, 0.6);
    tl.fromTo($("#s15-h2"), { opacity: 0 }, { opacity: 0.4, duration: 0.5, ease: "none" }, S + 0.4);
    k.fade($$(".cr"), S + 0.5, 0.5);
    k.fade($("#s15-p1"), w("same") - 0.1, 0.4);
    const fill = (id, at, d) => tl.fromTo($$("#s15-g" + id + " .f"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none", stagger: { amount: d } }, at);
    // before: thirteen in a hundred
    fill("a", w("Before") + 0.1, 0.9);
    k.rise($("#s15-va"), w("thirteen") - 0.1, { y: 16, dur: 0.45 });
    // now: less than one
    fill("b", w("less") - 0.1, 0.05);
    k.rise($("#s15-vb"), w("less") - 0.05, { y: 16, dur: 0.45 });
    // the test still works: two that read barely change
    k.fade($("#s15-p3"), w("And") - 0.1, 0.4);
    tl.fromTo($("#s15-h2"), { opacity: 0.4 }, { opacity: 1, duration: 0.4, ease: "none", immediateRender: false }, w("test", 1) - 0.1);
    k.fade($("#s15-p2"), w("test", 1), 0.4);
    fill("c", w("two") - 0.05, 0.6);
    k.rise($("#s15-vc"), w("two") + 0.35, { y: 16, dur: 0.4 });
    fill("d", w("barely") - 0.25, 0.5);
    k.rise($("#s15-vd"), w("barely") + 0.15, { y: 16, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("Before") + 0.1, vol: 0.14 },
      { name: "seal", at: ctx.word("less"), vol: 0.24 },
      { name: "tick", at: ctx.word("barely") + 0.2, vol: 0.16 },
    ];
  },
};
