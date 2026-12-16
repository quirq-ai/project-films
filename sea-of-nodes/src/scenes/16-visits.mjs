// 16 · Twenty visits for one change. The real sea of FIG. 8 again, at night. The compiler is a
// boat with a lantern: no list to follow, so it rows along the lines from step to step and back.
// Nineteen times there is nothing to do; at the twentieth stop a step is changed. The route is
// made up (it follows lines of the graph); the count is V8's team's. A row of twenty keeps score.

import fs from "node:fs";
import { act, boat, pl, worldCss } from "./_world.mjs";

const WIDE = fs.readFileSync(new URL("../../assets/plates/wide.svg", import.meta.url), "utf8");
// the stops: barrels of the plate, each one line away from the one before
const STOPS = [[221.7, 756.4, 19.4], [326.5, 756, 19.7], [495.2, 790.7, 20.2], [829.3, 771.4, 19.8], [555.9, 794.2, 20.3], [726.3, 767.1, 19.7], [742.8, 691.1, 17.9], [793.8, 596.4, 15.6], [938.9, 517.8, 13.6], [778.7, 507.1, 13.4], [583.3, 521.7, 13.8], [679.4, 473.6, 12.5], [847.8, 465, 12.3], [883.4, 394.2, 10.4], [970.4, 401.5, 10.6], [1190.6, 466.9, 12.4], [1418.9, 537.4, 14.1], [1538.2, 584.2, 15.3], [1477, 624.7, 16.5], [1403.4, 721.3, 18.5]];
for (const [x, y, r] of STOPS) if (!WIDE.includes(`<circle class="bd" cx="${x}" cy="${y}" r="${r}"`)) throw new Error(`no barrel of the wide sea at ${x}, ${y}`);
const PATH = STOPS.map(([x, y, r]) => { const s = 0.5 + 0.5 * (r / 21); return [x, y + r + 5 + 48 * s, s]; }); // the boat lies below each, its lantern under the barrel
const cr = (P, i, t) => [0, 1, 2].map((k) => { const [a, b, c, d] = [P[Math.max(0, i - 1)], P[i], P[i + 1], P[Math.min(P.length - 1, i + 2)]].map((p) => p[k]), u = 0.36; return b + u * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))) + (1 - 2 * u) * t * t * (3 - 2 * t) * (c - b); });
const dots = [];
for (let i = 0; i < PATH.length - 1; i++) { const m = Math.round(Math.hypot(PATH[i + 1][0] - PATH[i][0], PATH[i + 1][1] - PATH[i][1]) / 15); for (let j = 0; j < m; j++) { const t = (j + 0.5) / m, [x, y, s] = cr(PATH, i, t); dots.push(`<circle data-p="${(i + t).toFixed(3)}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(3.1 * s).toFixed(1)}"/>`); } }
const [LX, LY, LR] = STOPS[19], tx = (i) => 1796 - (19 - i) * 34.6;
const rays = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + 0.26; return `M${(Math.cos(a) * (LR + 9)).toFixed(1)} ${(Math.sin(a) * (LR + 9)).toFixed(1)}L${(Math.cos(a) * (LR + 24)).toFixed(1)} ${(Math.sin(a) * (LR + 24)).toFixed(1)}`; }).join("");

