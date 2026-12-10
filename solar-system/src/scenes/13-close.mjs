// 13 · Close (dawn). The callback: the opening orbits return in a small mount, live at 31.6
// days a second (orbits.mp4 frames 30 to 329, cropped to the inner planets and Saturn). The
// name draws its outline on "Solar" and fills; "the sky on a clock" lands on "sky", "the next
// eclipse, one click away" on "next"; the live address arrives on "click"; the maker's credit
// settles under it (Made by QuirqAI, with the quirq mark) as the voice ends. Then stillness
// while the music resolves. The HUD keeps the clip's clock: orbits frame 30 is day 9,873.4,
// then 31.6228 / 30 days a frame.

import { clip } from "./_kit.mjs";

const M = { x: 560, y: 156, w: 800 }, H = 258;

export default {
  id: "13",
  css: `
#s13 .mcap { position: absolute; left: ${M.x}px; top: ${M.y + H + 16}px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s13 .wm { position: absolute; left: 0; right: 0; top: 476px; height: 170px; }
#s13 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s13 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 150px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 2600; paint-order: stroke; }
#s13 .tag { position: absolute; left: 0; right: 0; top: 652px; display: flex; justify-content: center; gap: 22px; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s13 .tag .dot { color: var(--muted); font-style: normal; }
#s13 .row { position: absolute; left: 0; right: 0; display: flex; justify-content: center; }
#s13 .url { display: inline-flex; align-items: center; gap: 14px; padding: 12px 26px 12px 22px; border: 2px solid var(--link); border-radius: 999px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s13 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; }
#s13 .credit { display: inline-flex; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; white-space: nowrap; }
#s13 .credit svg { width: 30px; height: 30px; }
#s13 .credit .tile { fill: var(--ink); }
#s13 .credit .q { fill: var(--bg); }
#s13 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s13 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const m = clip(ctx, "close.mp4", M, H, { id: "s13-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const orbit = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.6"/><ellipse cx="12" cy="12" rx="10" ry="4.6" transform="rotate(-24 12 12)"/></svg>`;
    return `${m.frame}
<div class="mcap" id="s13-mcap">LIVE · 31.6 DAYS A SECOND</div>
<div class="wm" id="s13-wm"><svg viewBox="0 0 1920 170"><text x="960" y="130" text-anchor="middle">Solar System</text></svg></div>
<div class="tag"><span id="s13-w1">the sky on a clock</span><span class="dot" id="s13-d1">·</span><span id="s13-w2">the next eclipse, <span id="s13-w3" style="display:inline-block">one click away</span></span></div>
<div class="row" style="top:748px"><div class="url" id="s13-url">${orbit}exp-solar-system-xo-rtkmqz2.dev.apps.hello-xo.nl</div></div>
<div class="row" style="top:822px"><div class="credit" id="s13-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div></div>`;
  },
  extra(ctx) {
    return clip(ctx, "close.mp4", M, H, { id: "s13-m", start: ctx.seg.start, dur: ctx.seg.dur }).video;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const vw = document.getElementById("s13-m-vw");
    tl.fromTo([$("#s13-m"), vw], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" }, S + 0.05);
    k.rise($("#s13-mcap"), S + 0.4, { y: 6, dur: 0.5 });
    const g = k.word(seg, "Solar");
    const text = $("#s13-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, g - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, g + 0.6);
    tl.fromTo($("#s13-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, g - 0.35);
    k.rise($("#s13-w1"), k.word(seg, "sky") - 0.2, { y: 14, dur: 0.6 });
    k.rise([$("#s13-d1"), $("#s13-w2")], k.word(seg, "next") - 0.15, { y: 14, dur: 0.6, stagger: 0.06 });
    k.rise($("#s13-w3"), k.word(seg, "one") - 0.12, { y: 14, dur: 0.6 });
    k.rise($("#s13-url"), k.word(seg, "click") - 0.1, { y: 16, dur: 0.7 });
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s13-credit"), end + 0.4, { y: 12, dur: 0.9, ease: "power2.out" });
    // the HUD keeps the clip's own clock
    const tAt = (f) => Math.floor(9873.41 + (f * 31.6228) / 30);
    k.counter(S, "DAYS SINCE J2000", tAt(18), 0.6);
    for (let f = 21; f <= Math.floor(T * 30); f += 3) k.counter(S + (f - 3) / 30, "DAYS SINCE J2000", tAt(f), 0.1);
  },
  sfx(ctx) {
    const end = ctx.seg.voStart + ctx.seg.vo.duration;
    return [{ name: "pencil", at: ctx.word("Solar") - 0.3, vol: 0.14 }, { name: "seal", at: end + 0.45, vol: 0.22 }];
  },
};
