// 12 · Guard two: a round cloud. The same map, still fallen into its one spot, as no guard left it.
// Under the new guard the lab's dots end all over the map instead: one tight spot for each place of
// the cup and one for no cup, 26 in all. The guard checks the cloud from many sides: each shadow of
// the dots (filled, the real one) should fit the same bell (line). At the right, what it does without.

import { RIM } from "../../assets/plates/src/map-geo.mjs";
import { kitCss, machine } from "./_kit.mjs";
import { dotCss, dotsSvg, map, MAP, onMap } from "./_map.mjs";
import { DATA } from "./_toy.mjs";

const spot = onMap([DATA.arms.none.map["1200"][0]], MAP.r)[0], END = onMap(DATA.arms.shape.map["1200"], MAP.r);
const U = MAP.r / RIM, TOP = 66; // the bell's width (one spread) and height, in pixels
const curve = (f) => { const pts = []; for (let t = -240; t <= 240; t += 6) pts.push(`${t},${(-TOP * f(t)).toFixed(1)}`); return pts.join("L"); };
// the dots' own shadow on one side, smoothed by a third of the bell's width: about what the check can tell apart
const H = U / 3;
const side = (deg, along) => {
  const at = END.map(along), dens = (t) => (U / H) * (at.reduce((a, p) => a + Math.exp(-((t - p) ** 2) / (2 * H * H)), 0) / at.length);
  return `<g transform="rotate(${deg}) translate(0 ${-(MAP.r + 20)})"><path class="sh" d="M-240,0L${curve(dens)}L240,0Z"/><path class="bell" pathLength="100" d="M${curve((t) => Math.exp(-(t * t) / (2 * U * U)))}"/><line class="base" x1="-248" x2="248" y1="0" y2="0"/></g>`;
};

