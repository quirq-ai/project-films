// 07 · Timeline. The live Timeline view ("The long arc of invention", 10 Dec 2026). On
// "replay" a real recording of Replay history plays, sped up 7 times (the app steps one
// distinct year every 320 ms, 128 years in all; the 41 s of playback run here in 5.9 s), over
// the still of the same view, which it ends on. Callouts sit on an overlay above the clip and
// stay on fixed parts of the page: the Replay button, the 13 lane names, the first mark
// (Earliest Known Stone Tool Traditions) and the year readout, ringed as it reaches 2023 CE.

import { mount, clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

// the view below its eyebrow (1x capture pixels); replay-7x.mp4 is this crop at 1160 x 634
const CROP = { x: 60, y: 136, w: 1500, h: 820 };
const M = { x: 130, y: 214, w: 1160 };
const s = M.w / CROP.w;
const X = (x) => +(M.x + (x - CROP.x) * s).toFixed(1), Y = (y) => +(M.y + (y - CROP.y) * s).toFixed(1);
const R = (b) => `x="${X(b.x)}" y="${Y(b.y)}" width="${(b.w * s).toFixed(1)}" height="${(b.h * s).toFixed(1)}"`;
// timeline.boxes.json, padded
const BOX = {
  play: { x: 973.7, y: 164.9, w: 144.5, h: 46 },
  year: { x: 1118, y: 162, w: 117, h: 51 },
  lanes: { x: 68, y: 402, w: 110, h: 532 },
};
const FIRST = { x: 184, y: 791.1 };
const ROWS = [
  { k: "REPLAY HISTORY · SHOWN AT 7×", v: "128 distinct years, in order" },
  { k: "LANES", v: "13, one per domain" },
  { k: "FROM · C. 3.3 TO 2.6 MILLION BCE", v: "Earliest Known Stone Tool Traditions" },
  { k: "TO · THE NEWEST ENTRY", v: "2023 CE" },
];

const clipAt = (ctx) => ctx.word("replay") - 0.28;

export default {
  id: "07",
  css: CALLOUT_CSS("s07") + `
#s07 .row { left: 1340px; width: 470px; }
#s07 .row .v { font-size: 30px; }
`,
  html(ctx) {
    const m = mount(ctx, "timeline@2x.png", CROP, M, { id: "s07-m" });
    return `${ctx.fig(ctx.seg.fig, "THE TIMELINE, REPLAYED · LIVE, 10 DEC 2026")}
${m.html}
${ROWS.map((r, i) => `<div class="row" id="s07-r${i}" style="top:${230 + i * 106}px"><div class="k">${r.k}</div><div class="v">${r.v}</div></div>`).join("\n")}`;
  },
  extra(ctx) {
    const h = Math.round(CROP.h * s);
    const t = clipAt(ctx);
    const video = clip(ctx, "replay-7x.mp4", M, h, { id: "s07-m", start: t, dur: 5.9 });
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s07-play" ${R(BOX.play)} rx="10"/>
  <rect pathLength="100" class="cl" id="s07-lanes" ${R(BOX.lanes)} rx="8"/>
  <circle pathLength="100" class="cl" id="s07-first" cx="${X(FIRST.x)}" cy="${Y(FIRST.y)}" r="13"/>
  <rect pathLength="100" class="cl" id="s07-year" ${R(BOX.year)} rx="8"/>
</svg>`;
    return `${video}\n${overlay("s07-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const W = (w) => k.word(seg, w);
    const vw = $("s07-m-vw");
    tl.fromTo([$("s07-m"), vw], { y: 18 }, { y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("s07-m"), { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "power3.out" }, S + 0.05);
    k.rise(el.querySelector(".fig"), S + 0.15, { y: 8, dur: 0.5 });
    // the clip takes over on "replay" and hands back to the still it ends on
    const c = W("replay") - 0.28;
    tl.fromTo(vw, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, c);
    k.draw([$("s07-play")], W("replay") - 0.1, 0.45, 0, "power2.out");
    tl.fromTo($("s07-play"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, W("lane") - 0.4);
    k.rise(el.querySelector("#s07-r0"), W("replay") + 0.1, { y: 10, dur: 0.5 });
    k.draw([$("s07-lanes")], W("lane") - 0.15, 0.6, 0, "power2.inOut");
    k.rise(el.querySelector("#s07-r1"), W("lane"), { y: 10, dur: 0.5 });
    tl.fromTo($("s07-lanes"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, W("stone") - 0.4);
    k.draw([$("s07-first")], W("stone") - 0.1, 0.45, 0, "power2.out");
    k.rise(el.querySelector("#s07-r2"), W("stone"), { y: 10, dur: 0.5 });
    k.draw([$("s07-year")], W("2023.") - 0.15, 0.45, 0, "power2.out");
    k.rise(el.querySelector("#s07-r3"), W("2023.") - 0.05, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: clipAt(ctx) + 0.02, vol: 0.13 }];
  },
};
