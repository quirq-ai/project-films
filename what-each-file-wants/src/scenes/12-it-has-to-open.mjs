// 12 · It has to open. Two ways to keep the same film, side by side: how big the file is, and how
// many of a hundred viewers can play it. The newer one wins the first row and loses the second.
// Each hundred stands in rows of twenty, so "one in five" is one whole row. caniuse.com, read on
// 16 December 2026: AV1 81.04% yes, 15.2% partly; H.264 97.54% yes.

import { folderCss, folderHtml, withFolder } from "./_folder.mjs";
import { N, MB } from "./_numbers.mjs";

const L = 112, R = 990, BW = 818, BY = 448, BH = 62, GY = 606, PX = 41, PY = 46;
const NEW = N.newer.percent / 100;
const at = (x0, i) => [x0 + (i % 20) * PX, GY + Math.floor(i / 20) * PY];
const screen = (x, y) => `M${x} ${y}h32v22h-32zM${x + 10} ${y + 28}h12`;
const play = (x, y) => `M${x + 12} ${y + 5}l10 6l-10 6z`;
const cross = (x, y) => `M${x + 10} ${y + 5}l12 12M${x + 22} ${y + 5}l-12 12`;
const cells = (x0, a, b, f) => Array.from({ length: b - a }, (_, i) => f(...at(x0, a + i))).join("");

