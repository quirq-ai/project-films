// 11 · Three browsers, the same boxes. The names keep their places from 10. Under each, the boxes
// that browser built from the first twelve copies, each drawn from its own answer (lab/boxes.mjs),
// riffled like a flip book. Then the three drawings slide onto each other, not a line out of place,
// and the count of the whole run takes the frame: 10,000 of 10,000 (lab 4). The blank ones and the
// differences that are left (lab 5) stay small, under it.

import fs from "node:fs";
import { NAMES, namesCss, namesHtml } from "./_browsers.mjs";
import { plan } from "./_plan.mjs";

const TREES = JSON.parse(fs.readFileSync(new URL("../../lab/boxes.json", import.meta.url), "utf8"));
const TW = 520, TH = 290, TY = 388, N = TREES.chrome.length;

export default {
  id: "11",
  css: `
${namesCss("#s11")}
#s11 .pl { position: absolute; top: ${TY}px; width: ${TW}px; height: ${TH}px; overflow: visible; fill: none; }
#s11 .pl .b { stroke: var(--ink); stroke-width: 2; }
#s11 .pl .w { stroke: color-mix(in oklab, var(--ink) 34%, var(--bg)); stroke-width: 4; }
#s11 .pl g { opacity: 0; }
#s11 .fr { position: absolute; left: ${NAMES[1][3] - 10}px; top: ${TY - 10}px; width: ${TW + 20}px; height: ${TH + 20}px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3.4; }
#s11 .fr rect { stroke-dasharray: 100 110; }
#s11 .cp { position: absolute; left: 660px; width: 600px; top: 718px; text-align: center; font: 500 24px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink2); white-space: nowrap; }
#s11 .cp b { font-weight: 700; color: var(--link); display: inline-block; min-width: 2ch; text-align: right; }
#s11 .cr { position: absolute; top: 729px; height: 2px; background: var(--line); transform-origin: 50% 50%; }
#s11 .num { position: absolute; left: 106px; top: 386px; font: var(--display-w) 318px/.86 var(--display); letter-spacing: -0.018em; color: var(--link); white-space: nowrap; font-variant-numeric: tabular-nums; }
#s11 .num i { font: italic var(--serif-w) 150px/1 var(--serif); letter-spacing: 0; color: var(--ink2); padding: 0 44px 0 40px; }
#s11 .num span { display: inline-block; width: 702px; text-align: right; }
#s11 .num u { text-decoration: none; color: var(--ink); }
#s11 .ttl { position: absolute; left: 122px; top: 700px; font: var(--display-w) 58px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s11 .rl { position: absolute; left: 122px; top: 776px; width: 1676px; height: 2px; background: var(--line); transform-origin: 0 50%; }
#s11 .nt { position: absolute; top: 792px; font: 500 22px/1.55 "JetBrains Mono", monospace; letter-spacing: .2px; color: var(--ink2); white-space: nowrap; }
#s11 .nt b { font-weight: 700; color: var(--ink); }
`,
  html(ctx) {
    const pl = Object.keys(TREES).map((b, j) => `<svg class="pl" id="s11-p${j}" viewBox="0 0 ${TW} ${TH}" style="left:${NAMES[j][3]}px">${TREES[b].map((t, i) => { const d = plan(t, 1, 1, TW - 2, TH - 2); return `<g class="c${i}"><path class="w" d="${d.words}"/><path class="b" d="${d.box}"/></g>`; }).join("")}</svg>`).join("");
    return `${ctx.fig(ctx.seg.fig, "LOCAL RUN, 16 DEC 2026")}
${namesHtml("s11")}
${pl}
<svg class="fr" viewBox="0 0 ${TW + 20} ${TH + 20}"><rect pathLength="100" id="s11-fr" x="0" y="0" width="${TW + 20}" height="${TH + 20}" rx="6"/></svg>
<div class="cr" id="s11-r0" style="left:122px;width:520px"></div><div class="cr" id="s11-r1" style="left:1278px;width:520px"></div>
<div class="cp" id="s11-cp">COPY <b id="s11-cn" data-n="${N}">1</b> OF 10,000</div>
<div class="num" id="s11-n"><span id="s11-c" data-layout-allow-overlap>10,000</span><i>of</i><u data-layout-allow-overlap>10,000</u></div>
<div class="ttl" id="s11-t" data-layout-allow-overlap>broken copies: the same boxes in all three</div>
<div class="rl" id="s11-rl"></div>
<div class="nt" id="s11-a" style="left:122px"><b>1,425 opened blank,</b> the same ones in all three.</div>
<div class="nt" id="s11-b" style="left:930px"><b>Pages of random tags:</b> 3,623 of 4,000 the same.<br>3,957 without the drop-down menu, whose rules are new.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const cn = $("#s11-cn"), N = +cn.dataset.n;
    // the names are there from the frame before, and stand still
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.strike([$("#s11-r0"), $("#s11-r1")], S + 0.15, 0.6, 0);
    k.rise($("#s11-cp"), S + 0.25, { y: 8, dur: 0.4 });
    // the same copy under each name, twelve of them, faster and faster
    const on = (i, at) => tl.fromTo($$(".pl .c" + i), { opacity: 0 }, { opacity: 1, duration: 0.02, ease: "none" }, at);
    const off = (i, at) => tl.fromTo($$(".pl .c" + i), { opacity: 1 }, { opacity: 0, duration: 0.02, ease: "none", immediateRender: false }, at);
    tl.fromTo($$(".pl"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", stagger: 0.1 }, S + 0.1);
    const a = w("browsers") - 0.05, b = w("And") - 0.15, o = { n: 1 };
    on(0, S + 0.05);
    tl.fromTo(o, { n: 1 }, { n: 1, duration: 0.02, onUpdate: () => (cn.textContent = Math.round(o.n)) }, S + 0.1);
    for (let i = 1; i < N; i++) {
      const at = a + (b - a) * Math.pow((i - 1) / (N - 2), 0.82);
      off(i - 1, at);
      on(i, at);
      tl.fromTo(o, { n: i }, { n: i + 1, duration: 0.02, immediateRender: false, onUpdate: () => (cn.textContent = Math.round(o.n)) }, at);
    }
    // laid on each other: nothing sticks out
    const m = w("And") + 0.02;
    tl.fromTo($("#s11-p0"), { x: 0 }, { x: 578, duration: 0.6, ease: "power3.inOut" }, m);
    tl.fromTo($("#s11-p2"), { x: 0 }, { x: -578, duration: 0.6, ease: "power3.inOut" }, m);
    k.draw([$("#s11-fr")], m + 0.55, 0.45, 0);
    // and that for every copy
    const n = w("exactly") + 0.1;
    tl.fromTo([...$$(".pl"), $(".fr"), $("#s11-cp"), $("#s11-r0"), $("#s11-r1")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, n - 0.1);
    tl.fromTo($("#s11-n"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, n + 0.05);
    k.countUp($("#s11-c"), n + 0.05, w("time") - n + 0.05, N, 10000);
    k.rise($("#s11-t"), w("same") + 0.05, { y: 20, dur: 0.5 });
    tl.fromTo($("#s11-rl"), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "expo.inOut" }, w("boxes") - 0.2);
    k.rise($("#s11-a"), w("boxes") + 0.1, { y: 12, dur: 0.45 });
    k.rise($("#s11-b"), w("every", 1) - 0.05, { y: 12, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("browsers"), vol: 0.14 },
      { name: "page", at: ctx.word("copy"), vol: 0.16 },
      { name: "lock", at: ctx.word("And") + 0.6, vol: 0.2 },
      { name: "keys", at: ctx.word("exactly") + 0.2, vol: 0.12 },
      { name: "bell", at: ctx.word("time"), vol: 0.16 },
    ];
  },
};
