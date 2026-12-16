// 08 · It isn't luck. Ten of the 1,024 pictures stand over their names. The names change places,
// the test runs again, and both scores are drawn to one scale (lab/out.txt, part 3). This is the
// strict test: names that share a word can't match, so a clock matching a clock counts for
// nothing. Small print: the score without that rule, and the other models tried (parts 2 and 4).

import { FIT, ROW, SEES, cx, draw, smallCss, thingCss } from "./_parts.mjs";

const TO = [5, 3, 9, 6, 1, 7, 0, 8, 2, 4]; // where each name goes when they are shuffled
const U = 158, X0 = 318, RIGHT = 5.7, WRONG = 1.03; // px for one in a hundred
const two = (s) => { const w = s.split(" "), m = Math.ceil(w.length / 2); return w.length < 2 ? s : `${w.slice(0, m).join(" ")}<br>${w.slice(m).join(" ")}`; };
const clock = (x, h) => `<g class="clk"><circle cx="${x}" cy="26" r="24"/><path d="M${x} 26V10M${x} 26L${(x + 13 * Math.sin((h * Math.PI) / 6)).toFixed(1)} ${(26 - 13 * Math.cos((h * Math.PI) / 6)).toFixed(1)}"/></g>`;

export default {
  id: "08",
  css: `${thingCss("#s08")}${smallCss("#s08")}
#s08 .over { position: absolute; inset: 0; overflow: visible; fill: none; }
#s08 .tie { stroke: var(--link); stroke-width: 3.4; }
#s08 .tie.off { stroke: var(--con); stroke-dasharray: 7 8; }
#s08 .nmc { position: absolute; top: 392px; width: ${ROW.w}px; height: 64px; border: 2px solid var(--con); border-radius: 8px; background: var(--surface); display: grid; place-content: center; text-align: center; font: var(--display-w) 27px/0.98 var(--display); color: var(--ink); }
#s08 .lft { position: absolute; left: 120px; width: 180px; font: italic var(--serif-w) 30px/1.12 var(--serif); color: var(--ink2); }
#s08 .rule { position: absolute; left: 318px; top: 494px; font: var(--display-w) 40px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s08 .clocks { position: absolute; left: 1282px; top: 488px; overflow: visible; fill: none; }
#s08 .clk circle, #s08 .clk path { stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; }
#s08 .clocks .cut { stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; }
#s08 .clocks .ln { stroke: var(--con); stroke-width: 2.4; stroke-dasharray: 100 110; }
#s08 .ck { position: absolute; top: 490px; font: italic var(--serif-w) 25px/1.02 var(--serif); color: var(--ink2); white-space: nowrap; }
#s08 .bar { position: absolute; left: ${X0}px; height: 62px; transform-origin: 0 50%; }
#s08 #s08-b1 { top: 582px; width: ${RIGHT * U}px; background: var(--link); }
#s08 #s08-b2 { top: 668px; width: ${WRONG * U}px; background: color-mix(in oklab, var(--ink) 46%, var(--bg)); }
#s08 .base { position: absolute; left: ${X0 - 2}px; top: 570px; width: 2.4px; height: 172px; background: var(--ink); }
#s08 .cutm { position: absolute; top: 582px; width: 3px; height: 62px; background: var(--bg); }
#s08 .val { position: absolute; display: flex; align-items: baseline; gap: 14px; white-space: nowrap; }
#s08 .val b { font: var(--display-w) 64px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#s08 .val i { font: italic var(--serif-w) 28px/1 var(--serif); color: var(--ink2); }
#s08 .times { position: absolute; left: 1520px; top: 556px; white-space: nowrap; }
#s08 .times b { display: block; font: var(--display-w) 150px/0.95 var(--display); color: var(--link); }
#s08 .times i { display: block; font: italic var(--serif-w) 36px/1 var(--serif); color: var(--ink2); padding-left: 6px; }`,
  html(ctx) {
    return `${ctx.fig(5, "THE SAME RUN · ALL 1,024 THINGS, WITH THE RIGHT NAMES AND WITH SHUFFLED ONES")}
<div class="lft" style="top:238px">Ten of the 1,024</div>
<svg class="over" viewBox="0 0 1920 1080">${SEES.map(([, d], i) => `<g class="pic">${draw(d, { x: cx(i), y: 272, fit: FIT[d] ?? 112, sw: 2.1 })}</g>`).join("")}${SEES.map((_, i) => `<path class="tie off" d="M${cx(i)} 344V388"/>`).join("")}${SEES.map((_, i) => `<path class="tie on" d="M${cx(i)} 344V388"/>`).join("")}</svg>
${SEES.map(([n], i) => `<div class="nmc" data-layout-allow-overlap data-dx="${(TO[i] - i) * ROW.pitch}" style="left:${ROW.x + i * ROW.pitch}px">${two(n)}</div>`).join("")}
<div class="lft" id="s08-l0" style="top:500px">The rule</div><div class="rule" id="s08-rule">Two names that share a word can't match.</div>
<svg class="clocks" id="s08-clocks" width="520" height="52">${clock(26, 1)}${clock(296, 2)}<path class="ln" pathLength="100" d="M182 26H262"/><path class="cut" pathLength="100" d="M210 6L234 46"/></svg>
<div class="ck" id="s08-c1" style="left:1344px">clock face<br>one oclock</div><div class="ck" id="s08-c2" style="left:1614px">clock face<br>two oclock</div>
<div class="lft" id="s08-l1" style="top:596px">Right names</div><div class="lft" id="s08-l2" style="top:682px">Shuffled</div>
<div class="base" id="s08-base"></div>
<div class="bar" id="s08-b1"></div><div class="bar" id="s08-b2"></div>
${[1, 2, 3, 4, 5].map((n) => `<div class="cutm" style="left:${(X0 + n * WRONG * U - 1.5).toFixed(1)}px"></div>`).join("")}
<div class="val" id="s08-v1" style="left:${X0 + RIGHT * U + 18}px;top:580px"><b>5.7</b><i>in a hundred</i></div>
<div class="val" id="s08-v2" style="left:${X0 + WRONG * U + 18}px;top:666px"><b>1.0</b><i>in a hundred</i></div>
<div class="times" id="s08-times"><b data-layout-allow-overlap>5.6</b><i data-layout-allow-overlap>times as often</i></div>
<div class="small" id="s08-p1" style="left:318px;top:778px">WITHOUT THAT RULE: 16.0 AGAINST 1.0</div>
<div class="small" id="s08-p2" style="left:318px;top:812px">FIVE OTHER PAIRS OF MODELS ON THIS MAC, WITH IT: 4.0 TO 12.5 TIMES</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    $$(".pic").forEach((p, i) => {
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, S + 0.05 + i * 0.04);
      k.draw([...p.querySelectorAll("path")], S + 0.05 + i * 0.04, 0.5, 0.35);
    });
    tl.fromTo($$(".nmc"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.04 }, S + 0.2);
    tl.fromTo($$(".tie.on"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.04 }, S + 0.4);
    tl.fromTo($$(".lft"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none", stagger: 0.06 }, S + 0.2);
    tl.fromTo($("#s08-base"), { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: "power3.out" }, S + 0.3);
    // what makes this test the stricter one
    k.rise($("#s08-rule"), S + 0.55, { y: 12, dur: 0.5 });
    tl.fromTo($$("#s08-clocks, .ck"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.75);
    k.draw($$(".clocks .ln"), S + 1.0, 0.3, 0);
    k.draw($$(".clocks .cut"), S + 1.3, 0.3, 0);
    // all thousand, with their names
    const bar = (id, at, d) => tl.fromTo($(id), { scaleX: 0 }, { scaleX: 1, duration: d, ease: "power3.inOut" }, at);
    bar("#s08-b1", w("all") - 0.1, 0.9);
    k.rise($("#s08-v1"), w("all") + 0.6, { y: 8, dur: 0.35 });
    // shuffled: every name slides to another place
    const names = $$(".nmc");
    tl.fromTo($$(".tie.on"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, w("shuffle") - 0.1);
    tl.fromTo($$(".tie.off"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("shuffle") + 0.5);
    names.forEach((n, i) => {
      const dx = Number(n.dataset.dx);
      tl.fromTo(n, { x: 0 }, { x: dx, duration: 0.85, ease: "power2.inOut", immediateRender: false }, w("shuffle") - 0.05 + i * 0.02);
      tl.fromTo(n, { x: dx }, { x: 0, duration: 0.7, ease: "power2.inOut", immediateRender: false }, w("right") - 0.35 + i * 0.015);
    });
    bar("#s08-b2", w("try", 1) - 0.1, 0.5);
    k.rise($("#s08-v2"), w("again") - 0.1, { y: 8, dur: 0.35 });
    k.fade($$("#s08-p1, #s08-p2"), w("again") + 0.15, 0.5);
    // with the right names: how often the small bar goes into the long one
    tl.fromTo($$(".tie.off"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, w("right") - 0.35);
    tl.fromTo($$(".tie.on"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.02, immediateRender: false }, w("names", 1) + 0.1);
    tl.fromTo($$(".cutm"), { scaleY: 0 }, { scaleY: 1, duration: 0.3, ease: "power2.out", stagger: 0.09 }, w("more") - 0.1);
    k.pop($("#s08-times"), w("five") - 0.1, { from: 0.8 });
  },
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("shuffle") - 0.05, vol: 0.14 },
      { name: "tick", at: ctx.word("again"), vol: 0.16 },
      { name: "seal", at: ctx.word("five"), vol: 0.22 },
    ];
  },
};
