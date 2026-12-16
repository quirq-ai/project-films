// 11 · Eight hundred ifs. The map moves over to make room. Hooley's own dot arrives first. Every
// whole number is built from primes, so 811 dots land around one mark (FIG. 9), next to the 191
// of the other eight. Same label as frame 07: what was counted, and that it is a floor.
import { mapCss, mapHtml, view, withMap, SEVEN } from "./_map.mjs";
import { typeCss } from "./_type.mjs";

export const LEFT = view(800, 467, 797, 530, 0.92); // the map beside a column, in 11 and 13
const X = 1262, row = (n, list, y) => `<div class="fac" style="top:${y}px"><b>${n}</b><em>=</em>${list.map((p) => `<i>${p}</i>`).join("<em>×</em>")}</div>`;
const hatch = (w) => { let d = "", out = ""; for (let x = -30, i = 0; x < w; x += 8, i++) { const a = Math.max(0, x), b = Math.min(w, x + 30); d += `M${a} ${(34 - (a - x) * (34 / 30)).toFixed(1)}L${b} ${(34 - (b - x) * (34 / 30)).toFixed(1)}`; if (i % 16 === 15 || x + 8 >= w) { out += `<path class="thin" pathLength="100" d="${d}"/>`; d = ""; } } return out; };
const bar = (id, y, n) => { const w = (n / 811) * 548; return `<g id="${id}" transform="translate(${X} ${y})"><rect pathLength="100" x="0" y="0" width="${w.toFixed(1)}" height="34"/><g class="ht">${hatch(w)}</g></g>`; };
export default {
  id: "11",
  css: `${mapCss("#s11", { right: [1180, 1244] })}${typeCss("#s11")}
#s11 .nm { left: ${X - 2}px; top: 214px; font-size: 55px; }
#s11 .fac { position: absolute; left: ${X}px; display: flex; align-items: center; gap: 12px; }
#s11 .fac b { width: 118px; font: normal var(--display-w) 64px/1 var(--display); color: var(--ink); text-align: right; }
#s11 .fac em { font: normal var(--display-w) 40px/1 var(--display); color: var(--ink2); }
#s11 .fac i { min-width: 58px; height: 58px; padding: 0 10px; border: 3px solid var(--link); background: var(--bg); font: normal var(--display-w) 46px/51px var(--display); color: var(--link); text-align: center; }
#s11 .big { left: ${X - 10}px; top: 282px; font-size: 214px; }
#s11 .wt { left: 1560px; top: 372px; font-size: 38px; color: var(--ink); }
#s11 .how { left: ${X}px; top: 506px; }
#s11 .sub { left: ${X}px; top: 580px; font-size: 31px; }
#s11 .sub b { font-weight: 500; color: var(--ink); }
#s11 .bl { left: ${X}px; font-size: 27px; }
#s11 .x4 { left: 1416px; top: 752px; font-size: 62px; color: var(--link); }
`,
  html(ctx) {
    const views = { full: view(800, 467, 960, 534, 1), left: LEFT };
    const all = ["collatz", "twin", "ns", "ym", "hodge", "bsd", "langlands", "abc", "riemann"];
    return `${mapHtml(ctx, "11", { views, dots: all, seven: true, extra: `<text class="hl" x="${SEVEN.x + 18}" y="${SEVEN.y + 8}" font-size="27">Hooley's if</text>` })}
${ctx.fig(9, "WHAT WAITS ON RIEMANN'S GUESS")}
<div class="dis nm" id="s11-nm" data-layout-allow-overlap>the Riemann hypothesis</div>
<div id="s11-fac">${row(12, [2, 2, 3], 316)}${row(49, [7, 7], 396)}${row(2026, [2, 1013], 476)}</div>
<div class="dis big" id="s11-big" data-layout-allow-overlap>0</div>
<div class="it wt" id="s11-wt">results<br>wait on it</div>
<div class="lab sm how" id="s11-how" data-layout-allow-overlap>ONE SENTENCE PER ABSTRACT,<br>READ BY ONE READER. A FLOOR.</div>
<div class="it sub" id="s11-sub"><b>726</b> in number theory, <b>85</b> in 21<br>other subjects, knots among them</div>
<svg class="ov" viewBox="0 0 1920 1080">${bar("s11-a", 686, 811)}${bar("s11-b", 768, 191)}${[0, 1, 2, 3].map((i) => { const u = (191 / 811) * 548; return `<path class="acc br" pathLength="100" d="M${(X + i * u + 3).toFixed(1)} 728v10h${(u - 6).toFixed(1)}v-10"/>`; }).join("")}</svg>
<div class="it bl" id="s11-lb" style="top:814px">191, the other eight together</div>
<div class="dis x4" id="s11-x4">× 4</div>`;
  },
  motion: withMap(function (tl, S, T, k, seg, el, M) {
    const { $, $$, v } = M, w = (x, n) => k.word(seg, x, n);
    const pop = (els, at, dur = 0.35) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    M.show(S, 0.3);
    M.view(v.full, v.left, S + 0.05, 1.15, "power2.inOut");
    tl.fromTo([1, 7, 8].map((i) => $$(".plate-map .K-names text")[i]), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, S + 0.2); // SYMMETRY, CHECKING, FINDING
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // two bars: the other eight are counted, the long one is still empty
    const fill = (id, at, dur, ease = "none") => tl.fromTo($(id + " .ht"), { clipPath: "inset(-4px 100% -4px 0px)" }, { clipPath: "inset(-4px 0% -4px 0px)", duration: dur, ease }, at);
    k.draw($$("#s11-a rect, #s11-b rect"), S + 0.5, 0.5, 0.15);
    fill("#s11-b", S + 0.8, 0.4);
    pop($("#s11-lb"), S + 0.9);
    k.rise($("#s11-nm"), w("guess") - 0.15, { y: 14, dur: 0.5 });
    M.beat("riemann", w("guess") - 0.1, 2);
    // his dot, the one to follow
    const h = w("Hooley");
    tl.fromTo($(".V"), { opacity: 0, scale: 2.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.6)" }, h - 0.1);
    pop($(".hl"), h + 0.2);
    // built from primes
    const f = $$("#s11-fac .fac"), t0 = w("Every");
    f.forEach((r, i) => {
      pop(r.querySelector("b"), t0 + 0.05 + i * 0.34, 0.25);
      pop(r.querySelectorAll("em"), w("built") - 0.1 + i * 0.16, 0.25);
      k.pop(r.querySelectorAll("i"), w("built") - 0.05 + i * 0.16, { from: 0.5, dur: 0.35, stagger: 0.07 });
    });
    tl.fromTo($("#s11-fac"), { opacity: 1, y: 0 }, { opacity: 0, y: -18, duration: 0.3, ease: "power1.in", immediateRender: false }, w("so") - 0.2);
    // the flood
    const a = w("so") + 0.05, z = w("on") + 0.05;
    M.land("riemann", a, z - a);
    fill("#s11-a", a, z - a, "power2.out");
    pop($("#s11-big"), a + 0.1, 0.2);
    k.countUp("#s11-big", a + 0.05, z - a, 1, 811);
    k.counter(a, "IFS COUNTED", 1002, z - a);
    k.rise($("#s11-wt"), w("results") - 0.05, { y: 12, dur: 0.4 });
    pop($("#s11-how"), w("wait"));
    pop($("#s11-sub"), w("it.") + 0.05);
    // four times
    k.draw($$(".br"), w("four") - 0.15, 0.22, 0.5, "power1.out");
    k.pop($("#s11-x4"), w("times") - 0.05, { from: 0.6, dur: 0.45 });
    const lb = $("#s11-lb"), o = w("other") - 0.05;
    tl.fromTo(lb, { scale: 1, transformOrigin: "0% 50%" }, { scale: 1.12, duration: 0.25, ease: "power2.out" }, o);
    tl.fromTo(lb, { scale: 1.12 }, { scale: 1, duration: 0.5, ease: "power2.inOut", immediateRender: false }, o + 0.5);
    ["collatz", "twin", "ns", "ym", "hodge", "bsd", "langlands", "abc"].forEach((m, i) => M.beat(m, w("other") + i * 0.07, 1.8));
  }),
  sfx(ctx) {
    const a = ctx.word("so") + 0.05, z = ctx.word("on");
    return [{ name: "tick", at: ctx.word("Hooley"), vol: 0.18 }, ...Array.from({ length: 10 }, (_, i) => ({ name: "tick", at: a + (z - a) * (1 - Math.cbrt(1 - i / 10)), vol: 0.04 + 0.03 * Math.sin((i / 9) * Math.PI) })), { name: "pencil", at: ctx.word("four") - 0.2, vol: 0.12 }];
  },
};
