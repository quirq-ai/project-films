// 14 · Checked in minutes. The east of the map (FIG. 11): two lands, CHECKING and FINDING, and
// the bay between them. What each side cost: the Riemann proof, then a row of 59 nines that this
// Mac took apart (lab step 4). Between the two, the last mark: P versus NP.
import { MARKS, mapCss, mapHtml, view, withMap } from "./_map.mjs";
import { typeCss } from "./_type.mjs";

const R = 1308, L = 612, W = 501; // the two columns: left edge, right edge, width
const rnd = (i) => ((Math.sin(i * 127.1 + 11.7) * 43758.5453) % 1 + 1) % 1;
// a strip of the proof: nine rows of strokes, as code looks from far away
const proof = (() => { const out = []; for (let r = 0, n = 0; r < 9; r++) { let x = 0, d = ""; while (x < W - 8) { const w = Math.min(W - x, 10 + 34 * rnd(n++)); d += `M${x.toFixed(1)} ${4 + r * 6.6}h${w.toFixed(1)}`; x += w + 7; } out.push(d); } return out; })();
// one tick a year, 1859 to 2026, three pixels apart
const years = (pick, h) => { let d = ""; for (let y = 1859; y <= 2026; y++) if (pick(y)) d += `M${(y - 1859) * 3 + 0.5} 60v-${h}`; return d; };
const x67 = (1967 - 1859) * 3 + 0.5;
export default {
  id: "14",
  css: `${mapCss("#s14", { left: [618, 660], right: [1262, 1300], bottom: [806, 822] })}${typeCss("#s14")}
#s14 .up { position: absolute; inset: 0; }
#s14 .col { position: absolute; width: ${W}px; }
#s14 .col.l { left: ${L - W}px; text-align: right; }
#s14 .col.r { left: ${R}px; }
#s14 .col b { display: block; font: normal var(--display-w) 118px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s14 .col b.s { font-size: 84px; }
#s14 .col i { display: block; font: italic var(--serif-w) 30px/1.28 var(--serif); color: var(--ink); white-space: nowrap; }
#s14 .col u { display: block; margin-top: 8px; font: 400 18px/1.42 "JetBrains Mono", monospace; letter-spacing: 1.4px; color: var(--muted); text-decoration: none; white-space: nowrap; }
#s14 .num { position: absolute; font: 400 19px/1.36 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s14 .num b { font-weight: 600; color: var(--link); }
#s14 .strip { position: absolute; width: ${W}px; height: 62px; overflow: visible; fill: none; stroke-width: 2.4; }
#s14 .strip .a { stroke: color-mix(in oklab, var(--ink2) 62%, var(--bg)); }
#s14 .strip .z { stroke: var(--link); }
#s14 .yr { stroke: var(--ink2); stroke-width: 1; shape-rendering: crispEdges; }
#s14 .yr.ten { stroke: var(--ink); }
#s14 .yr.hoo { stroke: var(--link); stroke-width: 3; }
#s14 .yr0 { opacity: 0.45; }
#s14 .yl { position: absolute; font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s14 .yl.h { color: var(--link); }
#s14 .sep { width: ${W}px; top: 520px; background: var(--line); }
#s14 .pn, #s14 .pd { text-shadow: 0 0 10px var(--bg), 0 0 10px var(--bg), 0 0 14px var(--bg); }
#s14 .pn { left: 760px; width: 400px; text-align: center; top: 400px; font-size: 62px; }
#s14 .pd { left: 760px; width: 400px; text-align: center; top: 548px; font-size: 28px; line-height: 1.3; color: var(--ink); }
#s14 .pd em { font-style: italic; color: var(--link); }
`,
  html(ctx) {
    const { x, y } = MARKS.pnp, views = { far: view(x, y, 960, 500, 1.28), in: view(x, y, 960, 500, 1.5), on: view(x, y, 960, 500, 1.54) };
    return `${mapHtml(ctx, "14", { views, dots: ["langlands", "ym"] })}
${ctx.fig(11, "THE EAST OF THE MAP: CHECKING AND FINDING")}
<div class="up" id="s14-up"><svg class="strip" style="left:${L - W}px;top:222px" viewBox="0 0 ${W} 62"><g class="a">${proof.map((d) => `<path d="${d}"/>`).join("")}</g><g class="z" id="s14-lit">${proof.map((d) => `<path d="${d}"/>`).join("")}</g></svg>
<div class="col l" style="top:296px"><b id="s14-min" data-layout-allow-overlap>3 min 15 s</b></div>
<div class="col l" id="s14-ml" style="top:420px"><i data-layout-allow-overlap>to check a proof of <span id="s14-n" data-layout-allow-overlap>17,374,215</span> lines</i></div>
<div class="col l" id="s14-mu" style="top:456px"><u>FASTEST CHECKER, ON 64 THREADS.<br>SLOWEST, ON ONE: 72 H 20 MIN</u></div>
<svg class="strip" id="s14-yr0" style="left:${R}px;top:222px" viewBox="0 0 ${W} 62"><g class="yr0"><path class="yr" d="${years((y0) => y0 % 10, 16)}"/><path class="yr" d="${years((y0) => y0 % 10 === 0, 30)}"/></g></svg>
<svg class="strip" id="s14-yrs" style="left:${R}px;top:222px" viewBox="0 0 ${W} 62"><path class="yr" d="${years((y0) => y0 % 10, 16)}"/><path class="yr ten" d="${years((y0) => y0 % 10 === 0, 30)}"/><path class="yr hoo" d="M${x67} 60v-40"/></svg>
<div class="yl" id="s14-y0" style="left:${R}px;top:226px">1859</div>
<div class="yl h" id="s14-y1" style="left:${R + x67 - 160}px;top:226px;width:150px;text-align:right">Hooley, 1967</div>
<div class="yl" id="s14-y2" style="left:${R + W - 60}px;top:226px;width:60px;text-align:right">2026</div>
<div class="col r" style="top:296px"><b id="s14-167"><span id="s14-y" data-layout-allow-overlap>167</span> years</b></div>
<div class="col r" id="s14-yi" style="top:420px"><i data-layout-allow-overlap>to find it</i></div></div>
<div class="rule sep" id="s14-sl" style="left:${L - W}px;transform-origin:100% 50%"></div>
<div class="rule sep" id="s14-sr" style="left:${R}px"></div>
<div class="num" id="s14-nr" style="left:${R}px;top:546px">${"9".repeat(30)}<br>${"9".repeat(29)} <b>= ? × ?</b></div>
<div class="col r" id="s14-fr" style="top:628px"><b class="s">1 s</b><i style="margin-top:8px">to find what divides 59 nines</i><u>ABOUT, IN A LOCAL RUN</u></div>
<div class="num" id="s14-nl" style="left:${L - W}px;width:${W}px;text-align:right;top:533px">9 × <b>2559647034361</b><br>× <b>43408762856574602121445</b><br><b>34289928559826755746751</b></div>
<div class="col l" id="s14-fl" style="top:628px"><b class="s">0.00000004 s</b><i style="margin-top:8px">to check it, by multiplying</i><u>ABOUT, IN A LOCAL RUN</u></div>
<div class="dis pn" id="s14-pn">P versus NP</div>
<div class="it pd" id="s14-pd"><span id="s14-p1"><em>P</em>: fast to find</span><br><span id="s14-p2"><em>NP</em>: fast to check</span></div>`;
  },
  motion: withMap(function (tl, S, T, k, seg, el, M) {
    const { $, $$, v } = M, w = (x, n) => k.word(seg, x, n);
    const pop = (els, at, dur = 0.35) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    const names = $$(".plate-map .K-names text");
    const call = (t, at) => { tl.fromTo(t, { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.34, duration: 0.25, ease: "power2.out" }, at); tl.fromTo(t, { scale: 1.34 }, { scale: 1, duration: 0.45, ease: "power2.inOut", immediateRender: false }, at + 0.4); };
    M.show(S, 0.35);
    M.view(v.far, v.in, S + 0.02, 1.5, "power2.out");
    M.view(v.in, v.on, S + 1.55, T - 1.9, "none");
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // the proof goes through the checker
    const a = w("checked"), b = w("minutes.");
    pop($(".strip .a"), S + 0.12, 0.3);
    tl.fromTo($("#s14-lit"), { clipPath: "inset(-4px 100% -4px 0px)" }, { clipPath: "inset(-4px 0% -4px 0px)", duration: b - a, ease: "power2.out" }, a);
    call(names[7], a - 0.05);
    k.rise($("#s14-ml"), w("Computers"), { y: 10, dur: 0.35 });
    k.countUp("#s14-n", a, b - a, 0, 17374215);
    k.pop($("#s14-min"), b - 0.1, { from: 0.85, dur: 0.4 });
    pop($("#s14-mu"), b + 0.2);
    // 167 years, a tick for each
    const f = w("Finding"), y = w("years.");
    call(names[8], f - 0.05);
    tl.fromTo($("#s14-yrs"), { clipPath: "inset(0px 100% 0px 0px)" }, { clipPath: "inset(0px 0% 0px 0px)", duration: y - f - 0.1, ease: "power2.out" }, f + 0.1);
    pop([$("#s14-yr0"), $("#s14-y0"), $("#s14-y2")], S + 0.2, 0.35);
    pop($("#s14-y1"), f + 0.1 + (y - f - 0.1) * 0.29, 0.25); // 1967 is 108 of the 167
    pop($("#s14-167"), f + 0.1, 0.3);
    k.countUp("#s14-y", f + 0.1, y - f - 0.1, 1, 167);
    k.rise($("#s14-yi"), w("Computers"), { y: 10, dur: 0.35 });
    // a smaller one: 59 nines. The columns stood level with the bay; now they make room
    tl.fromTo($("#s14-up"), { y: 132 }, { y: 0, duration: 0.55, ease: "power3.inOut" }, w("Is") - 0.5);
    const q = w("finding", 1), c = w("checking?");
    tl.fromTo([$("#s14-sl"), $("#s14-sr")], { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power2.out" }, w("Is"));
    call(names[8], q - 0.05);
    pop($("#s14-nr"), q - 0.1, 0.25);
    k.rise($("#s14-fr"), w("really"), { y: 12, dur: 0.4 });
    call(names[7], c - 0.05);
    pop($("#s14-nl"), c - 0.4, 0.25);
    k.rise($("#s14-fl"), c - 0.05, { y: 12, dur: 0.4 });
    // the last of the ten
    M.beat("pnp", w("last"), 2.6);
    k.rise($("#s14-pn"), w("P") - 0.1, { y: 14, dur: 0.45 });
    M.beat("pnp", w("P"), 1.4);
    pop($("#s14-p1"), w("P") + 0.15);
    pop($("#s14-p2"), w("NP.") - 0.1);
  }),
  sfx(ctx) {
    const f = ctx.word("Finding"), y = ctx.word("years.");
    return [{ name: "keys", at: ctx.word("checked"), vol: 0.08 }, { name: "seal", at: ctx.word("minutes."), vol: 0.16 }, ...Array.from({ length: 9 }, (_, i) => ({ name: "tick", at: f + 0.1 + (y - f - 0.1) * (1 - Math.cbrt(1 - i / 9)), vol: 0.05 })), { name: "bell", at: ctx.word("P"), vol: 0.14 }];
  },
};