export default {
  id: "12",
  css: `${folderCss("#s12")}
#s12 .hd { position: absolute; top: 346px; display: flex; align-items: baseline; gap: 16px; white-space: nowrap; }
#s12 .hd b { font: var(--display-w) 50px/1 var(--display); color: var(--ink); } #s12 .hd i { font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 2.2px; color: var(--ink2); font-style: normal; }
#s12 .lb { position: absolute; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 1.9px; color: var(--ink2); white-space: nowrap; }
#s12 .slot { position: absolute; top: ${BY}px; height: ${BH}px; width: ${BW}px; box-sizing: border-box; border: 1.8px dashed color-mix(in oklab, var(--ink) 42%, var(--bg)); }
#s12 .bar { position: absolute; top: ${BY}px; height: ${BH}px; transform-origin: 0 50%; }
#s12 .mb { position: absolute; top: ${BY + 5}px; font: var(--display-w) 54px/1 var(--display); white-space: nowrap; }
#s12 .half { position: absolute; left: ${R + BW / 2 - 1}px; top: ${BY - 12}px; height: ${BH + 24}px; width: 2.4px; background: var(--ink); transform-origin: 50% 0; }
#s12 .sc { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: color-mix(in oklab, var(--ink) 48%, var(--bg)); stroke-width: 1.8; stroke-linejoin: round; stroke-linecap: round; }
#s12 .sc .yes { fill: var(--link); stroke: var(--link); } #s12 .sc .pl { fill: var(--surface); stroke: none; }
#s12 .sc .part { stroke: var(--link); stroke-width: 2; fill: color-mix(in oklab, var(--link) 10%, var(--surface)); } #s12 .sc .hp { stroke: var(--link); stroke-width: 1.6; }
#s12 .sc .no { stroke: var(--ink); stroke-width: 2; } #s12 .sc .nx { stroke: var(--ink); stroke-width: 2.4; }
#s12 .cn { position: absolute; top: ${GY - 62}px; display: flex; align-items: baseline; gap: 12px; white-space: nowrap; }
#s12 .cn b { font: var(--display-w) 46px/1 var(--display); color: var(--ink); } #s12 .cn i { font: italic var(--serif-w) 29px/1 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    const outline = (x0, id) => `<path id="s12-o${id}" d="${cells(x0, 0, 100, screen)}"/>`;
    const lit = (x0, id, n) => Array.from({ length: Math.ceil(n / 20) }, (_, r) => { const a = r * 20, b = Math.min(n, a + 20); return `<g class="row${id}"><path class="yes" d="${cells(x0, a, b, screen)}"/><path class="pl" d="${cells(x0, a, b, play)}"/></g>`; }).join("");
    const halfs = (x, y) => `M${x + 5} ${y + 17}l12 -12M${x + 14} ${y + 18}l13 -13`;
    return `${ctx.fig(8, "ONE FILM, KEPT IN TWO WAYS")}${folderHtml("12", { on: ["film"] })}
<div class="hd" id="s12-h1" style="left:${L}px"><b>Ours</b><i>H.264, FROM 2003</i></div>
<div class="hd" id="s12-h2" style="left:${R}px"><b>A newer format</b><i>AV1, FROM 2018</i></div>
<div class="bar" id="s12-b1" style="left:${L}px;width:${BW}px;background:var(--ink)"></div><div class="mb" id="s12-m1" style="left:${L + 22}px;color:var(--surface)">${MB(N.film.bytes)} MB</div>
<div class="slot" id="s12-slot" style="left:${R}px"></div>
<div class="bar" id="s12-b2" style="left:${R}px;width:${(BW * NEW).toFixed(1)}px;background:var(--link)"></div><div class="mb" id="s12-m2" style="left:${R + 22}px;color:var(--surface)">${MB(N.film.bytes * NEW)} MB</div>
<div class="half" id="s12-half"></div><div class="lb" id="s12-hl" style="left:${R + BW / 2 + 14}px;top:${BY + 24}px;color:var(--ink)">HALF</div>
<div class="cn" id="s12-c1" style="left:${L}px"><b>98</b><i>of a hundred viewers can play it</i></div>
<div class="cn" id="s12-c2" style="left:${R}px"><b>81</b><i>can play it</i></div>
<div class="cn" id="s12-c3" style="left:${R + 165}px;top:${GY - 44}px"><i>, 15 with the right chip, 4 cannot</i></div>
<div class="lb" id="s12-v1" style="left:${L}px;top:${GY - 34}px">A HUNDRED VIEWERS</div><div class="lb" id="s12-v2" style="left:${R}px;top:${GY - 34}px">THE SAME HUNDRED VIEWERS</div>
<svg class="sc" viewBox="0 0 1920 1080">${outline(L, 1)}${outline(R, 2)}
${lit(L, 1, 98)}${lit(R, 2, 81)}
<g id="s12-no1"><path class="no" d="${cells(L, 98, 100, screen)}"/><path class="nx" d="${cells(L, 98, 100, cross)}"/></g>
<g id="s12-part"><path class="part" d="${cells(R, 81, 96, screen)}"/><path class="hp" d="${cells(R, 81, 96, halfs)}"/></g>
<g id="s12-no"><path class="no" d="${cells(R, 96, 100, screen)}"/><path class="nx" d="${cells(R, 96, 100, cross)}"/></g></svg>
<div class="lb" id="s12-src" style="left:${L}px;top:846px">BROWSERS IN USE, CANIUSE.COM, 16 DEC 2026</div>
<div class="lb" id="s12-cut" style="left:${L}px;top:870px">SIZES: ${N.cut}</div>
<div class="lb" id="s12-q1" style="left:${R}px;top:846px">LOOKS AS GOOD: ${N.newer.score} OF 100 AGAINST THE MASTER, OURS ${N.newer.ours}</div>
<div class="lb" id="s12-q2" style="left:${R}px;top:870px">ON AN ANIMATED CLIP THE GAIN WAS 35%: MEASURED FOR THE ARTICLE, OCT 2026</div>`;
  },
  motion: withFolder("12", function (tl, S, T, k, seg, el, F) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const show = (e, at, dur = 0.3) => tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    const grow = (e, at, dur) => tl.fromTo(e, { scaleX: 0 }, { scaleX: 1, duration: dur, ease: "power2.inOut" }, at);
    F.dots();
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // ours, and the place where the other one will stand
    k.rise($("#s12-h1"), S + 0.1, { y: 10, dur: 0.4 });
    grow($("#s12-b1"), S + 0.15, 0.7);
    show($("#s12-m1"), S + 0.6);
    show($("#s12-slot"), S + 0.5, 0.4);
    show($("#s12-cut"), S + 1.0, 0.4);
    [$("#s12-o1"), $("#s12-o2")].forEach((g, i) => tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.35 + i * 0.25));
    // how it will be read: a hundred viewers, the same for each
    const hide = (e, t) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, t);
    k.rise([$("#s12-v1"), $("#s12-v2")], w("how") - 0.1, { y: 8, dur: 0.35, stagger: 0.25 });
    hide($("#s12-v2"), w("might") - 0.1); hide($("#s12-v1"), w("Ours") - 0.1);
    show($("#s12-src"), w("read") - 0.1, 0.35);
    // the newer format: less than half
    k.rise($("#s12-h2"), w("newer") - 0.1, { y: 10, dur: 0.4 });
    grow($("#s12-b2"), w("make") - 0.1, 0.9);
    show($("#s12-m2"), w("film") + 0.1);
    tl.fromTo($("#s12-half"), { scaleY: 0 }, { scaleY: 1, duration: 0.3, ease: "power2.out" }, w("half") - 0.1);
    show($("#s12-hl"), w("half"), 0.2);
    show($("#s12-q1"), w("size") + 0.1, 0.35);
    show($("#s12-q2"), w("size") + 0.35, 0.35);
    // who can play it
    const row = (c, at, each) => tl.fromTo($$(c), { opacity: 0 }, { opacity: 1, duration: 0.18, ease: "none", stagger: each }, at);
    row(".row2", w("might") - 0.1, 0.1);
    k.rise($("#s12-c2"), w("might") + 0.2, { y: 8, dur: 0.35 });
    show($("#s12-part"), w("one") - 0.05, 0.25);
    show($("#s12-no"), w("viewer") + 0.1, 0.25);
    k.rise($("#s12-c3"), w("one") + 0.1, { y: 8, dur: 0.35 });
    row(".row1", w("Ours") - 0.05, 0.12);
    show($("#s12-no1"), w("Ours") + 0.6, 0.2);
    k.rise($("#s12-c1"), w("Ours") + 0.25, { y: 8, dur: 0.35 });
    F.fill("film", w("plays"));
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("half"), vol: 0.18 },
      { name: "keys", at: ctx.word("might"), vol: 0.16 },
      { name: "tick", at: ctx.word("one"), vol: 0.16 },
      { name: "keys", at: ctx.word("Ours"), vol: 0.18 },
      { name: "pencil", at: ctx.word("plays"), vol: 0.16 },
    ];
  },
};
