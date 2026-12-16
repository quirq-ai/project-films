// 01 · The question, on the map. The chart of mathematics draws on behind it, then ten marks
// arrive, all alike: ten open problems, and nothing yet to tell them apart. Each gets a count of
// nothing. Then one small sum.
import { MARKS, ORDER, PL, mapCss, mapHtml, withMap } from "./_map.mjs";
import { typeCss } from "./_type.mjs";

export default {
  id: "01",
  css: `${mapCss("#s01")}${typeCss("#s01")}
#s01 .ask { position: absolute; left: 0; right: 0; top: 372px; text-align: center; font: var(--display-w) 124px/1.1 var(--display); color: var(--ink); }
#s01 .ask span { display: inline-block; text-shadow: 0 0 26px var(--bg), 0 0 14px var(--bg), 0 0 6px var(--bg); }
#s01 .zero { position: absolute; padding: 9px 8px; margin: -9px -8px; border-radius: 8px; background: color-mix(in oklab, var(--bg) 90%, transparent); font: 600 26px/1 "JetBrains Mono", monospace; color: var(--link); }
#s01 .when { left: 120px; top: 164px; }
#s01 .sum { position: absolute; left: 0; right: 0; top: 398px; text-align: center; font: var(--display-w) 250px/1 var(--display); color: var(--ink); }
#s01 .sum span { display: inline-block; padding: 0 20px; }
`,
  html(ctx) {
    const words = (l) => l.split(" ").map((x) => `<span class="wd">${x}</span>`).join(" ");
    const zeros = ORDER.map((k) => `<span class="zero" id="s01-z-${k}" style="left:${(PL.x + MARKS[k].x * 0.9 + 32).toFixed(0)}px;top:${(PL.y + MARKS[k].y * 0.9 - 13).toFixed(0)}px">0</span>`).join("");
    return `<div id="s01-sheet" style="position:absolute;inset:0">${mapHtml(ctx, "01", {})}${zeros}</div>
<div class="ask" id="s01-ask">${words("Which unsolved problem")}<br>${words("would change mathematics the most?")}</div>
<div class="lab when" id="s01-when">TEN OPEN PROBLEMS · AUGUST 2026</div>
<div class="sum" id="s01-sum"><span class="n">1</span><span class="n">÷</span><span class="n ac">7</span></div>`;
  },
  motion: withMap(function (tl, S, T, k, seg, el, M) {
    const { $, $$ } = M, w = (x, n) => k.word(seg, x, n);
    const order = ["collatz", "hodge", "twin", "bsd", "abc", "riemann", "langlands", "ns", "ym", "pnp"];
    M.chart(S, 3.2, false);
    tl.fromTo($(".mapw"), { opacity: 0.42 }, { opacity: 1, duration: 0.8, ease: "none" }, w("2026,") - 0.2);
    // the question, word by word with the voice
    const said = ["Which", "unsolved", "problem", "would", "change", "mathematics", "the", "most?"].map((x) => w(x));
    $$(".wd").forEach((s, i) => k.rise(s, i === 0 ? S + 0.12 : Math.max(S + 0.3, said[i] - (i < 6 ? 0.28 : 0.55)), { y: 22, dur: 0.45 }));
    tl.fromTo($("#s01-ask"), { opacity: 1, y: 0 }, { opacity: 0, y: -26, duration: 0.5, ease: "power2.in" }, w("2026,") - 0.2);
    // ten marks, all alike
    const t0 = w("2026,") + 0.25, t1 = w("open.") - 0.1;
    order.forEach((key, i) => M.mark(key, t0 + ((t1 - t0) * i) / 9));
    tl.fromTo($("#s01-when"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w("August"));
    // nothing to count yet
    const c0 = w("something") - 0.2;
    order.forEach((key, i) => k.pop($(`#s01-z-${key}`), c0 + i * 0.07, { from: 0.3, dur: 0.35 }));
    tl.fromTo($("#s01-when"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("Start") - 0.1);
    tl.fromTo($("#s01-sheet"), { opacity: 1 }, { opacity: 0.13, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w("Start") - 0.1);
    const n = $$("#s01-sum .n");
    // the mark in the middle makes room for the sum
    tl.fromTo([$(".M-riemann"), $("#s01-z-riemann")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("Start") - 0.1);
    k.rise(n[2], w("divide") - 0.5, { y: 26, dur: 0.5 });
    k.rise(n[0], w("one") - 0.15, { y: 26, dur: 0.45 });
    k.rise(n[1], w("by") - 0.1, { y: 26, dur: 0.4 });
  }),
  sfx(ctx) {
    const t0 = ctx.word("2026,") + 0.25, t1 = ctx.word("open.") - 0.1;
    return [{ name: "pencil", at: 0.2, vol: 0.16 }, ...Array.from({ length: 10 }, (_, i) => ({ name: "tick", at: t0 + ((t1 - t0) * i) / 9, vol: 0.07 })), { name: "keys", at: ctx.word("something"), vol: 0.1 }];
  },
};