export default {
  id: "12",
  css: `${kitCss("#s12")}${dotCss("#s12")}
#s12 .bell { stroke: var(--link); stroke-width: 3; fill: none; stroke-dasharray: 100 110; }
#s12 .sh { fill: color-mix(in oklab, var(--link) 26%, transparent); stroke: none; }
#s12 .wh { left: ${MAP.x - 60}px; width: ${258 - 34 + 60 - 8}px; top: ${MAP.y - 60}px; text-align: right; text-shadow: 0 0 12px var(--bg), 0 0 12px var(--bg), 0 0 7px var(--bg); }
#s12 .ld { fill: none; stroke: var(--link); stroke-width: 2.4; }
#s12 .ea { position: absolute; font: italic var(--serif-w) 26px/1.14 var(--serif); color: var(--ink); white-space: nowrap; }
#s12 .base { stroke: var(--ink2); stroke-width: 1.6; }
#s12 .rim { fill: none; stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; }
#s12 .no { stroke: var(--ink); stroke-width: 5; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
#s12 .big { left: 964px; top: 562px; font-size: 160px; line-height: 1; }
#s12 .np { fill: var(--surface); stroke: var(--ink); stroke-width: 2.4; }
#s12 .np2 { fill: none; stroke: var(--ink2); stroke-width: 1.3; }
#s12 .sc { fill: var(--bg); stroke: var(--ink); stroke-width: 1.7; }
#s12 .tx { font-size: 34px; }
#s12 .sm { left: 902px; white-space: nowrap; font-size: 24px; }
`,
  html(ctx) {
    const o = { x: 912, y: 238, w: 260 };
    return `${ctx.fig(8, "LOCAL RUN, FIVE SEEDS · AT ROUND 1,200")}
<div class="lab" id="s12-h0" style="left:126px;top:208px">EVERY DESCRIPTION, ON ONE MAP</div>
${map({ id: "s12-m", ...MAP, dots: `${dotsSvg("s12-d", END.map(() => spot))}<circle class="rim" id="s12-rim" pathLength="100" r="252"/><g id="s12-b0">${side(90, (p) => p[1])}</g><g id="s12-b1">${side(180, (p) => -p[0])}</g>` })}
<i id="s12-run" data-to='${JSON.stringify(END)}' data-from='${JSON.stringify(spot)}'></i>
<div class="it wh" id="s12-wh">no guard: one spot</div>
<svg class="ov" width="1920" height="1080" viewBox="0 0 1920 1080"><path class="ld" id="s12-wl" d="M${Math.round(MAP.x + spot[0]) - 34} ${Math.round(MAP.y + spot[1])}H${Math.round(MAP.x + spot[0]) - 13}"/><path class="ld" id="s12-il" d="M${MAP.x + 54} ${MAP.y + 130}H${MAP.x + 70}"/></svg>
<div class="ea" id="s12-lb" style="left:${MAP.x + 76}px;top:${MAP.y + 100}px">one place<br>of the cup</div>
${machine({ id: "s12-c", ...o, sw: 2 })}<svg class="ov" width="1920" height="1080" viewBox="0 0 1920 1080"><path class="no" id="s12-x0" pathLength="100" d="M${o.x + 8} ${o.y + 196}L${o.x + 248} ${o.y + 12}"/></svg>
<div class="it tx" id="s12-t0" style="left:922px;top:468px">no copy</div>
${map({ id: "s12-mm", x: 1480, y: 342, r: 100, lod: 1, sw: 1.8, dots: `<circle class="dt" r="7" style="fill-opacity:1" cx="${spot[0] * (100 / MAP.r)}" cy="${spot[1] * (100 / MAP.r)}"/>` })}
<svg class="ov" width="1920" height="1080" viewBox="0 0 1920 1080"><path class="no" id="s12-x1" pathLength="100" d="M1372 440L1588 246"/></svg>
<div class="it tx" id="s12-t1" style="left:1404px;top:468px">never one spot</div>
<svg class="ov" width="1920" height="1080" viewBox="0 0 1920 1080"><g id="s12-np"><rect class="np" x="902" y="548" width="500" height="216" rx="16"/><rect class="np2" x="911" y="557" width="482" height="198" rx="10"/>${[[928, 574], [1376, 574], [928, 738], [1376, 738]].map(([x, y], i) => `<circle class="sc" cx="${x}" cy="${y}" r="7.5"/><path class="np2" d="${i % 2 ? `M${x - 5} ${y + 5}L${x + 5} ${y - 5}` : `M${x - 6} ${y - 3}L${x + 6} ${y + 3}`}"/>`).join("")}</g></svg>
<div class="dis big" id="s12-nm">LeJEPA</div>
<div class="src sm" id="s12-s0" style="top:796px">The check looks from random sides: each shadow (filled) should fit one bell (2025).</div>
<div class="src sm" id="s12-s1" style="top:834px">Also in LeWorldModel and LeVJEPA. Is round best? Disputed (2026).</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the map as frame 10 left it, and the copy that is not needed
    tl.fromTo($("#s12-m"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S);
    tl.fromTo($("#s12-c"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.15);
    tl.fromTo($("#s12-mm"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.3);
    tl.fromTo($("#s12-np"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.45);
    k.draw([$("#s12-x0")], w("no") - 0.05, 0.4, 0);
    k.rise($("#s12-t0"), w("copy") - 0.15, { y: 10, dur: 0.45 });
    k.rise($("#s12-h0"), w("every") - 0.1, { y: 8, dur: 0.45 });
    k.rise($("#s12-wh"), S + 0.5, { y: 10, dur: 0.45 });
    k.fade($("#s12-wl"), S + 0.7, 0.3);
    tl.fromTo([$("#s12-wh"), $("#s12-wl")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("must") - 0.25);
    // from where no guard left them to where this one does: all over the map, each place its own spot
    const to = JSON.parse($("#s12-run").dataset.to), from = JSON.parse($("#s12-run").dataset.from), dots = Array.from($("#s12-d").children);
    const o = { v: 0 }, a = w("must") - 0.1, dur = w("cloud") + 0.15 - a;
    tl.fromTo(o, { v: 0 }, { v: 1, duration: dur, ease: "none", onUpdate: () => dots.forEach((d, i) => {
      const t = k.clamp((o.v - 0.3 * ((i * 0.61803) % 1)) / 0.7, 0, 1), e = 1 - Math.pow(1 - t, 3);
      d.setAttribute("transform", `translate(${(from[0] + (to[i][0] - from[0]) * e).toFixed(1)} ${(from[1] + (to[i][1] - from[1]) * e).toFixed(1)})`);
    }) }, a);
    k.draw([$("#s12-rim")], w("round") - 0.05, 0.7, 0);
    [0, 1].forEach((i) => { tl.fromTo($("#s12-b" + i), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("cloud") - 0.1 + i * 0.16); k.draw([$("#s12-b" + i + " .bell")], w("cloud") - 0.1 + i * 0.16, 0.5, 0); tl.fromTo($("#s12-b" + i + " .sh"), { scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 0.7, ease: "power3.out" }, w("cloud") + 0.1 + i * 0.16); });
    k.rise($("#s12-lb"), w("one") - 0.1, { y: 10, dur: 0.45 });
    k.fade($("#s12-il"), w("one") + 0.1, 0.3);
    k.draw([$("#s12-x1")], w("never") - 0.05, 0.4, 0);
    k.rise($("#s12-t1"), w("one") - 0.2, { y: 10, dur: 0.45 });
    tl.fromTo($("#s12-nm"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" }, w("LeJEPA") - 0.25);
    k.rise($("#s12-s0"), w("cloud") + 0.1, { y: 10, dur: 0.5 });
    k.rise($("#s12-s1"), w("That's") - 0.25, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("no"), vol: 0.16 },
      { name: "whoosh", at: ctx.word("spread") - 0.05, vol: 0.18 },
      { name: "pencil", at: ctx.word("never"), vol: 0.16 },
      { name: "seal", at: ctx.word("LeJEPA") - 0.05, vol: 0.26 },
    ];
  },
};
