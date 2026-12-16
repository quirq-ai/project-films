// 11 · Stuck at one number a tick. The stopwatch and the field of 1,000 cells (_watch.mjs). First
// the gain: 589 billionths of a second without rewrites, 255 with the twelve steps (lab step 12).
// Then why it stops there: a chain of sums, each needing the one before, one per tick of the chip's
// clock (0.246 ns). The run starts on "Each" and takes 254.9 ns, 4.25 s of film at 60 ns a second.

import { keyedCss, run } from "./_mount.mjs";
import { watchCss, watchHtml } from "./_watch.mjs";

const BX = 640, SCALE = 1.38; // the two bars: 1.38 px per ns
const CH = { x: 640, y: 420, pitch: 134, w: 66, h: 50 }; // the chain
const SUMS = [1, 3, 6, 10, 15, 21, 28, 36];

export default {
  id: "11",
  css: `${keyedCss("#s11")}${watchCss("#s11")}
#s11 .bar { position: absolute; left: ${BX}px; height: 20px; background: var(--ink2); transform-origin: 0 50%; }
#s11 .bar.b { background: var(--link); }
#s11 .bt { position: absolute; left: ${BX}px; font: 500 20px/24px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s11 .bv { position: absolute; font: 600 22px/24px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s11 .x2 { position: absolute; left: 1622px; top: 204px; font: var(--display-w) 96px/96px var(--display); color: var(--link); font-variant-numeric: lining-nums; white-space: nowrap; }
#s11 .x2 span { display: block; font: 500 19px/22px "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); }
#s11 .ch { fill: none; stroke: var(--ink); stroke-width: 2.4; }
#s11 .ch path { --k: 0; stroke-dasharray: 100 110; stroke: color-mix(in srgb, var(--link) calc(var(--k) * 100%), var(--ink)); }
#s11 .ch .tk { stroke: var(--ink2); stroke-width: 2; }
#s11 .ch .hot { stroke: var(--link); stroke-width: 3.4; }
#s11 .bx { --k: 0; --hot: color-mix(in srgb, var(--link) calc(var(--k) * 100%), var(--ink)); position: absolute; width: ${CH.w}px; height: ${CH.h}px; margin: ${-CH.h / 2}px 0 0 ${-CH.w / 2}px; box-sizing: border-box; border: 2.4px solid var(--hot); border-radius: 8px; background: var(--surface); display: grid; place-items: center; font: 600 25px/1 "JetBrains Mono", monospace; color: var(--hot); }
#s11 .nb { position: absolute; width: 60px; margin-left: -30px; text-align: center; font: var(--display-w) 40px/40px var(--display); color: var(--ink); font-variant-numeric: lining-nums; }
#s11 .tn { position: absolute; left: ${CH.x}px; top: 466px; font: 500 19px/22px "JetBrains Mono", monospace; letter-spacing: .5px; color: var(--ink2); white-space: nowrap; }
#s11 .nn { position: absolute; right: 120px; top: 466px; font: 600 20px/22px "JetBrains Mono", monospace; letter-spacing: .5px; color: var(--link); white-space: nowrap; }
#s11 .ch text { stroke: none; fill: var(--ink); }
`,
  html(ctx) {
    const p = `pathLength="100"`, bx = (i) => CH.x + CH.w / 2 + i * CH.pitch, pl = (i) => bx(i) + CH.pitch / 2; // boxes, and the plus after box i
    const links = SUMS.slice(0, -1).map((_, i) => `<path ${p} id="s11-l${i}" d="M${bx(i) + CH.w / 2 + 3} ${CH.y}H${pl(i) - 17}M${pl(i) + 17} ${CH.y}H${bx(i + 1) - CH.w / 2 - 4}M${bx(i + 1) - CH.w / 2 - 13} ${CH.y - 6}L${bx(i + 1) - CH.w / 2 - 4} ${CH.y}L${bx(i + 1) - CH.w / 2 - 13} ${CH.y + 6}"/><path ${p} id="s11-p${i}" d="M${pl(i) - 16} ${CH.y}a16 16 0 1 1 32 0a16 16 0 1 1 -32 0M${pl(i) - 8} ${CH.y}h16M${pl(i)} ${CH.y - 8}v16M${pl(i)} ${CH.y - 34}v14"/>`).join("");
    const last = SUMS.length - 1;
    return `${ctx.fig(8, run("-O2, STOPPED AFTER SROA"))}
${watchHtml(ctx, "s11")}
<div class="bt" id="s11-bt0" style="top:208px">no rewrites (-O0)</div><div class="bar" id="s11-b0" style="top:236px;width:${(589.4 * SCALE).toFixed(0)}px"></div><div class="bv" id="s11-bv0" style="top:234px;left:${(BX + 589.4 * SCALE + 12).toFixed(0)}px">589 ns</div>
<div class="bt" id="s11-bt1" style="top:270px">the twelve steps</div><div class="bar b" id="s11-b1" style="top:298px;width:${(254.9 * SCALE).toFixed(0)}px"></div><div class="bv" id="s11-bv1" style="top:296px;left:${(BX + 254.9 * SCALE + 12).toFixed(0)}px">255 ns</div>
<div class="x2" id="s11-x2">2.3<span>TIMES AS FAST</span></div>
<svg class="wv ch" viewBox="0 0 1920 1080">${links}<path ${p} id="s11-more" d="M${bx(last) + CH.w / 2 + 3} ${CH.y}h52"/>${SUMS.slice(0, -1).map((_, i) => `<path ${p} class="tk" id="s11-k${i}" d="M${pl(i)} ${CH.y + 22}v16"/>`).join("")}<path ${p} class="tk" id="s11-rule" d="M${CH.x} ${CH.y + 38}H1800"/></svg>
${SUMS.map((v, i) => `<div class="bx" id="s11-s${i}" style="left:${bx(i)}px;top:${CH.y}px">${v}</div>`).join("")}
${SUMS.slice(0, -1).map((_, i) => `<div class="nb" id="s11-n${i}" style="left:${pl(i)}px;top:${CH.y - 76}px">${i + 2}</div>`).join("")}
<div class="tn" id="s11-tn">ONE TICK OF THE CHIP'S CLOCK: 0.25 ns</div>
<div class="nn" id="s11-nn">0.97 NUMBERS A TICK</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.drawPlate($(".plate-watch"), S, 1.3, { lbl: 0.7, lblSpan: 0.4 });
    tl.fromTo([$("#s11-hand"), $("#s11-ns"), $("#s11-slow")], { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.1 }, S + 0.8);
    // the gain
    const b0 = S + 0.25, b1 = w("more") - 0.05;
    [[0, b0, 0.8], [1, b1, 0.5]].forEach(([i, t, d]) => {
      k.fade($("#s11-bt" + i), t, 0.25);
      tl.fromTo($("#s11-b" + i), { scaleX: 0 }, { scaleX: 1, duration: d, ease: "power2.out" }, t + 0.05);
      k.fade($("#s11-bv" + i), t + d - 0.05, 0.25);
    });
    k.rise($("#s11-x2"), w("twice") - 0.1, { y: 14, dur: 0.5 });
    // the field, empty, and the chain
    tl.fromTo($("#s11-grid"), { opacity: 0 }, { opacity: 0.42, duration: 0.8, ease: "none" }, S + 0.3);
    k.fade($("#s11-ft"), w("but"), 0.4);
    tl.fromTo([$("#s11-tt"), $("#s11-tl")], { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w("it's"));
    const boxes = $$(".bx"), N = boxes.length;
    boxes.forEach((b, i) => {
      const t = w("now") - 0.15 + i * 0.09;
      tl.fromTo(b, { opacity: 0 }, { opacity: 0.32, duration: 0.25, ease: "none" }, t);
      if (i < N - 1) {
        k.draw([$("#s11-l" + i), $("#s11-p" + i)], t + 0.05, 0.3, 0.05);
        tl.fromTo($("#s11-n" + i), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, t + 0.05);
      }
    });
    k.draw([$("#s11-more")], w("stuck") + 0.2, 0.3, 0);
    // each sum waits for the one before
    const t0 = w("Each"), gap = 0.5;
    tl.fromTo(boxes[0], { opacity: 0.32 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: false }, t0);
    for (let i = 1; i < N; i++) {
      const t = t0 + i * gap, hot = [$("#s11-p" + (i - 1)), $("#s11-l" + (i - 1))];
      tl.fromTo(boxes[i], { opacity: 0.32 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: false }, t);
      tl.fromTo(boxes[i], { "--k": 0 }, { "--k": 1, duration: 0.08, ease: "none" }, t);
      tl.fromTo(boxes[i], { "--k": 1 }, { "--k": 0, duration: 0.2, ease: "none", immediateRender: false }, t + gap);
      tl.fromTo(hot, { "--k": 0 }, { "--k": 1, duration: 0.08, ease: "none" }, t - gap + 0.04);
      tl.fromTo(hot, { "--k": 1 }, { "--k": 0, duration: 0.2, ease: "none", immediateRender: false }, t + 0.05);
    }
    k.draw([$("#s11-rule")], w("so") - 0.1, 0.5, 0);
    k.draw($$(".tk").slice(0, N - 1), w("adds") - 0.2, 0.2, 0.8);
    k.fade($("#s11-tn"), w("adds") - 0.1, 0.35);
    k.fade($("#s11-nn"), w("per") - 0.15, 0.35);
    // the run: one clock for the hand, the readout, the field and the total
    const F = $("#s11-wv").dataset, TOTAL = 254.9, clock = { v: 0 };
    const cells = (a, b) => { let d = ""; for (let i = a; i < b; i++) d += `M${(+F.x + Math.floor(i / 16) * F.px).toFixed(1)} ${(+F.y + (i % 16) * F.py).toFixed(1)}h${F.cw}v${F.ch}h${-F.cw}z`; return d; };
    const show = () => {
      const ns = Math.max(0, Math.min(TOTAL, (S + clock.v - t0) * 60)), n = Math.floor((ns / TOTAL) * 1000 + 1e-6), a = (ns / 600) * 2 * Math.PI, r = 199;
      $("#s11-hand").setAttribute("transform", `rotate(${((a * 180) / Math.PI).toFixed(2)} ${F.cx} ${F.cy})`);
      $("#s11-arc").setAttribute("d", ns > 0 ? `M${F.cx} ${F.cy - r}A${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${(+F.cx + r * Math.sin(a)).toFixed(1)} ${(+F.cy - r * Math.cos(a)).toFixed(1)}` : "");
      $("#s11-nsv").textContent = String(Math.round(ns));
      $("#s11-fill").setAttribute("d", cells(0, n));
      $("#s11-now").setAttribute("d", n > 0 && n < 1000 ? cells(n - 1, n) : "");
      $("#s11-tt").textContent = ((n * (n + 1)) / 2).toLocaleString("en-US");
    };
    show();
    tl.fromTo(clock, { v: 0 }, { v: T, duration: T, ease: "none", lazy: false, onUpdate: show }, S);
  },
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("more"), vol: 0.1 },
      { name: "tick", at: ctx.word("Each"), vol: 0.22 },
      ...[1, 2, 3, 4, 5, 6, 7].map((i) => ({ name: "tick", at: ctx.word("Each") + i * 0.5, vol: 0.1 })),
      { name: "lock", at: ctx.word("Each") + 4.25, vol: 0.18 },
    ];
  },
};
