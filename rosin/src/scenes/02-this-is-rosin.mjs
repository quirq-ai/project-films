// 02 · This is Rosin (paper). The violin from 01 settles under the name: "Rosin" draws its
// outline on "Rosin" and fills (its box reaches into the dek's line only by the font's
// descent: "Rosin" has no descender, so that overlap is allowed); the promise (the app's
// byline "learn the violin", index.html:37, with the portfolio's "one note at a time") sits
// under it on "learn". The live scan
// (turn.mp4, 10 Dec 2026) waits on its first frame, then is dragged so it tips on its side,
// showing the ribs and the depth of the scan, on "scanned in 3D", and back. The drag is on
// empty space, so nothing plays. A turning arrow marks the move.

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";
import { CLIP } from "./_clips.mjs";

const C = CLIP.turn;
const CROP = { x: 180, y: 40, w: 1360, h: 580 };
const M = { x: 475, y: 460, w: 970 };

const parts = (ctx) => clip(ctx, C.file, CROP, M, { id: "s02-m", start: ctx.seg.start + C.delay, dur: ctx.seg.dur - C.delay, mediaStart: C.ms, poster: "turn-0@2x.png" });

export default {
  id: "02",
  css: CALLOUT_CSS("s02") + `
#s02 .wm { position: absolute; left: 0; right: 0; top: 150px; height: 230px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 200px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2200; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 374px; text-align: center; font: italic var(--serif-w) 40px/1.2 var(--serif); color: var(--ink2); }
#s02 .side { left: 110px; top: 610px; }
`,
  html(ctx) {
    const m = parts(ctx);
    return `<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 230"><text x="960" y="180" text-anchor="middle" data-layout-allow-overlap>Rosin</text></svg></div>
<div class="dek" id="s02-dek">learn the violin, one note at a time</div>
${m.frame}
<div class="mcap side" id="s02-side">THE SCAN, LIVE<br>DRAGGED TO TURN<br>10 DEC 2026</div>`;
  },
  extra(ctx) {
    const m = parts(ctx);
    const x = M.x + M.w + 40, y0 = M.y + 70, y1 = M.y + m.h - 70;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
<path pathLength="100" class="cp" id="s02-turn" d="M${x},${y0} C${x + 70},${y0 + 60} ${x + 70},${y1 - 60} ${x},${y1} M${x + 4},${y1 - 22} L${x},${y1} L${x + 24},${y1 + 4}"/>
</svg>
<div class="callout-label" id="s02-t" style="left:${x + 72}px;top:${(y0 + y1) / 2 - 20}px">in 3D</div>`;
    return `${m.video}\n${overlay("s02-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s02-m"), $("s02-m-vw")], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    const text = el.querySelector("#s02-wm text");
    const w0 = k.word(seg, "Rosin");
    tl.fromTo(text, { strokeDashoffset: 2200, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.35);
    k.rise($("s02-dek"), k.word(seg, "learn") - 0.1, { y: 14, dur: 0.8 });
    const sc = k.word(seg, "scanned");
    k.draw([$("s02-turn")], sc - 0.5, 0.8, 0, "power2.inOut");
    k.rise($("s02-t"), sc - 0.2, { y: 10, dur: 0.5 });
    k.fade($("s02-side"), sc - 0.3, 0.6);
  },
};
