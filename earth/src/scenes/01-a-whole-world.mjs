// 01 · A whole world. The open: the live app on its home view, the globe turning under a
// real drag (spin.mp4, recorded 10 Dec 2026 in headless Chrome with the GPU on, 1.0 to 10.4 s,
// cut as spin-open.mp4: page y 0 to 870, so the globe's credit row is out of frame). The
// name and three plain facts settle in the margin (CesiumJS from the settings dialog, the
// home camera's 14,000 km from Globe @1176 and the live readout, Esri from Globe @860). On
// "Spin" an arc traces the turn; on "search" a ring finds the search field.

import { M, COL, clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const H = 625; // 1600x870 at 0.71875
const s = M.w / 1600;
const X = (x) => Math.round(M.x + x * s), Y = (y) => Math.round(M.y + y * s);

export default {
  id: "01",
  css: CALLOUT_CSS("s01") + `
#s01 .name { position: absolute; left: ${COL}px; top: 226px; font: var(--display-w) 92px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s01 .sub { position: absolute; left: ${COL + 4}px; top: 340px; font: italic var(--serif-w) 31px/1.25 var(--serif); color: var(--ink2); white-space: nowrap; }
#s01-ov .stack { top: 470px; }
`,
  html(ctx) {
    const m = clip(ctx, "spin-open.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${m.frame}
<div class="name" id="s01-name">XO Earth</div>
<div class="sub" id="s01-sub">the whole planet,<br>in a browser tab</div>`;
  },
  extra(ctx) {
    const m = clip(ctx, "spin-open.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    // the globe's disc in the clip: centre about page (845, 525), radius about 440
    const cx = X(845), cy = Y(525), r = Math.round(440 * s) + 26;
    const a0 = (-150 * Math.PI) / 180, a1 = (-40 * Math.PI) / 180;
    const p0 = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)], p1 = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)];
    const ang = a1 + Math.PI / 2;
    const head = (x, y, t, k = 14) => `M${(x - k * Math.cos(t - 0.45)).toFixed(1)} ${(y - k * Math.sin(t - 0.45)).toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}L${(x - k * Math.cos(t + 0.45)).toFixed(1)} ${(y - k * Math.sin(t + 0.45)).toFixed(1)}`;
    const spin = `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)}A${r} ${r} 0 0 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}${head(p1[0], p1[1], ang)}`;
    // the search field: page (328, 14) to (708, 50)
    const inner = `<svg class="callouts onimg" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="cl" id="s01-c1" d="${spin}"/>
  <rect pathLength="100" class="cl" id="s01-c2" x="${X(322)}" y="${Y(9)}" width="${X(714) - X(322)}" height="${Y(55) - Y(9)}" rx="14"/>
</svg>
<div class="stack" id="s01-stack">
  <div class="row" id="s01-k1"><b>3D GLOBE</b> · CESIUMJS</div>
  <div class="row" id="s01-k2">HOME VIEW · <b>14,000 KM</b> UP</div>
  <div class="row" id="s01-k3">IMAGERY · <b>ESRI</b></div>
</div>`;
    return `${m.video}\n${overlay("s01-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s01-m"), $("s01-m-vw")], { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.out" }, S);
    k.rise($("s01-name"), S + 0.15, { y: 16, dur: 0.8 });
    k.rise($("s01-sub"), k.word(seg, "planet") - 0.1, { y: 10, dur: 0.6 });
    k.rise([$("s01-k1"), $("s01-k2"), $("s01-k3")], k.word(seg, "globe") - 0.15, { y: 10, dur: 0.5, stagger: 0.2 });
    k.draw([$("s01-c1")], k.word(seg, "Spin") - 0.1, 0.8, 0, "power2.inOut");
    k.draw([$("s01-c2")], k.word(seg, "search") - 0.1, 0.5, 0, "power2.out");
    tl.fromTo([$("s01-c1"), $("s01-c2")], { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, S + T - 0.8);
  },
};
