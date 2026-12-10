// 11 · Close (dawn). The tree at dusk, live (dusk.mp4: the Dusk control at its height, camera
// circling), beside the name, the line, the address, the tree scan's CC BY 4.0 credit
// (README:11-14, required by its licence) and the maker's mark (the repo is quirq-ai/heartwood).

import { clip, CLIP_CSS } from "./_clip.mjs";

const CROP = { x: 0, y: 0, w: 1280, h: 800 };
const M = { x: 130, y: 222, w: 1000 };

export default {
  id: "11",
  css: `${CLIP_CSS}
#s11 .side { position: absolute; left: 1222px; top: 236px; width: 590px; }
#s11 .name { font: var(--display-w) 118px/0.9 var(--display); color: var(--ink); white-space: nowrap; }
#s11 .rule { height: 2px; background: var(--ink); margin: 26px 0 24px; transform-origin: 0 50%; }
#s11 .tag { font: italic var(--serif-w) 32px/1.25 var(--serif); color: var(--ink2); max-width: 560px; }
#s11 .open { margin-top: 34px; }
#s11 .open b { display: block; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); margin-bottom: 12px; }
#s11 .open span { display: block; font: 500 23px/1.2 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
#s11 .lic { margin-top: 34px; font: var(--serif-w) 24px/1.35 var(--serif); color: var(--ink2); max-width: 560px; }
#s11 .credit { position: absolute; left: 1222px; top: 812px; display: flex; align-items: center; gap: 16px; }
#s11 .credit svg { width: 48px; height: 48px; }
#s11 .credit .tile { fill: var(--ink); }
#s11 .credit .q { fill: var(--bg); }
#s11 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s11 .credit .name { font: 400 34px/1 "Instrument Serif", serif; color: var(--ink); }
`,
  html(ctx) {
    const c = clip(ctx, { id: "s11", file: "dusk.mp4", CROP, M, rate: 0.92 });
    return `<div class="cam" id="s11-cam">
  ${c.frame}
  <div class="side">
    <div class="name" id="s11-name">Heartwood</div>
    <div class="rule" id="s11-rule"></div>
    <div class="tag" id="s11-tag">An old tree with a heartbeat, waiting for your song.</div>
    <div class="open" id="s11-open"><b>OPEN IT</b><span>liftoff-7-xo-sscay4t.apps.hello-xo.nl</span></div>
    <div class="lic" id="s11-lic">Tree scan “tree_360_8-1” by wanghongtao, CC BY 4.0.</div>
  </div>
  <div class="credit" id="s11-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>
</div>`;
  },
  extra(ctx) {
    return clip(ctx, { id: "s11", file: "dusk.mp4", CROP, M, rate: 0.92 }).video;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const byId = (i) => document.getElementById(i);
    const cams = [$("#s11-cam"), byId("s11-vcam")].filter(Boolean);
    tl.fromTo(cams, { scale: 1.03, y: 10 }, { scale: 1, y: 0, duration: 1.2, ease: "expo.out" }, S);
    tl.fromTo($("#s11-frame"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S);
    tl.fromTo(byId("s11-win"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.02);
    const tName = k.word(seg, "heartwood") - 0.15;
    tl.fromTo($("#s11-name"), { opacity: 0, y: 26, clipPath: "inset(0 0 100% 0)" }, { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.65, ease: "power3.out" }, tName);
    k.strike($("#s11-rule"), tName + 0.3, 0.8);
    k.rise($("#s11-tag"), k.word(seg, "an") - 0.1, { y: 14 });
    k.rise($("#s11-open"), k.word(seg, "open") - 0.1, { y: 14 });
    k.rise($("#s11-lic"), k.word(seg, "open") + 0.6, { y: 12 });
    k.rise($("#s11-credit"), k.word(seg, "something") + 0.2, { y: 12 });
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("something") + 0.25, vol: 0.22 }];
  },
};
