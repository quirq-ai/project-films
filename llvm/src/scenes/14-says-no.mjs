// 14 · Where the rule says no. The same loop with decimals (lab step 11). Each sum is rounded, so the
// order shows in the last digits: one sum is worked out exactly (lab/decimals.py) and the two answers
// are the C program's own (lab step 12). So the sixteen totals are off, and the chain of frame 11 is
// back. Same watch, same speed: 531.4 ns is 8.86 s of film, from "Decimals" almost to the end.

import { keyedCss, run } from "./_mount.mjs";
import { FLOATFILE, FLOATS, ROUND, TIMES } from "./_lab.mjs";
import { watchCss, watchHtml } from "./_watch.mjs";

const BX = 640, SCALE = 1.38; // the bars, to the scale of frame 11
const CH = { x: 640, y: 420, pitch: 134, w: 66, h: 50 }; // the chain of frame 11
const SUMS = [1]; // the first sums, in 32-bit arithmetic
for (let i = 2; i <= 8; i++) SUMS.push(Math.fround(SUMS[i - 2] + Math.fround(1 / i)));
let all = 0;
for (let i = 1; i <= 1000; i++) all = Math.fround(all + Math.fround(1 / i));
if (all.toFixed(7) !== FLOATS[0]) throw new Error("14: the running total");
const same = [...ROUND.exact].findIndex((c, i) => c !== ROUND.kept[i]), last = [...FLOATS[0]].findIndex((c, i) => c !== FLOATS[1][i]);
const R = 1236; // left edge of the right half
const times = (TIMES.decimal / TIMES.all).toFixed(1), rate = ((1000 * TIMES.tick) / TIMES.decimal).toFixed(2);

