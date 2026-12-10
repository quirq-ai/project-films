// 04 · Filter. The live filter bar and graph (10 Dec 2026), four real states cross-faded on
// the words: all 150; Era set to Industrial Transformation (26 visible, 37 links); the Domains
// list opened; only Computing & AI ticked, era back to all (24 visible, 47 links). The control
// that changes is ringed, then the page's own "N visible" count; the HUD count follows it.
// The column keeps both results; the era's span (1750 to 1900) is its eraDefinitions entry.

import { mount, CALLOUT_CSS } from "./_kit.mjs";

// the filter bar and the stage (1x capture pixels)
const CROP = { x: 0, y: 66, w: 1600, h: 896 };
const M = { x: 130, y: 214, w: 1140 };
const FILES = ["home@2x.png", "era-ind@2x.png", "era-ind-dom@2x.png", "dom-comp-open@2x.png"];
// boxes in the captures (era-ind, dom-comp-open .boxes.json), padded
const BOX = {
  era: { x: 137, y: 70, w: 236, h: 44 },
  vis: { x: 1458, y: 79, w: 64, h: 26 },
  dom: { x: 15, y: 70, w: 145, h: 44 },
  comp: { x: 24, y: 262, w: 278, h: 38 },
};

export default {
  id: "04",
  css: CALLOUT_CSS("s04") + `
#s04 .cr { stroke: color-mix(in oklab, var(--link) 40%, white); stroke-width: 2.2; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
#s04 .row { left: 1330px; width: 480px; }
#s04 .row .v { font-size: 32px; }
#s04 .row .v2 { margin-top: 8px; font: italic var(--serif-w) 28px/1.15 var(--serif); color: var(--ink2); white-space: nowrap; }
#s04 .row .v2 b { font-weight: inherit; color: var(--link); }
`,
  html(ctx) {
    const s = M.w / CROP.w, h = Math.round(CROP.h * s);
    const mx = (x) => +((x - CROP.x) * s).toFixed(1), my = (y) => +((y - CROP.y) * s).toFixed(1);
    const ring = (id, b) => `<rect pathLength="100" class="cr" id="s04-${id}" x="${mx(b.x)}" y="${my(b.y)}" width="${(b.w * s).toFixed(1)}" height="${(b.h * s).toFixed(1)}" rx="8"/>`;
    const rings = `<svg class="callouts" viewBox="0 0 ${M.w} ${h}" width="${M.w}" height="${h}" style="position:absolute;left:0;top:0;overflow:visible">${Object.entries(BOX).map(([k, b]) => ring(k, b)).join("")}${ring("vis2", BOX.vis)}</svg>`;
    const m = mount(ctx, FILES, CROP, M, { id: "s04-m", extra: rings });
    return `${ctx.fig(ctx.seg.fig, "FILTER BY ERA, THEN BY DOMAIN")}
${m.html}
<div class="row" id="s04-r0" style="top:238px"><div class="k">FOUR FILTERS</div><div class="v">domain, era, relationship, impact</div></div>
<div class="row" id="s04-r1" style="top:360px"><div class="k">ERA · 1750 TO 1900</div><div class="v">Industrial Transformation</div><div class="v2"><b>26</b> breakthroughs · <b>37</b> links</div></div>
<div class="row" id="s04-r2" style="top:540px"><div class="k">DOMAIN</div><div class="v">Computing &amp; AI</div><div class="v2"><b>24</b> breakthroughs · <b>47</b> links</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const W = (w) => k.word(seg, w);
    const cam = $("#s04-m-cam");
    tl.fromTo($("#s04-m"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    k.rise(el.querySelector(".fig"), S + 0.15, { y: 8, dur: 0.5 });
    k.rise($("#s04-r0"), S + 0.35, { y: 10, dur: 0.5 });
    // a slow drift from the top-left corner, so the filter bar stays put
    tl.fromTo(cam, { scale: 1 }, { scale: 1.03, duration: T, ease: "none" }, S);
    const swap = (i, t) => tl.fromTo($(`#s04-m .im${i}`), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.inOut" }, t);
    const out = (id, t) => tl.fromTo($(`#s04-${id}`), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, t);
    // era: the select, its result, the page's count
    k.draw([$("#s04-era")], W("era:") - 0.1, 0.5, 0, "power2.out");
    swap(1, W("Industrial") - 0.3);
    k.rise($("#s04-r1"), W("Industrial") - 0.1, { y: 10, dur: 0.5 });
    k.draw([$("#s04-vis")], W("twenty-six.") - 0.2, 0.45, 0, "power2.out");
    k.counter(W("twenty-six.") - 0.1, "VISIBLE", 26, 0.4);
    // domain: the list opens, one domain stays ticked
    const d = W("domain:");
    out("era", d - 0.5);
    out("vis", d - 0.5);
    k.draw([$("#s04-dom")], d - 0.15, 0.45, 0, "power2.out");
    swap(2, d - 0.1);
    swap(3, W("Computing") - 0.3);
    out("dom", W("Computing") - 0.3);
    k.draw([$("#s04-comp")], W("Computing") - 0.1, 0.5, 0, "power2.out");
    k.rise($("#s04-r2"), W("Computing") - 0.05, { y: 10, dur: 0.5 });
    k.draw([$("#s04-vis2")], W("twenty-four.") - 0.2, 0.45, 0, "power2.out");
    k.counter(W("twenty-four.") - 0.1, "VISIBLE", 24, 0.4);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("Industrial") - 0.3, vol: 0.14 },
      { name: "tick", at: ctx.word("domain:") - 0.1, vol: 0.12 },
      { name: "tick", at: ctx.word("Computing") - 0.3, vol: 0.14 },
    ];
  },
};
