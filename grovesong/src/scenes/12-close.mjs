// 12 · Close (dawn). The planet from above, live (close.mp4, 10 Dec 2026, interface hidden),
// still playing the song made in frame 10: its trees light with their notes as the melody
// goes round (the close's own recording of it, tools/notes.mjs group "close", picks the tune
// up from the composer on its D4 and fades out at the end). Beside it: the name, its outline
// drawn on "Grovesong" and then filled; the app's own line (index.html:173) a phrase at a
// time, on "tiny", "230" and "note"; the address; the scene's credit, as its licence asks
// (app.pretty.js:521 to :526: "TINY PLANET - STILL LIFE" by sa3d, CC BY-NC 4.0; its title has an en dash, written here with a hyphen); the maker's mark.

import { clip, CALLOUT_CSS } from "./_kit.mjs";
import { handover } from "./_clips.mjs";
import { timing } from "../film.mjs";

const CROP = { x: 140, y: 0, w: 1020, h: 800 };
const M = { x: 130, y: 162, w: 915 };

const parts = (ctx) => {
  const { segs, total } = timing();
  const h = handover(segs, total);
  return clip(ctx, "close.mp4", CROP, M, { id: "s12-m", start: ctx.seg.start, dur: ctx.seg.dur, mediaStart: h.closeMs });
};

export default {
  id: "12",
  css: CALLOUT_CSS("s12") + `
#s12 .side { position: absolute; left: 1118px; top: 214px; width: 700px; }
#s12 .wm { width: 640px; height: 132px; }
#s12 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s12 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 124px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.2; stroke-dasharray: 2600; paint-order: stroke; }
#s12 .rule { height: 2px; background: var(--ink); margin: 22px 0 24px; transform-origin: 0 50%; width: 600px; }
#s12 .tag { font: 500 19px/1.4 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--ink2); white-space: nowrap; }
#s12 .tag span { display: inline-block; }
#s12 .open { margin-top: 40px; }
#s12 .open b { display: block; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); margin-bottom: 12px; }
#s12 .open span { display: block; font: 500 22px/1.2 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
#s12 .lic { margin-top: 36px; font: var(--serif-w) 26px/1.35 var(--serif); color: var(--ink2); max-width: 640px; }
#s12 .credit { position: absolute; left: 1118px; top: 790px; display: flex; align-items: center; gap: 16px; }
#s12 .credit svg { width: 48px; height: 48px; }
#s12 .credit .tile { fill: var(--ink); }
#s12 .credit .q { fill: var(--bg); }
#s12 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s12 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); }
`,
  html(ctx) {
    const m = parts(ctx);
    return `${m.frame}
<div class="side">
  <div class="wm" id="s12-wm"><svg viewBox="0 0 640 132"><text x="0" y="104">Grovesong</text></svg></div>
  <div class="rule" id="s12-rule"></div>
  <div class="tag"><span id="s12-t1">A TINY PLANET</span> <span id="s12-t2">· 230 TREES</span> <span id="s12-t3">· 230 NOTES</span></div>
  <div class="open" id="s12-open"><b>OPEN IT</b><span>liftoff-8-xo-pr6e9fn.apps.hello-xo.nl</span></div>
  <div class="lic" id="s12-lic">Scene “TINY PLANET - STILL LIFE”<br>by sa3d, CC BY-NC 4.0.</div>
</div>
<div class="credit" id="s12-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  extra(ctx) {
    return parts(ctx).video;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const vw = document.getElementById("s12-m-vw");
    tl.fromTo([$("#s12-m"), vw], { scale: 1.03 }, { scale: 1, duration: 1.4, ease: "expo.out" }, S);
    tl.fromTo([$("#s12-m"), vw], { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, S + 0.02);
    const g = k.word(seg, "grovesong");
    const text = $("#s12-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, g - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, g + 0.55);
    k.strike($("#s12-rule"), g + 0.4, 0.8);
    k.rise($("#s12-t1"), k.word(seg, "tiny") - 0.1, { y: 10, dur: 0.5 });
    k.rise($("#s12-t2"), k.word(seg, "230") - 0.1, { y: 10, dur: 0.5 });
    k.rise($("#s12-t3"), k.word(seg, "note") - 0.1, { y: 10, dur: 0.5 });
    // the address, the scene's credit and the maker come in under "waiting in every one", so
    // the credit holds for its last four and a half seconds
    const w = k.word(seg, "waiting");
    k.rise($("#s12-open"), w + 0.05, { y: 14 });
    k.rise($("#s12-lic"), w + 0.45, { y: 12 });
    k.rise($("#s12-credit"), w + 0.9, { y: 12 });
  },
  sfx(ctx) {
    const { segs, total } = timing();
    const h = handover(segs, total);
    // the close file's first note (the melody's D4) sits 0.02 s in, on the beat the composer's
    // file leaves off
    return [{ name: "grove-close", at: h.handoverAt - 0.02, vol: 0.26, track: 16 }];
  },
};