export default {
  id: "14",
  css: `${keyedCss("#s14")}${watchCss("#s14")}
#s14 .cf { position: absolute; left: 640px; top: 208px; width: 520px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 10px; background: var(--surface); padding: 14px 20px 14px; font: 400 25px/38px "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; color: var(--ink); }
#s14 .cf b { --k: 0; font-weight: 700; color: color-mix(in srgb, var(--link) calc(var(--k) * 100%), var(--ink)); }
#s14 .bxs { position: absolute; left: ${R}px; top: 208px; width: 564px; height: 206px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px 16px; }
#s14 .bxs i { border: 2.4px solid var(--ink); border-radius: 7px; background: var(--surface); display: grid; place-items: center; font: 600 25px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s14 .cap { position: absolute; font: 500 20px/26px "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--ink2); white-space: nowrap; }
#s14 .ar { position: absolute; left: ${R}px; font: 500 34px/46px "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s14 .ar span { color: var(--ink2); font-size: 20px; letter-spacing: .5px; margin-left: 24px; }
#s14 .ar u { text-decoration: none; color: var(--ink2); opacity: .7; }
#s14 .ar b, #s14 .an b { font-weight: inherit; color: var(--link); }
#s14 .an { position: absolute; left: ${BX}px; font: var(--display-w) 104px/96px var(--display); color: var(--ink); font-variant-numeric: lining-nums tabular-nums; white-space: nowrap; }
#s14 .an b { display: inline-block; }
#s14 .ch { fill: none; stroke: var(--ink); stroke-width: 2.4; }
#s14 .ch path { --k: 0; stroke-dasharray: 100 110; stroke: color-mix(in srgb, var(--link) calc(var(--k) * 100%), var(--ink)); }
#s14 .ch .no { stroke: var(--link); stroke-width: 7; }
#s14 .ch .rl { stroke: var(--ink2); stroke-width: 2; }
#s14 .bx { --k: 0; --hot: color-mix(in srgb, var(--link) calc(var(--k) * 100%), var(--ink)); position: absolute; width: ${CH.w}px; height: ${CH.h}px; margin: ${-CH.h / 2}px 0 0 ${-CH.w / 2}px; box-sizing: border-box; border: 2.4px solid var(--hot); border-radius: 8px; background: var(--surface); display: grid; place-items: center; font: 600 22px/1 "JetBrains Mono", monospace; color: var(--hot); }
#s14 .nb { position: absolute; width: 60px; margin-left: -30px; text-align: center; font: 500 22px/30px "JetBrains Mono", monospace; color: var(--ink); }
#s14 .bar { position: absolute; left: ${BX}px; height: 20px; background: var(--ink2); transform-origin: 0 50%; }
#s14 .bar.b { background: var(--link); }
#s14 .bt { position: absolute; left: ${BX}px; font: 500 20px/24px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s14 .bv { position: absolute; font: 600 22px/24px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s14 .x2 { position: absolute; left: 1584px; top: 204px; font: var(--display-w) 96px/96px var(--display); color: var(--link); font-variant-numeric: lining-nums; white-space: nowrap; }
#s14 .x2 span { display: block; font: 500 19px/22px "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); }
#s14 .tn { position: absolute; left: ${CH.x}px; top: 466px; font: 500 19px/22px "JetBrains Mono", monospace; letter-spacing: .5px; color: var(--ink2); white-space: nowrap; }
#s14 .nn { position: absolute; right: 120px; top: 466px; font: 600 20px/22px "JetBrains Mono", monospace; letter-spacing: .5px; color: var(--link); white-space: nowrap; }
#s14 .fl { position: absolute; right: 120px; top: 854px; font: 400 17.5px/24px "JetBrains Mono", monospace; color: var(--muted); white-space: nowrap; }
#s14 .tt { font-size: 62px; line-height: 70px; }
#s14 .tl { margin-top: -8px; }
`,
  html(ctx) {
    const p = `pathLength="100"`, bx = (i) => CH.x + CH.w / 2 + i * CH.pitch, pl = (i) => bx(i) + CH.pitch / 2, N = SUMS.length;
    const links = SUMS.slice(0, -1).map((_, i) => `<path ${p} id="s14-l${i}" d="M${bx(i) + CH.w / 2 + 3} ${CH.y}H${pl(i) - 17}M${pl(i) + 17} ${CH.y}H${bx(i + 1) - CH.w / 2 - 4}M${bx(i + 1) - CH.w / 2 - 13} ${CH.y - 6}L${bx(i + 1) - CH.w / 2 - 4} ${CH.y}L${bx(i + 1) - CH.w / 2 - 13} ${CH.y + 6}"/><path ${p} id="s14-p${i}" d="M${pl(i) - 16} ${CH.y}a16 16 0 1 1 32 0a16 16 0 1 1 -32 0M${pl(i) - 8} ${CH.y}h16M${pl(i)} ${CH.y - 8}v16M${pl(i)} ${CH.y - 34}v14"/>`).join("");
    const file = FLOATFILE.map((l) => ctx.esc(l).replace(/\bfloat\b/g, "<b>float</b>")).join("\n");
    const tail = (t, n, tag) => `${t.slice(0, n)}<${tag}>${t.slice(n)}</${tag}>`;
    const rows = [["  " + ROUND.a, "the first 99"], ["+ " + ROUND.b, "1/100"], ["  " + tail(ROUND.exact, same, "u"), "the exact sum"], ["  " + tail(ROUND.kept, same, "b"), "what 32 bits can keep"]];
    const TOT = Array.from({ length: 16 }, (_, r) => 30256 + 62 * (r + 1));
    return `${ctx.fig(11, run("-O2, float"))}
${watchHtml(ctx, "s14", { marks: [{ ns: TIMES.all, text: "42", side: "r" }, { ns: TIMES.twelve, text: "255", side: "r" }], field: "1/1, 1/2, 1/3 ... 1/1,000, ONE AT A TIME" })}
<div class="cf" id="s14-cf">${file}</div>
<div class="bxs" id="s14-bxs">${TOT.map((t) => `<i>${t.toLocaleString("en-US")}</i>`).join("")}</div>
<div class="cap" id="s14-c0" style="left:${R}px;top:430px">SIXTEEN TOTALS<span id="s14-c1">: NOT ALLOWED HERE</span></div>
<div id="s14-r"><div class="cap" style="left:${R}px;top:208px">SUM 100 OF THE 1,000</div>${rows.map((r, i) => `<div class="ar" id="s14-ar${i}" style="top:${240 + i * 48 + (i > 1 ? 12 : 0)}px">${r[0]}<span>${r[1]}</span></div>`).join("")}</div>
<div id="s14-a">${["FIRST TO LAST", "LAST TO FIRST"].map((t, i) => `<div class="cap" id="s14-ac${i}" style="left:${BX}px;top:${208 + i * 130}px">${t}</div><div class="an" id="s14-an${i}" data-layout-allow-overlap style="top:${232 + i * 130}px">${tail(FLOATS[i], last, "b")}</div>`).join("")}</div>
<div class="bt" id="s14-bt0" style="top:208px">whole numbers, sixteen totals</div><div class="bar" id="s14-b0" style="top:236px;width:${(TIMES.all * SCALE).toFixed(1)}px"></div><div class="bv" id="s14-bv0" style="top:234px;left:${(BX + TIMES.all * SCALE + 12).toFixed(0)}px">${Math.round(TIMES.all)} ns</div>
<div class="bt" id="s14-bt1" style="top:270px">decimals, one total</div><div class="bar b" id="s14-b1" style="top:298px;width:${(TIMES.decimal * SCALE).toFixed(1)}px"></div><div class="bv" id="s14-bv1" style="top:296px;left:${(BX + TIMES.decimal * SCALE + 12).toFixed(0)}px">${Math.round(TIMES.decimal)} ns</div>
<div class="x2" id="s14-x2">${times}<span>TIMES AS LONG</span></div>
<svg class="wv ch" viewBox="0 0 1920 1080"><path ${p} class="no" id="s14-no0" d="M${R - 10} 418L${R + 574} 204"/><path ${p} class="no" id="s14-no1" d="M${R - 10} 204L${R + 574} 418"/><path ${p} class="rl" id="s14-rl" d="M${R} 340H${R + 290}"/>${links}<path ${p} id="s14-more" d="M${bx(N - 1) + CH.w / 2 + 3} ${CH.y}h52"/></svg>
${SUMS.map((v, i) => `<div class="bx" id="s14-s${i}" style="left:${bx(i)}px;top:${CH.y}px">${v.toFixed(2)}</div>`).join("")}
${SUMS.slice(0, -1).map((_, i) => `<div class="nb" id="s14-n${i}" style="left:${pl(i)}px;top:${CH.y - 68}px">1/${i + 2}</div>`).join("")}
<div class="tn" id="s14-tn">A DECIMAL SUM TAKES ABOUT TWO TICKS</div>
<div class="nn" id="s14-nn">${rate} NUMBERS A TICK</div>
<div class="fl" id="s14-fl">TOLD ANY ORDER WILL DO: ${Math.round(TIMES.free)} ns, LAST DIGITS MAY DIFFER</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const out = (els, at, dur = 0.22) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the same watch, with the two earlier times left on it, and the field empty again
    tl.set(Array.from(el.querySelectorAll(".plate-watch path,.plate-watch rect,.plate-watch circle,.plate-watch line")), { strokeDashoffset: 0 }, S);
    tl.fromTo([$("#s14-pw"), $("#s14-hand"), $("#s14-ns"), $("#s14-slow"), $("#s14-mk0"), $("#s14-mt0"), $("#s14-mk1"), $("#s14-mt1")], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S);
    tl.fromTo($("#s14-grid"), { opacity: 0 }, { opacity: 0.42, duration: 0.6, ease: "none" }, S + 0.1);
    k.fade($("#s14-ft"), w("Decimals") - 0.1, 0.4);
    tl.fromTo([$("#s14-tt"), $("#s14-tl")], { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w("Decimals") - 0.1);
    // no
    k.rise($("#s14-cf"), S + 0.15, { y: 18, dur: 0.5 });
    k.rise($("#s14-bxs"), S + 0.3, { y: 18, dur: 0.5 });
    k.draw([$("#s14-no0"), $("#s14-no1")], w("no") - 0.12, 0.28, 0.28);
    k.rise($("#s14-c0"), S + 0.55, { y: 8, dur: 0.35 });
    k.fade($("#s14-c1"), w("also") - 0.2, 0.25); // early enough to be read before the boxes go
    tl.fromTo($("#s14-bxs"), { filter: "opacity(1)" }, { filter: "opacity(0.45)", duration: 0.3, ease: "none" }, w("no"));
    // rounded at every sum
    const a0 = w("Decimals"), r0 = a0 + 0.62;
    out([$("#s14-bxs"), $("#s14-c0"), $("#s14-no0"), $("#s14-no1")], a0 + 0.38);
    tl.fromTo($$(".cf b"), { "--k": 0 }, { "--k": 1, duration: 0.2, ease: "none", stagger: 0.07 }, a0);
    tl.fromTo($("#s14-r"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, r0);
    [r0 + 0.05, r0 + 0.22, w("rounded") + 0.1, w("every") - 0.1].forEach((t, i) => tl.fromTo($("#s14-ar" + i), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.28, ease: "power2.out" }, t));
    k.draw([$("#s14-rl")], r0 + 0.4, 0.25, 0);
    // another order, another answer: in the place of the file, beside the sum that explains it
    const b0 = w("so") + 0.05;
    out($("#s14-cf"), b0);
    [w("another") + 0.05, w("order") - 0.1].forEach((t, i) => { // after the file has gone
      k.fade($("#s14-ac" + i), t, 0.25);
      k.rise($("#s14-an" + i), t + 0.05, { y: 14, dur: 0.4 });
    });
    tl.fromTo($$(".an b"), { scale: 1, transformOrigin: "50% 60%" }, { scale: 1.16, duration: 0.2, ease: "power2.out", yoyo: true, repeat: 1, stagger: 0.1 }, w("answer") - 0.05);
    // back to the line
    const c0 = w("They") - 0.1;
    out([$("#s14-r"), $("#s14-rl"), ...$$("#s14-a > div")], c0);
    const boxes = $$(".bx"), N = boxes.length;
    boxes.forEach((b, i) => {
      const t = c0 + 0.15 + i * 0.05;
      tl.fromTo(b, { opacity: 0 }, { opacity: 0.32, duration: 0.2, ease: "none" }, t);
      if (i < N - 1) {
        k.draw([$("#s14-l" + i), $("#s14-p" + i)], t + 0.03, 0.25, 0.04);
        tl.fromTo($("#s14-n" + i), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, t + 0.03);
      }
    });
    k.draw([$("#s14-more")], c0 + 0.6, 0.25, 0);
    const t0 = w("waiting") - 0.1, gap = 0.36;
    tl.fromTo(boxes[0], { opacity: 0.32 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: false }, t0);
    for (let i = 1; i < N; i++) {
      const t = t0 + i * gap, hot = [$("#s14-p" + (i - 1)), $("#s14-l" + (i - 1))];
      tl.fromTo(boxes[i], { opacity: 0.32 }, { opacity: 1, duration: 0.1, ease: "none", immediateRender: false }, t);
      tl.fromTo(boxes[i], { "--k": 0 }, { "--k": 1, duration: 0.07, ease: "none" }, t);
      tl.fromTo(boxes[i], { "--k": 1 }, { "--k": 0, duration: 0.18, ease: "none", immediateRender: false }, t + gap);
      tl.fromTo(hot, { "--k": 0 }, { "--k": 1, duration: 0.07, ease: "none" }, t - gap + 0.03);
      tl.fromTo(hot, { "--k": 1 }, { "--k": 0, duration: 0.18, ease: "none", immediateRender: false }, t + 0.04);
    }
    k.fade($("#s14-tn"), w("line") - 0.1, 0.35);
    // the two bars; the second grows with the hand
    [$("#s14-bt0"), $("#s14-b0"), $("#s14-bv0")].forEach((e, i) => k.fade(e, c0 + 0.2 + i * 0.06, 0.25));
    [$("#s14-bt1"), $("#s14-b1")].forEach((e, i) => k.fade(e, c0 + 0.35 + i * 0.06, 0.25));
    k.rise($("#s14-x2"), w("twelve") - 0.1, { y: 14, dur: 0.5 });
    // the run, at the same speed as before: 531.4 ns
    const F = $("#s14-wv").dataset, TOTAL = 531.4, clock = { v: 0 }, b1 = $("#s14-b1"), f32 = Math.fround, run0 = a0, sums = [0];
    for (let i = 1; i <= 1000; i++) sums.push(f32(sums[i - 1] + f32(1 / i)));
    const end = run0 + TOTAL / 60;
    k.fade($("#s14-bv1"), end - 0.02, 0.2);
    k.fade($("#s14-nn"), end + 0.1, 0.3);
    k.fade($("#s14-fl"), w("take") - 0.1, 0.4);
    const cells = (a, b) => { let d = ""; for (let i = a; i < b; i++) d += `M${(+F.x + Math.floor(i / 16) * F.px).toFixed(1)} ${(+F.y + (i % 16) * F.py).toFixed(1)}h${F.cw}v${F.ch}h${-F.cw}z`; return d; };
    const show = () => {
      const ns = Math.max(0, Math.min(TOTAL, (S + clock.v - run0) * 60)), n = Math.floor((ns / TOTAL) * 1000 + 1e-6), a = (ns / 600) * 2 * Math.PI, r = 199;
      $("#s14-hand").setAttribute("transform", `rotate(${((a * 180) / Math.PI).toFixed(2)} ${F.cx} ${F.cy})`);
      $("#s14-arc").setAttribute("d", ns > 0 ? `M${F.cx} ${F.cy - r}A${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${(+F.cx + r * Math.sin(a)).toFixed(1)} ${(+F.cy - r * Math.cos(a)).toFixed(1)}` : "");
      $("#s14-nsv").textContent = String(Math.round(ns));
      $("#s14-fill").setAttribute("d", cells(0, n));
      $("#s14-now").setAttribute("d", n > 0 && n < 1000 ? cells(n - 1, n) : "");
      $("#s14-tt").textContent = n ? sums[n].toFixed(7) : "0";
      b1.style.transform = `scaleX(${(ns / TOTAL).toFixed(4)})`;
    };
    show();
    tl.fromTo(clock, { v: 0 }, { v: T, duration: T, ease: "none", lazy: false, onUpdate: show }, S);
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("no"), vol: 0.22 },
      { name: "tick", at: ctx.word("Decimals"), vol: 0.22 },
      { name: "pencil", at: ctx.word("rounded"), vol: 0.14 },
      { name: "page", at: ctx.word("They") - 0.1, vol: 0.14 },
      ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ name: "tick", at: ctx.word("waiting") - 0.1 + i * 0.36, vol: 0.09 })),
      { name: "lock", at: ctx.word("Decimals") + 8.86, vol: 0.2 },
    ];
  },
};
