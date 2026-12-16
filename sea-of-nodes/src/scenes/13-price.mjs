// 13 · The same four lines, compiled twice (lab/out.txt, steps 2 and 3). The typed code stands
// in the middle. To its left V8's lines for decimals, as in FIG. 1: the ribbons cross. To its
// right V8's lines for whole numbers: they don't, the multiply is on top again.

import { act, worldCss } from "./_world.mjs";
import { DECIMALS, WHOLE, card, codeBox, codeCss, listBox, ribbon, rowY } from "./_code.mjs";

const o = { y: 338, f: 23, lh: 41, py: 14, px: 24, bar: 44 };
const L = card({ ...o, x: 110, w: 520 }), C = card({ ...o, x: 752, w: 416 }), R = card({ ...o, x: 1290, w: 520 });
const h = o.lh - 8, Y0 = 874, Y1 = 1790, yr = (y) => Y0 + ((y - 2015.53) / (2026.96 - 2015.53)) * (Y1 - Y0); // 13 July 2015 to today

export default {
  id: "13",
  css: `${worldCss("#s13")}${codeCss("#s13")}
#s13 .yrs { position: absolute; left: 0; top: 0; width: 1920px; height: 320px; overflow: visible; stroke: var(--ink); stroke-linecap: round; fill: none; }
#s13 .yrs .yt { stroke-width: 1.6; opacity: .5; }
#s13 .yrs .yl { stroke-width: 5; stroke-dasharray: 100 110; }
#s13 .yy { position: absolute; top: 283px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 1.4px; color: var(--ink2); white-space: nowrap; }
#s13 .ten { position: absolute; left: ${Y0}px; width: ${Y1 - Y0}px; top: 212px; text-align: center; font: italic var(--serif-w) 36px/1 var(--serif); color: var(--ink); }
#s13 .rule i { position: absolute; left: ${R.px}px; height: 2px; background: var(--line); }
#s13 .rule { position: absolute; left: ${R.x}px; top: 0; width: ${R.w}px; }
#s13 .sm { left: 120px; top: 786px; }
#s13 .sm b { font-weight: 600; color: var(--ink); }`,
  html(ctx) {
    const years = Array.from({ length: 11 }, (_, i) => 2016 + i);
    return `${ctx.fig(11, "LOCAL RUN · V8 13.6 IN NODE 24.21 · THE SAME FOUR LINES, TWICE")}
<div class="hd" id="s13-hd">Now the price</div>
<svg class="yrs" viewBox="0 0 1920 320"><path class="yt" d="M${Y0} 264H${Y1}M${Y0} 254V274${years.map((y) => `M${yr(y).toFixed(1)} 259V269`).join("")}"/><path class="yl" id="s13-yl" pathLength="100" d="M${Y0} 264H${Y1}"/></svg>
<div class="yy" style="left:${Y0 - 4}px">TURBOFAN, JULY 2015</div><div class="yy" style="right:${1920 - Y1 - 4}px">DEC 2026, CHROME 159</div>
<div class="ten" id="s13-ten">a sea of nodes, for over ten years</div>
${ribbon("s13-lm", "mul", [L.x + L.w, rowY(L, 5)], [C.x, rowY(C, 1)], h)}
${ribbon("s13-lt", "test", [L.x + L.w, rowY(L, 0)], [C.x, rowY(C, 2)], h)}
${ribbon("s13-rm", "mul", [C.x + C.w, rowY(C, 1)], [R.x, rowY(R, 0)], h)}
${ribbon("s13-rt", "test", [C.x + C.w, rowY(C, 2)], [R.x, rowY(R, 3)], h)}
${listBox("s13L", L, "FOR DECIMALS", DECIMALS, { right: "FIG. 1" })}
${codeBox("s13", C)}
${listBox("s13R", R, "FOR WHOLE NUMBERS", WHOLE)}
<div class="rule" id="s13-rule">${WHOLE.map(([s], i) => `<i style="top:${rowY(R, i)}px;width:${s.length * R.f * 0.6}px"></i>`).join("")}</div>
<div class="sm" id="s13-sm">FOR DECIMALS V8 FIRST CHECKS THAT x AND y ARE NUMBERS.<br>THE CHECKS KEEP THEIR PLACE. THE MULTIPLY <b>FLOATS</b>.</div>`;
  },
  motion: act((tl, S, T, k, seg, el, h) => {
    const { $, w } = h;
    const pale = 0.3, row = (p, i) => $(`#${p}-v${i} > span`);
    k.rise($("#s13-hd"), S + 0.02, { y: 14, dur: 0.45 });
    k.rise([$("#s13-code"), $("#s13L-list"), $("#s13R-list")], S + 0.05, { y: 16, dur: 0.5, stagger: 0.1 });
    k.fade($("#s13-rule"), S + 0.45, 0.4);
    for (let i = 1; i <= 8; i++) tl.fromTo(row("s13L", i), { opacity: 0 }, { opacity: pale, duration: 0.3, ease: "none" }, S + 0.35 + i * 0.04);
    for (let i = 1; i <= 9; i++) tl.fromTo(row("s13R", i), { opacity: 0 }, { opacity: pale, duration: 0.25, ease: "none" }, w("give") - 0.05 + i * 0.07);
    h.to([$("#s13-rule")], w("give") - 0.1, 1, 0, 0.5);
    // ten years
    k.draw([$("#s13-yl")], w("worked") - 0.1, w("years") + 0.3 - w("worked"), 0, "power1.inOut");
    k.rise($("#s13-ten"), w("way") - 0.1, { y: 10, dur: 0.45 });
    // the order at the start was V8's own
    const a = w("order") - 0.1;
    h.strip("#s13-cs-test", a, 0.35);
    h.ribbon("#s13-lt", a + 0.2, 0.5, true);
    h.strip("#s13L-vs-test", a + 0.55, 0.35);
    h.to([row("s13L", 1)], a + 0.55, pale, 1, 0.3);
    k.rise($("#s13L-tg-test"), a + 0.65, { y: 8, dur: 0.35 });
    const m = w("start") - 0.1;
    h.strip("#s13-cs-mul", m, 0.35);
    h.ribbon("#s13-lm", m + 0.2, 0.5, true);
    h.strip("#s13L-vs-mul", m + 0.55, 0.35);
    h.to([row("s13L", 6)], m + 0.55, pale, 1, 0.3);
    k.rise($("#s13L-tg-mul"), m + 0.65, { y: 8, dur: 0.35 });
    k.rise($("#s13-sm"), w("was") - 0.05, { y: 10, dur: 0.4 });
    // whole numbers: the multiply is back on top
    const t = w("numbers") - 0.05;
    h.ribbon("#s13-rt", t, 0.5);
    h.strip("#s13R-vs-test", t + 0.4, 0.35);
    h.to([row("s13R", 4)], t + 0.4, pale, 1, 0.3);
    k.rise($("#s13R-tg-test"), t + 0.5, { y: 8, dur: 0.35 });
    const g = w("multiply") - 0.05;
    h.ribbon("#s13-rm", g, 0.6);
    h.strip("#s13R-vs-mul", g + 0.45, 0.35);
    h.to([row("s13R", 1)], g + 0.45, pale, 1, 0.3);
    k.rise($("#s13R-tg-mul"), g + 0.6, { y: 8, dur: 0.35 });
    k.counter(w("top") - 0.05, "THE MULTIPLY IS STEP", 1, 0.4);
  }),
  sfx: (ctx) => [{ name: "keys", at: ctx.word("give"), vol: 0.14 }, { name: "tick", at: ctx.word("top"), vol: 0.26 }],
};
