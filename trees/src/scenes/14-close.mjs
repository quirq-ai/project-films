// 14 · Close. The callback: the opening's ten years return in a small mount (the live tree
// canvas, year 0 to 10, holding on its last frame; the HUD year counts with it). The name
// draws its outline on "How" and fills; "air · water · light" lands word by word; the live
// address arrives on "watch"; the maker's credit settles under it (Made by QuirqAI, with the
// quirq mark) as the voice ends.
// Then stillness while the music resolves.

import { clip } from "./_kit.mjs";

const M = { x: 780, y: 156, w: 360 }, H = 260;

export default {
  id: "14",
  css: `
#s14 .mcap { position: absolute; left: 0; right: 0; top: ${M.y + H + 18}px; text-align: center; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s14 .wm { position: absolute; left: 0; right: 0; top: 476px; height: 170px; }
#s14 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s14 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 150px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 2600; paint-order: stroke; }
#s14 .tag { position: absolute; left: 0; right: 0; top: 652px; display: flex; justify-content: center; gap: 22px; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s14 .tag .dot { color: var(--muted); font-style: normal; }
#s14 .row { position: absolute; left: 0; right: 0; display: flex; justify-content: center; }
#s14 .url { display: inline-flex; align-items: center; gap: 14px; padding: 12px 26px 12px 22px; border: 2px solid var(--link); border-radius: 999px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s14 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s14 .credit { display: inline-flex; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; white-space: nowrap; }
#s14 .credit svg { width: 30px; height: 30px; }
#s14 .credit .tile { fill: var(--ink); }
#s14 .credit .q { fill: var(--bg); }
#s14 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s14 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const m = clip(ctx, "close-grow.mp4", M, H, { id: "s14-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const leaf = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19C5 10.5 10.5 5 20 4C19.5 13.5 14 19 5 19Z"/><path d="M5 19L13.5 10.5"/></svg>`;
    return `${m.frame}
<div class="mcap" id="s14-mcap">LIVE · DECIDUOUS · YEAR 0 TO 10</div>
<div class="wm" id="s14-wm"><svg viewBox="0 0 1920 170"><text x="960" y="130" text-anchor="middle">How a Tree Eats Air</text></svg></div>
<div class="tag"><span id="s14-w1">air</span><span class="dot" id="s14-d1">·</span><span id="s14-w2">water</span><span class="dot" id="s14-d2">·</span><span id="s14-w3">light</span></div>
<div class="row" style="top:748px"><div class="url" id="s14-url">${leaf}exp-trees-xo-v814b31.dev.apps.hello-xo.nl</div></div>
<div class="row" style="top:822px"><div class="credit" id="s14-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div></div>`;
  },
  extra(ctx) {
    return clip(ctx, "close-grow.mp4", M, H, { id: "s14-m", start: ctx.seg.start, dur: ctx.seg.dur }).video;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const vw = document.getElementById("s14-m-vw");
    tl.fromTo([$("#s14-m"), vw], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" }, S + 0.05);
    k.rise($("#s14-mcap"), S + 0.4, { y: 6, dur: 0.5 });
    // the HUD year follows the clip, as in the opening: year 0, then one more on each +1 yr press
    k.counter(S, "YEAR", 0, 0.3);
    [9, 26, 42, 59, 75, 92, 108, 125, 141, 158].forEach((f, i) => k.counter(S + f / 30 + 0.04, "YEAR", i + 1, 0.25));
    const g = k.word(seg, "How");
    const text = $("#s14-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, g - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, g + 0.6);
    tl.fromTo($("#s14-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, g - 0.35);
    const w = [k.word(seg, "air", 1), k.word(seg, "water"), k.word(seg, "light")];
    k.rise($("#s14-w1"), w[0] - 0.1, { y: 14, dur: 0.6 });
    k.rise([$("#s14-d1"), $("#s14-w2")], w[1] - 0.12, { y: 14, dur: 0.6, stagger: 0.06 });
    k.rise([$("#s14-d2"), $("#s14-w3")], w[2] - 0.12, { y: 14, dur: 0.6, stagger: 0.06 });
    k.rise($("#s14-url"), k.word(seg, "watch") - 0.15, { y: 16, dur: 0.7 });
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s14-credit"), end + 0.4, { y: 12, dur: 0.9, ease: "power2.out" });
  },
  sfx(ctx) {
    const end = ctx.seg.voStart + ctx.seg.vo.duration;
    return [{ name: "pencil", at: ctx.word("How") - 0.3, vol: 0.14 }, { name: "seal", at: end + 0.45, vol: 0.22 }];
  },
};
