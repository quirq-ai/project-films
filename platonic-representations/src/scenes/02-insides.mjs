// 02 · Their insides don't compare. Both machines print the violin as a row of numbers, at the
// same speed and drawn to one scale: 2,048 of them and 512 (lab/out.txt, part 1). The row that is
// missing three quarters stays there as an empty, dashed place.

import { draw, p100, smallCss, thingCss } from "./_parts.mjs";
import { machine, place } from "../../assets/plates/src/machines.mjs";

const Y = [330, 694], X0 = 604, L = 1196, S = 0.72, BX = 372;
const tape = (n, y, len) => {
  const h = 54, e = X0 + len;
  let teeth = "";
  for (let i = 1; i <= 6; i++) teeth += `L${e + (i % 2 ? -7 : 0)} ${y - h / 2 + (i * h) / 6}`;
  const step = L / 256; // one tick for eight numbers
  let t = "";
  for (let x = X0 + step; x < e - 8; x += step) t += `M${x.toFixed(1)} ${y - 15}v30`;
  return `<g class="tape" id="s02-t${n}"><path class="paper" d="M${X0} ${y - h / 2}H${e}${teeth}H${X0}"/><path class="ticks" d="${t}"/></g>`;
};
const cab = (kind, y) => { const m = machine(kind); return p100(`<g class="cab" id="s02-${kind}"><g class="cm" stroke-width="${2.6 / S}">${place(m.main, { x: BX, y: y - 112, s: S })}</g><g class="cd" stroke-width="${1.3 / S}">${place(m.det, { x: BX, y: y - 112, s: S })}</g></g>`); };

