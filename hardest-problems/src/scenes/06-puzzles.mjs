// 06 · The famous puzzles. The map's west coast first. Then seven walks (FIG. 4): triple and add
// one, halve, sixteen steps, down to one (lab step 1). Under it the primes up to 100 on a rule,
// with an arc over every two that stand two apart. The names come after the puzzles.
import { RULE, WALK, X, Y } from "../../assets/plates/src/climb-geo.mjs";
import { PL, mapCss, mapHtml, view, withMap } from "./_map.mjs";
import { typeCss } from "./_type.mjs";

const sx = (x) => PL.x + x * PL.s, sy = (y) => PL.y + y * PL.s;
export default {
  id: "06",
  css: `${mapCss("#s06")}${typeCss("#s06")}
#s06 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s06 .plate-climb .K { color: var(--ink); }
#s06 .plate-climb .K-shade, #s06 .plate-climb .K-light { color: var(--ink2); }
#s06 .plate-climb .K-ghost { color: var(--ink2); opacity: 0.34; }
#s06 .plate-climb .K-arcs { color: var(--link); }
#s06 .plate-climb .K-num text[data-dip] { stroke: var(--bg); stroke-width: 9px; stroke-linejoin: round; paint-order: stroke; stroke-dasharray: none; }
#s06 .walker { fill: var(--link); stroke: var(--bg); stroke-width: 3; }
#s06 .ov .goal { stroke: var(--link); stroke-width: 4; }
#s06 .r { left: 1352px; font-size: 54px; }
#s06 .r i { font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); margin-right: 16px; }
#s06 .nm { left: 1352px; font-size: 46px; }
#s06 .st { left: 1354px; }
#s06 .st sup { font-size: 0.72em; line-height: 0; }
#s06 .gb { left: 1354px; top: 842px; font-size: 27px; }
`,
  html(ctx) {
    const v = { full: view(800, 467, 960, 534, 1), west: view(250, 467, 960, 536, 1.66) };
    return `${mapHtml(ctx, "06", { views: v })}
${ctx.fig(4, "LOCAL RUN · TWO PUZZLES, TRIED ON SEVEN")}
<div class="pw" id="s06-pw">${ctx.plate("climb")}</div>
<svg class="ov" viewBox="0 0 1920 1080"><circle class="goal" id="s06-goal" pathLength="100" cx="${sx(X(16)) + 31}" cy="${sy(Y(1)) - 14}" r="39"/><circle class="walker" id="s06-walk" data-x="${WALK.map((_, i) => (sx(X(i))).toFixed(1)).join(" ")}" data-y="${WALK.map((n) => sy(Y(n)).toFixed(1)).join(" ")}" cx="0" cy="0" r="11"/></svg>
<div class="dis r" id="s06-odd" style="top:262px"><i>odd</i>× 3, + 1</div>
<div class="dis r" id="s06-even" style="top:336px"><i>even</i>÷ 2</div>
<div class="dis nm" id="s06-n1" style="top:470px">the Collatz conjecture</div>
<div class="lab sm st" id="s06-s1" style="top:530px">TRIED UP TO 2<sup>71</sup> · NO PROOF</div>
<div class="dis nm" id="s06-n2" style="top:738px">the twin prime conjecture</div>
<div class="lab sm st" id="s06-s2" style="top:798px">58,980 BELOW TEN MILLION · NO PROOF</div>
<div class="it gb" id="s06-gb">beside it, Goldbach: 10 = 3 + 7</div>`;
  },
  motion: withMap(function (tl, S, T, k, seg, el, M) {
    const { $, $$ } = M, w = (x, n) => k.word(seg, x, n);
    const pop = (els, at, dur = 0.35) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    // where we are on the map
    M.chart(S, 1.1);
    const marks = ["collatz", "twin", "ns", "ym", "hodge", "bsd", "langlands", "abc", "riemann", "pnp"];
    marks.forEach((m, i) => M.mark(m, S + 0.25 + i * 0.05));
    M.view(M.v.full, M.v.west, S + 0.7, 2.6, "power2.inOut");
    M.beat("collatz", w("puzzles"), 1.7);
    M.beat("twin", w("anyone"), 1.7);
    const out = w("Take") - 0.35;
    tl.fromTo($(".mapw"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, out);
    // seven walks
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, out + 0.2);
    k.draw($$(".K-base line"), out - 0.05, 0.5, 0);
    k.draw($$(".plate-climb .L-con path"), out, 0.5, 0.3);
    k.draw($$(".K-ghost path"), out + 0.1, 1.0, 0, "power1.out");
    // the second puzzle's line waits under it
    k.draw($$(".K-rule line"), out + 0.3, 0.7, 0);
    k.draw($$(".K-ticks path"), out + 0.5, 0.6, 0.4);
    const num = $$(".K-num text"), ridge = $$(".K-ridge path"), shade = $$(".K-shade path"), light = $$(".K-light path");
    const wk = $("#s06-walk"), xs = wk.dataset.x.split(" ").map(Number), ys = wk.dataset.y.split(" ").map(Number);
    pop(num[0], w("seven:") - 0.1, 0.3);
    tl.fromTo(wk, { opacity: 0, x: xs[0], y: ys[0], scale: 0.3, transformOrigin: "50% 50%" }, { opacity: 1, x: xs[0], y: ys[0], scale: 1, duration: 0.35, ease: "back.out(2)" }, w("seven:") - 0.05);
    const t2 = w("half") - 0.35, run = w("Does") - 0.45, end = w("one?", 1);
    const at = (i) => (i === 0 ? w("triple") : i === 1 ? t2 : run + ((i - 2) * (end - run)) / 14);
    const dur = (i) => (i === 0 ? 1.1 : i === 1 ? 0.6 : (end - run) / 14);
    for (let i = 0; i < 16; i++) {
      tl.fromTo(wk, { x: xs[i], y: ys[i] }, { x: xs[i + 1], y: ys[i + 1], duration: dur(i), ease: i < 2 ? "power1.inOut" : "none", immediateRender: false }, at(i));
      k.draw([ridge[i]], at(i), dur(i), 0, i < 2 ? "power1.inOut" : "none");
      pop(num[i + 1], at(i) + dur(i) * 0.8, 0.2);
    }
    [...light, ...shade].forEach((e) => { const i = +e.dataset.i; k.draw([e], at(i) + dur(i) * 0.55, 0.6, 0, "power1.out"); });
    k.rise($("#s06-odd"), w("triple") - 0.1, { y: 14, dur: 0.45 });
    k.rise($("#s06-even"), w("cut") - 0.1, { y: 14, dur: 0.45 });
    k.draw([$("#s06-goal")], end, 0.5, 0);
    k.rise($("#s06-n1"), end + 0.15, { y: 12, dur: 0.45 });
    pop($("#s06-s1"), end + 0.4);
    // two apart
    const p = w("primes");
    tl.fromTo($$(".K-rule, .K-ticks"), { opacity: 0.4 }, { opacity: 1, duration: 0.35, ease: "none" }, p - 0.2);
    k.draw($$(".K-arcs path"), w("two"), 0.35, 0.6);
    pop($$(".K-rnum text"), w("two") + 0.3, 0.3);
    k.rise($("#s06-n2"), w("apart") + 0.05, { y: 12, dur: 0.45 });
    pop($("#s06-s2"), w("ever") - 0.1);
    pop($("#s06-gb"), w("ever") + 0.2);
  }),
  sfx(ctx) {
    const run = ctx.word("Does") - 0.45, end = ctx.word("one?", 1);
    return [{ name: "tick", at: ctx.word("seven:"), vol: 0.14 }, { name: "pencil", at: ctx.word("triple"), vol: 0.12 }, ...[2, 5, 8, 11, 14].map((i) => ({ name: "tick", at: run + (i * (end - run)) / 14, vol: 0.06 })), { name: "bell", at: end, vol: 0.12 }];
  },
};
