// 11 · Close (dawn). The callback: the opening collision returns in a small mount, live at
// 1.2x. The name draws its outline on "Galaxy" and fills; "throw · collide · merge" lands
// word by word; the live address arrives on "gravity"; the maker's credit settles under it
// (Made by QuirqAI, with the quirq mark) as the voice ends. Then stillness while the music
// resolves.

import { clip } from "./_kit.mjs";

const M = { x: 560, y: 156, w: 800 }, H = 258;

export default {
  id: "11",
  css: `
#s11 .mcap { position: absolute; left: ${M.x}px; top: ${M.y + H + 16}px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s11 .wm { position: absolute; left: 0; right: 0; top: 476px; height: 170px; }
#s11 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s11 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 150px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 2600; paint-order: stroke; }
#s11 .tag { position: absolute; left: 0; right: 0; top: 652px; display: flex; justify-content: center; gap: 22px; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s11 .tag .dot { color: var(--muted); font-style: normal; }
#s11 .row { position: absolute; left: 0; right: 0; display: flex; justify-content: center; }
#s11 .url { display: inline-flex; align-items: center; gap: 14px; padding: 12px 26px 12px 22px; border: 2px solid var(--link); border-radius: 999px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s11 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; }
#s11 .credit { display: inline-flex; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; white-space: nowrap; }
#s11 .credit svg { width: 30px; height: 30px; }
#s11 .credit .tile { fill: var(--ink); }
#s11 .credit .q { fill: var(--bg); }
#s11 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s11 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const m = clip(ctx, "collision-close.mp4", M, H, { id: "s11-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const orbit = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.6"/><ellipse cx="12" cy="12" rx="10" ry="4.6" transform="rotate(-24 12 12)"/></svg>`;
    return `${m.frame}
<div class="mcap" id="s11-mcap">LIVE · COLLISION PRESET · 1.2x</div>
<div class="wm" id="s11-wm"><svg viewBox="0 0 1920 170"><text x="960" y="130" text-anchor="middle">Galaxy Sandbox</text></svg></div>
<div class="tag"><span id="s11-w1">throw</span><span class="dot" id="s11-d1">·</span><span id="s11-w2">collide</span><span class="dot" id="s11-d2">·</span><span id="s11-w3">merge</span></div>
<div class="row" style="top:748px"><div class="url" id="s11-url">${orbit}exp-galaxy-sandbox-xo-2rnfs8j.dev.apps.hello-xo.nl</div></div>
<div class="row" style="top:822px"><div class="credit" id="s11-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div></div>`;
  },
  extra(ctx) {
    return clip(ctx, "collision-close.mp4", M, H, { id: "s11-m", start: ctx.seg.start, dur: ctx.seg.dur }).video;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const vw = document.getElementById("s11-m-vw");
    tl.fromTo([$("#s11-m"), vw], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" }, S + 0.05);
    k.rise($("#s11-mcap"), S + 0.4, { y: 6, dur: 0.5 });
    const g = k.word(seg, "Galaxy");
    const text = $("#s11-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, g - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, g + 0.6);
    tl.fromTo($("#s11-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, g - 0.35);
    const w = ["throw", "collide", "merge"].map((x) => k.word(seg, x));
    k.rise($("#s11-w1"), w[0] - 0.1, { y: 14, dur: 0.6 });
    k.rise([$("#s11-d1"), $("#s11-w2")], w[1] - 0.12, { y: 14, dur: 0.6, stagger: 0.06 });
    k.rise([$("#s11-d2"), $("#s11-w3")], w[2] - 0.12, { y: 14, dur: 0.6, stagger: 0.06 });
    k.rise($("#s11-url"), k.word(seg, "gravity") - 0.15, { y: 16, dur: 0.7 });
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s11-credit"), end + 0.4, { y: 12, dur: 0.9, ease: "power2.out" });
  },
  sfx(ctx) {
    const end = ctx.seg.voStart + ctx.seg.vo.duration;
    return [{ name: "pencil", at: ctx.word("Galaxy") - 0.3, vol: 0.14 }, { name: "seal", at: end + 0.45, vol: 0.22 }];
  },
};
