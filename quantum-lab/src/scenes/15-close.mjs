// 15 · Close (dawn). The callback: the double slit's screen in a small mount, the steady beam
// piling dots into stripes, live (slit-beam.mp4 from 3.0 s, page x 280 to 1210, y 365 to
// 665). The name draws its outline on "Quantum" and fills; "seven experiments · solved live ·
// in the browser" lands on its words; the live address follows; the maker's credit settles
// under it (Made by QuirqAI, with the quirq mark) as the voice ends. Then stillness while the
// music resolves.

import { clip } from "./_kit.mjs";

const M = { x: 560, y: 156, w: 800 }, H = 258;

export default {
  id: "15",
  css: `
#s15 .mcap { position: absolute; left: ${M.x}px; top: ${M.y + H + 16}px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s15 .wm { position: absolute; left: 0; right: 0; top: 476px; height: 170px; }
#s15 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s15 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 150px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 2600; paint-order: stroke; }
#s15 .tag { position: absolute; left: 0; right: 0; top: 652px; display: flex; justify-content: center; gap: 22px; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s15 .tag .dot { color: var(--muted); font-style: normal; }
#s15 .row { position: absolute; left: 0; right: 0; display: flex; justify-content: center; }
#s15 .url { display: inline-flex; align-items: center; gap: 14px; padding: 12px 26px 12px 22px; border: 2px solid var(--link); border-radius: 999px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s15 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; }
#s15 .credit { display: inline-flex; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; white-space: nowrap; }
#s15 .credit svg { width: 30px; height: 30px; }
#s15 .credit .tile { fill: var(--ink); }
#s15 .credit .q { fill: var(--bg); }
#s15 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s15 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const m = clip(ctx, "s15-beam.mp4", M, H, { id: "s15-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const wave = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12c2.2-6.5 4.4-6.5 6.6 0s4.4 6.5 6.6 0 4.4-6.5 6.6 0"/></svg>`;
    return `${m.frame}
<div class="mcap" id="s15-mcap">LIVE · DOUBLE SLIT · STEADY BEAM</div>
<div class="wm" id="s15-wm"><svg viewBox="0 0 1920 170"><text x="960" y="130" text-anchor="middle">Quantum Lab</text></svg></div>
<div class="tag"><span id="s15-w1">seven experiments</span><span class="dot" id="s15-d1">·</span><span id="s15-w2">solved live</span><span class="dot" id="s15-d2">·</span><span id="s15-w3">in the browser</span></div>
<div class="row" style="top:748px"><div class="url" id="s15-url">${wave}exp-quantum-lab-xo-w6w3vwr.dev.apps.hello-xo.nl</div></div>
<div class="row" style="top:822px"><div class="credit" id="s15-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div></div>`;
  },
  extra(ctx) {
    return clip(ctx, "s15-beam.mp4", M, H, { id: "s15-m", start: ctx.seg.start, dur: ctx.seg.dur }).video;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const vw = document.getElementById("s15-m-vw");
    tl.fromTo([$("#s15-m"), vw], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" }, S + 0.05);
    k.rise($("#s15-mcap"), S + 0.4, { y: 6, dur: 0.5 });
    const q = k.word(seg, "Quantum");
    const text = $("#s15-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, q - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, q + 0.6);
    tl.fromTo($("#s15-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, q - 0.35);
    const w = ["seven", "solved", "browser"].map((x) => k.word(seg, x));
    k.rise($("#s15-w1"), w[0] - 0.1, { y: 14, dur: 0.6 });
    k.rise([$("#s15-d1"), $("#s15-w2")], w[1] - 0.12, { y: 14, dur: 0.6, stagger: 0.06 });
    k.rise([$("#s15-d2"), $("#s15-w3")], w[2] - 0.2, { y: 14, dur: 0.6, stagger: 0.06 });
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s15-url"), end - 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s15-credit"), end + 0.5, { y: 12, dur: 0.9, ease: "power2.out" });
  },
  sfx(ctx) {
    const end = ctx.seg.voStart + ctx.seg.vo.duration;
    return [{ name: "pencil", at: ctx.word("Quantum") - 0.3, vol: 0.14 }, { name: "seal", at: end + 0.55, vol: 0.22 }];
  },
};