export default {
  id: "02",
  css: `${thingCss("#s02")}${smallCss("#s02")}
#s02 .over { position: absolute; inset: 0; overflow: visible; }
#s02 .cab path, #s02 .cab rect, #s02 .cab circle, #s02 .cab line { stroke: var(--ink); stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s02 .cd path, #s02 .cd rect, #s02 .cd circle, #s02 .cd line { stroke: var(--ink2); }
#s02 .tape .paper { fill: var(--surface); stroke: var(--ink); stroke-width: 2.2; stroke-linejoin: round; }
#s02 .tape .ticks { stroke: var(--ink2); stroke-width: 1.3; }
#s02 .wait { stroke: var(--con); stroke-width: 2; stroke-dasharray: 9 9; fill: none; }
#s02 .miss { stroke: var(--link); stroke-width: 2.4; stroke-dasharray: 11 9; fill: none; }
#s02 .first { position: absolute; left: ${X0}px; font: 500 32px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s02 .first i { font-style: normal; color: var(--muted); }
#s02 .fan { stroke: var(--con); stroke-width: 1.6; fill: none; stroke-dasharray: 100 110; }
#s02 .n { position: absolute; display: flex; align-items: baseline; gap: 16px; white-space: nowrap; }
#s02 .n b { font: var(--display-w) 92px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#s02 .n i { font: 400 20px/1 "JetBrains Mono", monospace; font-style: normal; letter-spacing: 4px; color: var(--muted); }
#s02 .ne { position: absolute; left: 1500px; top: 446px; width: 180px; height: 150px; }
#s02 .ne path { stroke: var(--ink); stroke-width: 8; stroke-linecap: round; fill: none; stroke-dasharray: 100 110; }
#s02 .ne .no { stroke: var(--link); }
#s02 .wcard { position: absolute; left: 120px; top: 640px; width: 158px; height: 72px; border: 2.6px solid var(--link); border-radius: 6px; background: var(--surface); text-align: center; font: var(--display-w) 48px/66px var(--display); color: var(--link); }`,
  html() {
    return `<svg class="over" viewBox="0 0 1920 1080" fill="none">
  <path class="wait" id="s02-w1" d="M${X0} ${Y[0] - 27}H${X0 + L}V${Y[0] + 27}H${X0}"/><path class="wait" id="s02-w2" d="M${X0} ${Y[1] - 27}H${X0 + L}V${Y[1] + 27}H${X0}"/>
  ${cab("sees", Y[0])}${cab("reads", Y[1])}
  <g id="s02-violin">${draw("violin", { x: 186, y: Y[0], h: 236, rot: 0, sw: 2.3 })}</g>
  ${tape(1, Y[0], L)}${tape(2, Y[1], L / 4)}
  <path class="miss" id="s02-miss" d="M${X0 + L / 4 + 8} ${Y[1] - 27}H${X0 + L}V${Y[1] + 27}H${X0 + L / 4 + 8}"/>
  ${Y.map((y, i) => `<path class="fan" pathLength="100" d="M${X0 + 1} ${y + 32}V${y + 60}"/><path class="fan" pathLength="100" d="M${X0 + 5} ${y + 32}L${X0 + [756, 800][i]} ${y + 60}"/>`).join("")}
</svg>
<div class="wcard" id="s02-card">violin</div>
<div class="first" id="s02-f1" style="top:${Y[0] + 72}px">0.099 0.418 0.074 0.673 0.187 0.799 <i>...</i></div>
<div class="first" id="s02-f2" style="top:${Y[1] + 72}px">-0.664 0.120 -0.731 0.990 -0.757 0.424 <i>...</i></div>
<div class="n" id="s02-n1" style="right:120px;top:${Y[0] - 128}px"><b id="s02-v1">2,048</b><i>NUMBERS</i></div>
<div class="n" id="s02-n2" style="left:${X0}px;top:${Y[1] - 128}px"><b id="s02-v2">512</b><i>NUMBERS</i></div>
<div class="ne"><svg viewBox="0 0 180 150" width="180" height="150" style="overflow:visible"><path pathLength="100" class="eq" d="M30 52H150"/><path pathLength="100" class="eq" d="M30 96H150"/><path pathLength="100" class="no" d="M124 8L56 140"/></svg></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.draw($$(".cm path, .cm rect, .cm circle, .cm line"), S + 0.02, 0.6, 0.6);
    k.draw($$(".cd path, .cd rect, .cd circle, .cd line"), S + 0.5, 0.5, 0.6, "power1.out");
    tl.fromTo($("#s02-violin"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s02-card"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, S + 0.15);
    tl.fromTo($$(".wait"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" }, S + 0.35);
    // you can't just compare them
    k.draw($$(".ne .eq"), w("just") - 0.1, 0.4, 0.2);
    k.draw($$(".ne .no"), w("insides") - 0.1, 0.4, 0);
    // the violin and its word go in
    tl.fromTo($("#s02-violin"), { x: 0 }, { x: 16, duration: 0.7, ease: "power2.inOut", immediateRender: false }, w("turns") - 0.1);
    tl.fromTo($("#s02-card"), { x: 0 }, { x: 56, duration: 0.7, ease: "power2.inOut", immediateRender: false }, w("turns") + 0.05);
    // both rows print at the same speed; the short one is done in a quarter of the time
    const p0 = w("own") - 0.1, full = 1.75;
    tl.fromTo($("#s02-t1"), { clipPath: "inset(-10% 100% -10% 0%)" }, { clipPath: "inset(-10% 0% -10% 0%)", duration: full, ease: "none" }, p0);
    tl.fromTo($("#s02-t2"), { clipPath: "inset(-10% 100% -10% 0%)" }, { clipPath: "inset(-10% 0% -10% 0%)", duration: full / 4, ease: "none" }, p0);
    k.draw($$(".fan"), w("numbers") - 0.15, 0.5, 0.1);
    k.rise($$("#s02-f1, #s02-f2"), w("numbers"), { y: 10, dur: 0.45, stagger: 0.12 });
    // not even the same length
    k.rise($("#s02-n1"), w("rows") - 0.05, { y: 14, dur: 0.45 });
    k.rise($("#s02-n2"), w("aren't") - 0.05, { y: 14, dur: 0.45 });
    k.countUp($("#s02-v1"), w("rows") - 0.05, 0.7, 0, 2048);
    k.countUp($("#s02-v2"), w("aren't") - 0.05, 0.5, 0, 512);
    tl.fromTo($("#s02-miss"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w("same") - 0.1);
    tl.fromTo($("#s02-w2"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("same") - 0.1);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("insides"), vol: 0.18 },
      { name: "keys", at: ctx.word("own"), vol: 0.22 },
      { name: "seal", at: ctx.word("length"), vol: 0.16 },
    ];
  },
};