export default {
  id: "16",
  css: `${worldCss("#s16")}
#s16 .wide { position: absolute; left: 110px; top: 10px; width: 1700px; height: 1062.5px; }
#s16 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-linecap: round; }
#s16 .dots circle { fill: var(--ink); stroke: none; opacity: 0; }
#s16 .vis { stroke-width: 3; opacity: 0; }
#s16 .lamp, #s16 .lit { fill: var(--ink); }
#s16 .glow { position: absolute; left: -170px; top: -206px; width: 340px; height: 340px; border-radius: 50%; background: radial-gradient(circle, color-mix(in oklab, var(--ink) 30%, transparent) 0, color-mix(in oklab, var(--ink) 11%, transparent) 34%, transparent 68%); }
#s16 .tal circle { stroke-width: 2.2; }
#s16 .tal .in { fill: var(--ink); stroke: none; }
#s16 .who { position: absolute; left: 0; top: 30px; transform: translateX(-50%); font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink); white-space: nowrap; text-shadow: 0 0 12px var(--bg), 0 0 12px var(--bg), 0 0 6px var(--bg); }
#s16 .sm { right: 110px; top: 858px; }`,
  html(ctx) {
    return `${ctx.fig(14, "EXAMPLE ROUTE, ON THE REAL GRAPH OF FIG. 8 · THE COUNT: V8'S TEAM")}
<div class="hd" id="s16-hd">Twenty visits for one change</div>
<div class="stage" id="s16-sea">${ctx.plate("sea")}</div>
<div class="wide" id="s16-wide">${ctx.plate("wide")}</div>
<svg class="ov dots" id="s16-dots" viewBox="0 0 1920 1080">${dots.join("")}</svg>
<svg class="ov" viewBox="0 0 1920 1080">${STOPS.map(([x, y, r]) => `<circle class="vis" cx="${x}" cy="${y}" r="${(r + 5).toFixed(1)}"/>`).join("")}<g id="s16-last" transform="translate(${LX} ${LY})"><circle class="lit" r="${LR}" stroke-width="2.6"/><path d="${rays}" stroke-width="3"/></g></svg>
<svg class="ov tal" id="s16-tal" viewBox="0 0 1920 1080">${STOPS.map((_, i) => `<circle cx="${tx(i).toFixed(1)}" cy="230" r="12"/><circle class="in" cx="${tx(i).toFixed(1)}" cy="230" r="4"/>`).join("")}<circle class="in" id="s16-one" cx="${tx(19)}" cy="230" r="12"/></svg>
<div class="nt" id="s16-n1" style="left:${tx(0) - 12}px;top:254px;font-size:30px">nineteen times nothing to do</div>
<div class="nt" id="s16-n2" style="right:112px;top:254px;font-size:30px">changed</div>
<div class="b" id="s16-boat" data-path='${JSON.stringify(PATH.map((p) => p.map((v) => +v.toFixed(2))))}' style="left:${PATH[0][0]}px;top:${PATH[0][1]}px"><div class="glow"></div><svg>${pl(boat())}</svg></div>
<div class="b" style="left:${PATH[0][0]}px;top:${PATH[0][1]}px"><span class="who" id="s16-who">the compiler</span></div>
<div class="sm" id="s16-sm">V8'S BLOG, MARCH 2025: AN AVERAGE, OVER TYPICAL JAVASCRIPT PROGRAMS</div>`;
  },
  motion: act((tl, S, T, k, seg, el, h) => {
    const { $, $$, w } = h;
    const LAB = "VISITS FOR ONE CHANGE", P = JSON.parse($("#s16-boat").dataset.path), b = $("#s16-boat");
    k.rise($("#s16-hd"), S + 0.02, { y: 14, dur: 0.45 });
    h.drift(".plate-sea .L-det path", 8);
    k.fade($("#s16-sea"), S, 0.35);
    tl.fromTo([$(".K-tied"), $(".K-free")], { opacity: 0 }, { opacity: 0.62, duration: 0.35, ease: "none" }, S);
    tl.fromTo([$(".K-thin"), $(".K-thick")], { opacity: 0 }, { opacity: 0.36, duration: 0.5, ease: "none" }, S + 0.1);
    k.fade(b, S + 0.15, 0.4);
    k.rise($("#s16-who"), S + 0.3, { y: 10, dur: 0.4 });
    k.fade($("#s16-tal"), S + 0.4, 0.4);
    // twenty stops, from "the compiler" to "twenty visits"
    const go = w("compiler") - 0.35, len = w("visits") + 0.1 - go, dt = len / 19;
    h.to([$("#s16-who")], go + 0.5, 1, 0, 0.3);
    const cr = (i, t) => [0, 1, 2].map((q) => { const [a, c, d, e] = [P[Math.max(0, i - 1)], P[i], P[i + 1], P[Math.min(P.length - 1, i + 2)]].map((p) => p[q]), u = 0.36; return c + u * t * (d - a + t * (2 * a - 5 * c + 4 * d - e + t * (3 * (c - d) + e - a))) + (1 - 2 * u) * t * t * (3 - 2 * t) * (d - c); });
    const dots = $$("#s16-dots circle").map((e) => [e, +e.dataset.p]), vis = $$(".vis"), inn = $$("#s16-tal .in").slice(0, 20), o = { p: 0 };
    const at = () => {
      const i = Math.min(18, Math.floor(o.p)), f = Math.max(0, Math.min(1, (o.p - i - 0.16) / 0.84)), t = f * f * (3 - 2 * f), [x, y, s] = cr(i, t), q = i + t;
      b.style.left = x.toFixed(1) + "px"; b.style.top = y.toFixed(1) + "px";
      b.style.transform = `scale(${s.toFixed(3)}) rotate(${(Math.sin(o.p * 3.1) * 3.5).toFixed(2)}deg)`;
      dots.forEach(([e, d]) => (e.style.opacity = d < q ? 0.9 : 0));
      vis.forEach((e, j) => (e.style.opacity = q >= j - 0.02 ? Math.max(0.72, 1 - (q - j) * 0.3) : 0));
      inn.forEach((e, j) => (e.style.opacity = q >= j - 0.02 ? 1 : 0));
    };
    at();
    tl.fromTo(o, { p: 0 }, { p: 19, duration: len, ease: "none", onUpdate: at }, go);
    k.counter(S, LAB, 1, 0.05);
    for (let i = 1; i < 20; i++) k.counter(go + i * dt - 0.02, LAB, i + 1, 0.05);
    k.rise($("#s16-n1"), w("team") - 0.1, { y: 8, dur: 0.4 });
    k.rise($("#s16-sm"), w("v8's") - 0.1, { y: 8, dur: 0.4 });
    // one change
    const c = w("change") - 0.08;
    tl.fromTo($("#s16-last"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, c);
    k.pop($("#s16-one"), c, { from: 0.3, dur: 0.4 });
    k.rise($("#s16-n2"), c, { y: 8, dur: 0.35 });
  }),
  sfx: (ctx) => [0, 4, 8, 12, 16].map((i) => ({ name: "tick", at: ctx.word("compiler") - 0.35 + i * 0.25, vol: 0.1 })).concat([{ name: "bell", at: ctx.word("change"), vol: 0.22 }]),
};
