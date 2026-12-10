// 01 · A few lines. The open is the live app's own blank page ("Make room for a thought.",
// index.html:63), recorded in this film's session (10 Dec 2026, tools/session/run.log): five
// pen strokes make a paper plane. The clip is the canvas region (page x 311 to 1565, y 100 to
// 770) at 1:1, held on its first frame for 0.64 s so the page sits blank while the narrator
// starts. The HUD counts each stroke as the pen lifts (the session's marks, run.log).

import { clip } from "./_kit.mjs";

const M = { x: 333, y: 205, w: 1254 }, H = 670;
const PAD = 0.64; // f01-plane.mp4 starts with 0.64 s of its first frame
// pen down and up in the recording (run.log, "plane n down/up"), in seconds
const DOWN = [0.762, 1.638, 2.371, 2.787, 3.22];

export default {
  id: "01",
  css: `
#s01 .mcap { position: absolute; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const m = clip(ctx, "f01-plane.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${m.frame}
<div class="mcap" id="s01-cap" style="left:${M.x}px;top:${M.y - 40}px">PAPER · LIVE, 10 DEC 2026</div>`;
  },
  extra(ctx) {
    return clip(ctx, "f01-plane.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur }).video;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s01-m"), $("s01-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" }, S + 0.02);
    tl.fromTo($("s01-cap"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" }, S + 0.5);
    // the HUD ticks as each stroke lands (f01 time = recording time + 0.64)
    [1.525, 2.259, 2.675, 3.108, 3.674].forEach((u, i) => k.counter(S + 0.64 + u + 0.04, "STROKES", i + 1, 0.25));
  },
  sfx(ctx) {
    // the fifth waits 30 ms so it does not overlap the second on the same sfx track
    return DOWN.map((d, i) => ({ name: "pencil", at: ctx.seg.start + PAD + d + (i === 4 ? 0.03 : 0), vol: i === 0 ? 0.16 : 0.11 }));
  },
};
