// 01 · Approach (the hook). The live landing, recorded from the deployed app on 10 Dec 2026
// after pressing Land on space-drift in the atlas, played at 0.75x: the planet swells as the
// ship flies itself in. A ring follows the planet on "planet" (its centre and radius measured
// from the clip's frames, FACTS.md) and names the folder; the bytes join it on "bytes". The
// clip is flight-hd.mp4 0.25 s to 6.2 s, cropped to x 296 to 1280, y 140 to 712.

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 110, y: 232, w: 1100 }, H = 640;
const LY = 445; // the leader's row

export default {
  id: "01",
  css: CALLOUT_CSS("s01") + `
#s01-ov .callout-label.sub { font-size: 26px; color: var(--ink2); }
`,
  html(ctx) {
    const m = clip(ctx, "hook.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `<div class="fig" id="s01-fig"><span>LIVE</span><i></i><span>LANDING ON SPACE-DRIFT · 0.75x · 10 DEC 2026</span></div>
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "hook.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const R = M.x + M.w;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <circle pathLength="100" class="cl" id="s01-ring" cx="695.8" cy="428.7" r="107.7"/>
  <line pathLength="100" class="cl" id="s01-l1a" x1="808" y1="${LY}" x2="${R}" y2="${LY}"/>
  <line pathLength="100" class="cp" id="s01-l1b" x1="${R + 6}" y1="${LY}" x2="${R + 32}" y2="${LY}"/>
</svg>
<div class="callout-label" id="s01-t1" style="left:${R + 42}px;top:${LY - 19}px">the folder space-drift/</div>
<div class="callout-label sub" id="s01-t2" style="left:${R + 42}px;top:${LY + 24}px">7,014,225 bytes</div>`;
    return `${m.video}\n${overlay("s01-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s01-m"), $("s01-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.02);
    k.rise($("s01-fig"), S + 0.1, { y: 8, dur: 0.5 });
    // "planet": the ring draws on and keeps to the planet as it grows (measured keyframes:
    // scene 0.9 s, 1.5 s, 2.2 s, 3.0 s), then lets go before the app's own landing ring shows
    const t1 = k.word(seg, "planet") - 0.15;
    const ring = $("s01-ring"), lead = $("s01-l1a");
    const keys = [
      [t1, 695.8, 428.7, 107.7, 808.3],
      [S + 1.5, 696.9, 447.7, 116.6, 819.5],
      [S + 2.2, 687.9, 452.2, 128.9, 822.6],
      [S + 3.0, 686.8, 455.6, 151.3, 843.7],
      [S + 3.4, 685.0, 460.0, 168.0, 858.0],
    ];
    for (let i = 0; i < keys.length - 1; i++) {
      const [a, cx0, cy0, r0, x0] = keys[i], [b, cx1, cy1, r1, x1] = keys[i + 1];
      tl.fromTo(ring, { attr: { cx: cx0, cy: cy0, r: r0 } }, { attr: { cx: cx1, cy: cy1, r: r1 }, duration: b - a, ease: "none", immediateRender: i === 0 }, a);
      tl.fromTo(lead, { attr: { x1: x0 } }, { attr: { x1: x1 }, duration: b - a, ease: "none", immediateRender: i === 0 }, a);
    }
    k.draw([ring], t1, 0.55, 0, "power2.inOut");
    k.draw([lead], t1 + 0.35, 0.4, 0, "power2.out");
    k.draw([$("s01-l1b")], t1 + 0.72, 0.15, 0, "power2.out");
    k.rise($("s01-t1"), t1 + 0.75, { y: 10, dur: 0.5 });
    tl.fromTo([ring, lead], { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, S + 2.9);
    // "bytes": the folder's size, as the app counted it
    k.rise($("s01-t2"), k.word(seg, "bytes") - 0.1, { y: 8, dur: 0.5 });
    // the labels clear before the dive through the clouds
    tl.fromTo([$("s01-l1b"), $("s01-t1"), $("s01-t2")], { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, S + 6.5);
  },
};
