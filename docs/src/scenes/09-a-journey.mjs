// 09 · A journey. A real recording of the live page Try it: your first build (10 Dec 2026, 2x,
// viewport 1600 x 700): Run this step is pressed on each of the five steps in turn (0.30, 1.98,
// 3.83, 10.54 and 11.33 s) and each replays from first-build.json, then ticks off (1.87, 3.17,
// 9.87, 10.6 and 12.57 s); the test step takes its six seconds. A ring marks each press, the HUD
// counts the steps done, and the five steps collect in the margin on "five", ticking as the
// page does: getting a repo and running it underlined on their words. On "recorded" the
// terminal's own footer is underlined: one recorded run, 2026-10-21.

import { clip, overlay, CALLOUT_CSS, dot, uline, label } from "./_kit.mjs";

const CROP = { x: 0, y: 0, w: 1100, h: 562 };
const M = { x: 140, y: 220, w: 1276 };
const rec = (ctx) => clip(ctx, "journey.mp4", CROP, M, { id: "s09-m", start: ctx.seg.start, dur: ctx.seg.dur, capW: 1100, capH: 562 });
// presses (seconds into the recording, 1x point) and when each step ticks off
const PRESS = [[0.3, 127, 266], [1.98, 127, 503], [3.83, 127, 469], [10.54, 127, 476], [11.33, 127, 522]];
const DONE = [1.87, 3.17, 9.87, 10.6, 12.57];
const STEPS = ["Get the repo", "See what it builds", "Build and test it", "Read the results", "Run it"];

export default {
  id: "09",
  css: `${CALLOUT_CSS("s09")}
#s09-ov .st { position: absolute; left: 1452px; display: flex; align-items: center; gap: 14px; white-space: nowrap; }
#s09-ov .st .n { width: 34px; height: 34px; border-radius: 50%; border: 2px solid var(--link); display: flex; align-items: center; justify-content: center; font: 600 16px/1 "JetBrains Mono", monospace; color: var(--link); position: relative; background: var(--bg); }
#s09-ov .st .n .ck { position: absolute; left: -2px; top: -2px; width: 34px; height: 34px; display: block; }
#s09-ov .st .n svg { display: block; width: 34px; height: 34px; }
#s09-ov .st .n svg circle { fill: var(--link); }
#s09-ov .st .n svg path { fill: none; stroke: var(--bg); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#s09-ov .st .t { font: italic var(--serif-w) 27px/1.2 var(--serif); color: var(--link); position: relative; }
#s09-ov .st .t i { position: absolute; left: 0; right: 0; bottom: -3px; height: 2px; background: var(--link); transform-origin: 0 50%; transform: scaleX(0); }
`,
  html(ctx) {
    return `${ctx.fig(5, "A JOURNEY · LIVE, 10 DEC 2026")}
${rec(ctx).frame}`;
  },
  extra(ctx) {
    const m = rec(ctx);
    const { X, Y } = m;
    const tick = `<svg viewBox="0 0 34 34"><circle cx="17" cy="17" r="17"/><path d="M10.5 17.5l4.5 4.5 8.5-9"/></svg>`;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${PRESS.map(([, x, y], i) => dot(`s09-p${i}`, X(x), Y(y), 34)).join("\n  ")}
  ${uline("s09-u", X(550), X(721), Y(531))}
</svg>
${STEPS.map((t, i) => `<div class="st" id="s09-s${i}" style="top:${292 + i * 62}px"><span class="n">${i + 1}<span class="ck" id="s09-k${i}">${tick}</span></span><span class="t">${t}<i id="s09-i${i}"></i></span></div>`).join("\n")}
${label("s09-t", 1452, Y(521) - 20, "one recorded run")}`;
    return `${m.video}\n${overlay("s09-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const PRESS = [0.3, 1.98, 3.83, 10.54, 11.33];
    const DONE = [1.87, 3.17, 9.87, 10.6, 12.57];
    tl.fromTo([$("s09-m"), $("s09-m-vw")], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, S);
    // a ring on each press, gone as the step starts to replay
    PRESS.forEach((p, i) => {
      k.draw([$(`s09-p${i}`)], S + p - 0.08, 0.3, 0, "power2.out");
      tl.fromTo($(`s09-p${i}`), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, S + p + 0.5);
    });
    // the five steps collect in the margin on "five"; each ticks when the page ticks it
    const five = k.word(seg, "five") - 0.1;
    for (let i = 0; i < 5; i++) {
      k.rise($(`s09-s${i}`), five + i * 0.09, { y: 10, dur: 0.45 });
      const at = Math.max(S + DONE[i], five + i * 0.09 + 0.3);
      tl.fromTo($(`s09-k${i}`), { opacity: 0, scale: 0.5, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, at);
    }
    k.strike([$("s09-i0")], k.word(seg, "getting") - 0.05, 0.4, 0);
    k.strike([$("s09-i4")], k.word(seg, "running") - 0.05, 0.4, 0);
    // the terminal's footer, on "recorded"
    const r = k.word(seg, "recorded") - 0.1;
    k.draw([$("s09-u")], r, 0.4, 0, "power2.inOut");
    k.rise($("s09-t"), r + 0.15, { y: 8, dur: 0.4 });
    // steps done, as the page ticks them
    k.counter(S, "STEPS · DONE", 0, 0.01);
    DONE.forEach((d, i) => k.counter(S + d, "STEPS · DONE", i + 1, 0.3));
  },
  sfx(ctx) {
    return [1.87, 3.17, 9.87, 10.6, 12.57].map((d) => ({ name: "tick", at: ctx.seg.start + d, vol: 0.16 }));
  },
};
