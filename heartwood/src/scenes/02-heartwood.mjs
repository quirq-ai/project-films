// 02 · Heartwood. The live page from the start (open.mp4): the intro card with its Begin
// button, then the tree and its rings. The left column names the three things you can do,
// each on the narrator's word: play it music, tap it, write it a song (README:3-5, 41-43).
// The crop leaves out the hint toast and the control dock at the foot of the page.

import { clip, CLIP_CSS } from "./_clip.mjs";

const CROP = { x: 0, y: 30, w: 1280, h: 642 };
const M = { x: 570, y: 210, w: 1220 };

export default {
  id: "02",
  css: `${CLIP_CSS}
#s02 .side { position: absolute; left: 120px; top: 262px; width: 390px; }
#s02 .name { font: var(--display-w) 98px/0.9 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .rule { height: 2px; background: var(--ink); margin: 26px 0 36px; transform-origin: 0 50%; }
#s02 .row { margin-bottom: 30px; }
#s02 .row b { display: block; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--link); margin-bottom: 10px; }
#s02 .row span { display: block; font: italic var(--serif-w) 34px/1.15 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    const c = clip(ctx, { id: "s02", file: "open.mp4", CROP, M });
    return `<div class="fig" id="s02-fig"><span>THE PAGE</span><i></i><span>LIVE, 10 DEC 2026</span></div>
<div class="cam" id="s02-cam">
  ${c.frame}
  <div class="side">
    <div class="name" id="s02-name">Heartwood</div>
    <div class="rule" id="s02-rule"></div>
    <div class="row" id="s02-r1"><b>PLAY IT MUSIC</b><span>and it pulses</span></div>
    <div class="row" id="s02-r2"><b>TAP IT</b><span>and it sings back</span></div>
    <div class="row" id="s02-r3"><b>WRITE IT A SONG</b><span>of your own</span></div>
  </div>
</div>`;
  },
  extra(ctx) {
    return clip(ctx, { id: "s02", file: "open.mp4", CROP, M }).video;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const byId = (i) => document.getElementById(i);
    const cams = [$("#s02-cam"), byId("s02-vcam")].filter(Boolean);
    tl.fromTo(cams, { scale: 1.03, y: 10 }, { scale: 1, y: 0, duration: 1.1, ease: "expo.out" }, S);
    tl.fromTo(cams, { scale: 1 }, { scale: 1.01, duration: T - 1.1, ease: "none", immediateRender: false }, S + 1.1);
    tl.fromTo($("#s02-frame"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S);
    tl.fromTo(byId("s02-win"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, S + 0.02);
    k.fade($("#s02-fig"), S + 0.4, 0.5);
    const tName = k.word(seg, "heartwood") - 0.15;
    tl.fromTo($("#s02-name"), { opacity: 0, y: 26, clipPath: "inset(0 0 100% 0)" }, { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.6, ease: "power3.out" }, tName);
    k.strike($("#s02-rule"), tName + 0.25, 0.7);
    k.rise($("#s02-r1"), k.word(seg, "play") - 0.1, { y: 16 });
    k.rise($("#s02-r2"), k.word(seg, "tap") - 0.1, { y: 16 });
    k.rise($("#s02-r3"), k.word(seg, "write") - 0.1, { y: 16 });
  },
};
