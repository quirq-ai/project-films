// 07 · Thirty. The library the count was made from, to scale: 768 strokes, one for each thousand
// mathematics papers on arXiv. One sentence from one abstract becomes one dot and lands on the
// map (FIG. 5); then the rest of the thirty. "By fame?" is struck out.
import { MARKS, PL, at as place, landing, mapCss, mapHtml, view, withMap } from "./_map.mjs";
import { typeCss } from "./_type.mjs";

const V = view(52, 322, 470, 352, 1.5);
const first = place(V, ...landing("twin")[0][0]);
const SX = 984, SY = 246, ROW = 37, N = 96, DX = 8.6;
const rnd = (n) => { const x = Math.sin(n * 57.3 + 9.1) * 43758.5; return x - Math.floor(x); };
function shelves() {
  let out = "";
  for (let r = 0; r < 8; r++) {
    const y = SY + (r + 1) * ROW, g = { a: [], b: [], c: [] };
    for (let i = 0; i < N; i++) { const q = rnd(r * 97 + i), h = 16 + 13 * rnd(r * 31 + i * 3); g[q < 0.4 ? "a" : q < 0.8 ? "b" : "c"].push(`M${(SX + i * DX + 4).toFixed(1)} ${y - 2}v${(-h).toFixed(1)}`); }
    for (const c of ["a", "b", "c"]) for (let i = 0; i < g[c].length; i += 16) out += `<path class="sp ${c}" pathLength="100" d="${g[c].slice(i, i + 16).join("")}"/>`;
    out += `<path class="bd" pathLength="100" d="M${SX - 6} ${y}H${SX + N * DX + 4}"/>`;
  }
  return out;
}
export default {
  id: "07",
  css: `${mapCss("#s07", { right: [800, 930] })}${typeCss("#s07")}
#s07 .ov .sp { stroke: var(--ink2); stroke-linecap: butt; stroke-width: 2; }
#s07 .ov .b { stroke-width: 3.6; }
#s07 .ov .c { stroke-width: 5.4; }
#s07 .ov .bd { stroke: var(--ink); stroke-width: 2; }
#s07 .ax { left: ${SX - 6}px; top: 560px; }
#s07 .say { left: ${SX - 6}px; top: 650px; font-size: 44px; color: var(--ink); }
#s07 .say em { color: var(--link); font-style: inherit; }
#s07 .src { left: ${SX - 6}px; top: 722px; }
#s07 .big { left: ${SX - 14}px; top: 628px; font-size: 250px; }
#s07 .wt { left: 1230px; top: 662px; font-size: 38px; color: var(--ink); }
#s07 .how { left: 1230px; top: 770px; }
#s07 .rk { left: 120px; top: 214px; font-size: 56px; }
#s07 .rk u { position: absolute; left: -8px; right: -8px; top: 34px; height: 4px; background: var(--link); }
#s07 .K-names text:nth-of-type(3) { visibility: hidden; }
#s07 .fly { position: absolute; left: -11px; top: -11px; width: 22px; height: 22px; border: 4px solid var(--ink); border-radius: 50%; background: var(--bg); }
`,
  html(ctx) {
    return `${mapHtml(ctx, "07", { views: { west: V }, dots: ["collatz", "twin"], names: { collatz: { at: [0, 92], size: 25 }, twin: { at: [14, -84], size: 25, text: "Twin primes, Goldbach" } } })}
${ctx.fig(5, "WHAT WAITS ON THE PUZZLES")}
<div class="dis rk" id="s07-rk">By fame?<u id="s07-x"></u></div>
<svg class="ov" id="s07-lib" viewBox="0 0 1920 1080">${shelves()}</svg>
<div class="lab sm ax" id="s07-ax"><b>arXiv</b> · 768,277 MATHEMATICS PAPERS · 1,000 A STROKE</div>
<div id="s07-one"><div class="it say" id="s07-say">“conditional on <em>the twin prime conjecture</em>”</div>
<div class="lab sm src" id="s07-src">FROM ONE ABSTRACT · arXiv 2508.02690</div></div>
<div class="fly" id="s07-fly" data-to="${first.map((n) => n.toFixed(1)).join(" ")}"></div>
<div class="dis big" id="s07-big">0</div>
<div class="it wt" id="s07-wt">results wait<br>on the puzzles</div>
<div class="lab sm how" id="s07-how">ONE SENTENCE PER ABSTRACT,<br>READ BY ONE READER. A FLOOR.</div>`;
  },
  motion: withMap(function (tl, S, T, k, seg, el, M) {
    const { $, $$ } = M, w = (x, n) => k.word(seg, x, n);
    const pop = (els, at, dur = 0.35) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    tl.fromTo($(".mapw"), { ...M.v.west }, { ...M.v.west, duration: 0.01 }, S);
    M.show(S, 0.35);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.rise($("#s07-rk"), S + 0.15, { y: 12, dur: 0.45 });
    // the library
    tl.fromTo($("#s07-lib"), { scaleY: 1.9, transformOrigin: "50% 246px" }, { scaleY: 1, duration: 0.55, ease: "power3.inOut" }, w("post") + 0.05);
    tl.fromTo($("#s07-ax"), { y: 266 }, { y: 0, duration: 0.55, ease: "power3.inOut" }, w("post") + 0.05);
    k.draw($$("#s07-lib .bd"), S + 0.1, 0.5, 0.6);
    k.draw($$("#s07-lib .sp"), w("went") - 0.1, 0.6, 2.2, "power1.out");
    pop($("#s07-ax"), w("library"));
    // one sentence, one dot
    tl.fromTo($("#s07-lib"), { opacity: 1 }, { opacity: 0.5, duration: 0.5, ease: "none", immediateRender: false }, w("Each") - 0.3);
    k.rise($("#s07-say"), w("papers.") + 0.1, { y: 14, dur: 0.45 });
    pop($("#s07-src"), w("papers.") + 0.4);
    const fly = $("#s07-fly"), [tx, ty] = fly.dataset.to.split(" ").map(Number), d = w("dot");
    tl.fromTo(fly, { x: 948, y: 678, opacity: 0, scale: 0.4 }, { x: 948, y: 678, opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, d - 0.2);
    tl.fromTo(fly, { x: 948, scale: 1 }, { x: tx, scale: 0.46, duration: 0.85, ease: "power2.inOut", immediateRender: false }, d + 0.2);
    tl.fromTo(fly, { y: 678 }, { y: ty, duration: 0.85, ease: "power2.in", immediateRender: false }, d + 0.2);
    tl.fromTo(fly, { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "none", immediateRender: false }, d + 1.05);
    pop($$(".D-twin .b")[0], d + 1.0, 0.06);
    // then all thirty
    const a = w("waits.") + 0.05, z = w("thirty.") + 0.1;
    M.land("twin", a + 0.1, z - a - 0.4, 1);
    M.land("collatz", a + 0.9, z - a - 0.9);
    M.name("collatz", w("puzzles") - 0.1);
    M.name("twin", w("puzzles") + 0.1);
    tl.fromTo($("#s07-one"), { opacity: 1, y: 0 }, { opacity: 0, y: -14, duration: 0.3, ease: "power1.in", immediateRender: false }, a + 0.1);
    pop($("#s07-big"), a + 0.4, 0.3);
    k.countUp("#s07-big", a + 0.35, z - a - 0.3, 1, 30);
    k.rise($("#s07-wt"), w("hold"), { y: 12, dur: 0.45 });
    pop($("#s07-how"), w("hold") - 0.1);
    k.counter(a, "IFS COUNTED", 30, z - a);
    k.strike($("#s07-x"), w("poor") - 0.1, 0.45);
  }),
  sfx(ctx) {
    const a = ctx.word("waits.") + 0.05, z = ctx.word("thirty.");
    return [{ name: "page", at: ctx.word("through"), vol: 0.14 }, { name: "tick", at: ctx.word("dot") + 1.0, vol: 0.16 }, ...Array.from({ length: 9 }, (_, i) => ({ name: "tick", at: a + 0.15 + (i * (z - a)) / 9, vol: 0.05 })), { name: "pencil", at: ctx.word("poor"), vol: 0.14 }];
  },
};
