// 14 · Close (paper). The callback: the open's march returns in a band mount (battle-march.mp4,
// all 10 s, cropped to 560x181 from (1040, 262) and scaled to 800x258 so no HUD shows, cut as
// close-army.mp4 with its last frame held 2.8 s): the foot soldiers pour through the gap in the
// first ridge below the right Kaurava camp and the elephants follow them. The name draws its
// outline on "Kurukshetra" and fills; "build · call down the astras · fight as a hero" lands word
// by word; the live address arrives as the line ends; a courtesy credit for the CC0 heroes and
// sounds settles under it (README.md:630 to :638; no maker credit: the game and its README name
// none). Then stillness while the music resolves.

import { clip } from "./_kit.mjs";

const M = { x: 560, y: 156, w: 800 }, H = 258;
const DELAY = 1.6; // the clip starts this long into the scene

export default {
  id: "14",
  css: `
#s14 .mcap { position: absolute; left: ${M.x}px; top: ${M.y + H + 16}px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s14 .wm { position: absolute; left: 0; right: 0; top: 470px; height: 170px; }
#s14 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s14 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 132px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 2600; paint-order: stroke; }
#s14 .tag { position: absolute; left: 0; right: 0; top: 646px; display: flex; justify-content: center; gap: 22px; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s14 .tag .dot { color: var(--muted); font-style: normal; }
#s14 .row { position: absolute; left: 0; right: 0; display: flex; justify-content: center; }
#s14 .url { display: inline-flex; align-items: center; gap: 14px; padding: 12px 26px 12px 22px; border: 2px solid var(--link); border-radius: 999px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s14 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s14 .credit { display: inline-flex; align-items: baseline; gap: 16px; padding: 8px 24px; white-space: nowrap; }
#s14 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s14 .credit .name { font: italic var(--serif-w) 30px/1 var(--serif); color: var(--ink); }
`,
  html(ctx) {
    const m = clip(ctx, "close-army.mp4", M, H, { id: "s14-m", start: ctx.seg.start + DELAY, dur: ctx.seg.dur - DELAY });
    // a bow with an arrow on the string
    const icon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3c6 3 6 15 0 18"/><path d="M7 3v18"/><path d="M3 12h17"/><path d="M17 9l3 3-3 3"/></svg>`;
    return `${m.frame}
<div class="mcap" id="s14-mcap">THE OPEN, AGAIN · DAY 10, THE RIGHT KAURAVA CAMP</div>
<div class="wm" id="s14-wm"><svg viewBox="0 0 1920 170"><text x="960" y="124" text-anchor="middle">Kurukshetra</text></svg></div>
<div class="tag"><span id="s14-w1">build</span><span class="dot" id="s14-d1">·</span><span id="s14-w2">call down the astras</span><span class="dot" id="s14-d2">·</span><span id="s14-w3">fight as a hero</span></div>
<div class="row" style="top:744px"><div class="url" id="s14-url">${icon}kurukshetra-xo-zx9msi5.dev.apps.hello-xo.nl</div></div>
<div class="row" style="top:820px"><div class="credit" id="s14-credit"><span class="by">CREDIT</span><span class="name">Heroes from the CC0 KayKit Adventurers pack, sounds from Kenney.</span></div></div>`;
  },
  extra(ctx) {
    return clip(ctx, "close-army.mp4", M, H, { id: "s14-m", start: ctx.seg.start + DELAY, dur: ctx.seg.dur - DELAY }).video;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const vw = document.getElementById("s14-m-vw");
    tl.fromTo([$("#s14-m"), vw], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, S + 1.3);
    k.rise($("#s14-mcap"), S + 1.8, { y: 6, dur: 0.5 });
    const g = k.word(seg, "Kurukshetra");
    const text = $("#s14-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, g - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, g + 0.6);
    tl.fromTo($("#s14-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, g - 0.35);
    k.rise($("#s14-w1"), k.word(seg, "build") - 0.1, { y: 14, dur: 0.6 });
    k.rise([$("#s14-d1"), $("#s14-w2")], k.word(seg, "call") - 0.12, { y: 14, dur: 0.6, stagger: 0.06 });
    k.rise([$("#s14-d2"), $("#s14-w3")], k.word(seg, "fight") - 0.12, { y: 14, dur: 0.6, stagger: 0.06 });
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s14-url"), end - 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s14-credit"), end + 0.5, { y: 12, dur: 0.9, ease: "power2.out" });
  },
  sfx(ctx) {
    const end = ctx.seg.voStart + ctx.seg.vo.duration;
    return [{ name: "pencil", at: ctx.word("Kurukshetra") - 0.3, vol: 0.14 }, { name: "seal", at: end + 0.55, vol: 0.22 }];
  },
};
