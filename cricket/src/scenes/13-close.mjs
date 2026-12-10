// 13 · Close (paper). The callback: the open's Stump cam returns in a band mount (bowled2-auto.mp4
// from 6.25 s, cut as close.mp4, its last frame held), timed so the ball reaches the stumps on
// "knocked". The name draws its outline on "Boundary" and fills; "bowl · bat · or just watch"
// lands word by word; the live address arrives as the line ends; the character credit from
// projects.json settles under it (no maker credit: the game names none). Then stillness while
// the music resolves.

import { clip } from "./_kit.mjs";

const M = { x: 560, y: 156, w: 800 }, H = 258;
const DELAY = 1.6; // the clip starts this long into the scene

export default {
  id: "13",
  css: `
#s13 .mcap { position: absolute; left: ${M.x}px; top: ${M.y + H + 16}px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s13 .wm { position: absolute; left: 0; right: 0; top: 470px; height: 170px; }
#s13 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s13 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 132px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 2600; paint-order: stroke; }
#s13 .tag { position: absolute; left: 0; right: 0; top: 646px; display: flex; justify-content: center; gap: 22px; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s13 .tag .dot { color: var(--muted); font-style: normal; }
#s13 .row { position: absolute; left: 0; right: 0; display: flex; justify-content: center; }
#s13 .url { display: inline-flex; align-items: center; gap: 14px; padding: 12px 26px 12px 22px; border: 2px solid var(--link); border-radius: 999px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s13 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; }
#s13 .credit { display: inline-flex; align-items: baseline; gap: 16px; padding: 8px 24px; white-space: nowrap; }
#s13 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s13 .credit .name { font: italic var(--serif-w) 30px/1 var(--serif); color: var(--ink); }
`,
  html(ctx) {
    const m = clip(ctx, "close.mp4", M, H, { id: "s13-m", start: ctx.seg.start + DELAY, dur: ctx.seg.dur - DELAY });
    // a ball over three stumps
    const icon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 21V9M12 21V9M17 21V9M6 7.5h5M13 7.5h5"/><circle cx="19.5" cy="15" r="2.6"/></svg>`;
    return `${m.frame}
<div class="mcap" id="s13-mcap">THE OPEN, AGAIN · STUMP CAM AT 0.3x</div>
<div class="wm" id="s13-wm"><svg viewBox="0 0 1920 170"><text x="960" y="124" text-anchor="middle">Boundary Line Cricket</text></svg></div>
<div class="tag"><span id="s13-w1">bowl</span><span class="dot" id="s13-d1">·</span><span id="s13-w2">bat</span><span class="dot" id="s13-d2">·</span><span id="s13-w3">or just watch</span></div>
<div class="row" style="top:744px"><div class="url" id="s13-url">${icon}cricket-xo-5q01wvx.dev.apps.hello-xo.nl</div></div>
<div class="row" style="top:820px"><div class="credit" id="s13-credit"><span class="by">CREDIT</span><span class="name">Characters from the CC0 KayKit Adventurers pack.</span></div></div>`;
  },
  extra(ctx) {
    const v = clip(ctx, "close.mp4", M, H, { id: "s13-m", start: ctx.seg.start + DELAY, dur: ctx.seg.dur - DELAY }).video;
    return v.replace("object-fit:cover", "object-fit:cover;object-position:50% 68%");
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const vw = document.getElementById("s13-m-vw");
    tl.fromTo([$("#s13-m"), vw], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, S + 1.3);
    k.rise($("#s13-mcap"), S + 1.8, { y: 6, dur: 0.5 });
    const g = k.word(seg, "Boundary");
    const text = $("#s13-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, g - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, g + 0.6);
    tl.fromTo($("#s13-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, g - 0.35);
    k.rise($("#s13-w1"), k.word(seg, "bowl") - 0.1, { y: 14, dur: 0.6 });
    k.rise([$("#s13-d1"), $("#s13-w2")], k.word(seg, "bat") - 0.12, { y: 14, dur: 0.6, stagger: 0.06 });
    k.rise([$("#s13-d2"), $("#s13-w3")], k.word(seg, "or") - 0.12, { y: 14, dur: 0.6, stagger: 0.06 });
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s13-url"), end - 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s13-credit"), end + 0.5, { y: 12, dur: 0.9, ease: "power2.out" });
  },
  sfx(ctx) {
    const end = ctx.seg.voStart + ctx.seg.vo.duration;
    return [{ name: "pencil", at: ctx.word("Boundary") - 0.3, vol: 0.14 }, { name: "seal", at: end + 0.55, vol: 0.22 }];
  },
};
