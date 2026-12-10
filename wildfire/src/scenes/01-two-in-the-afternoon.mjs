// 01 · Two in the afternoon (the hook). The live default run, recorded frame by frame from
// the deployed app (10 Dec 2026): from the 14:00 ignition to midnight, three minutes of the
// app's own timeline per video frame, with its clock beside it (the header's em dash is
// cropped out). Callouts: the ignition on "starts" (its time on "two"), the wind on
// "south-west wind", the burning west flank on "edge", the clock's 00:00 on "midnight".
// The HUD follows the clip's own "Area burned", 0 to 2,248 acres.

import { clip, overlay, CALLOUT_CSS, MAP_CSS, head } from "./_kit.mjs";

const M = { x: 110, y: 212, w: 1120 }, H = 650; // hook.mp4 is 1120 x 650: clip px = screen px
const C = { x: 1290, y: 212, w: 390 }, HC = 120; // hook-clock.mp4, the app's clock at 2.5x
const sx = (x) => M.x + x, sy = (y) => M.y + y;

export default {
  id: "01",
  css: CALLOUT_CSS("s01") + MAP_CSS("s01"),
  html(ctx) {
    const m = clip(ctx, "hook.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const c = clip(ctx, "hook-clock.mp4", C, HC, { id: "s01-c", start: ctx.seg.start, dur: ctx.seg.dur });
    return `<div class="fig" id="s01-fig"><span>LIVE</span><i></i><span>RIDGELINE FIRE · SYNTHETIC SCENARIO · 10 DEC 2026</span></div>
${m.frame}
${c.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "hook.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const c = clip(ctx, "hook-clock.mp4", C, HC, { id: "s01-c", start: ctx.seg.start, dur: ctx.seg.dur });
    // the ignition cross sits at clip (399, 575) in every frame
    const ig = { x: sx(399), y: sy(575) };
    // the wind: an arrow from the south-west over open ground left of the fire
    const w0 = { x: sx(46), y: sy(560) }, w1 = { x: sx(206), y: sy(400) };
    const wa = Math.atan2(w1.y - w0.y, w1.x - w0.x);
    // "edge" (frame 201): the west flank burns along clip x 205 to 235, y 200 to 420
    const e = { x: sx(221), y: sy(318) };
    // the clock's 00:00 (clock clip x 246 to 356, y 24 to 61)
    const k0 = { x: C.x + 238, y: C.y + 18, w: 128, h: 50 };
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <circle pathLength="100" class="cl" id="s01-c1" cx="${ig.x}" cy="${ig.y}" r="24"/>
  <path pathLength="100" class="cl" id="s01-c2" d="M${w0.x} ${w0.y}L${w1.x} ${w1.y}${head(w1.x, w1.y, wa, 16)}"/>
  <ellipse pathLength="100" class="cl" id="s01-c3" cx="${e.x}" cy="${e.y}" rx="38" ry="118"/>
  <rect pathLength="100" class="cp" id="s01-c4" x="${k0.x}" y="${k0.y}" width="${k0.w}" height="${k0.h}" rx="8"/>
</svg>
<div class="ml r" id="s01-t1" style="left:${ig.x - 34 - 260}px;width:260px;top:${ig.y - 18}px">ignition, 14:00</div>
<div class="ml" id="s01-t3" style="left:${e.x + 52}px;top:${e.y - 18}px">the burning edge</div>
<div class="wl" id="s01-t2" style="left:${C.x}px;top:${C.y + HC + 40}px"><svg viewBox="0 0 34 34"><path pathLength="100" id="s01-w" d="M4 30L28 6${head(28, 6, -Math.PI / 4, 11)}"/></svg><span>wind from the south-west, 24 km/h</span></div>`;
    return `${m.video}\n${c.video}\n${overlay("s01-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s01-m"), $("s01-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.02);
    tl.fromTo([$("s01-c"), $("s01-c-vw")], { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.25);
    k.rise($("s01-fig"), S + 0.1, { y: 8, dur: 0.5 });
    // "starts": the ignition; "two": its time
    k.draw([$("s01-c1")], k.word(seg, "starts") - 0.12, 0.45, 0, "power2.out");
    k.rise($("s01-t1"), k.word(seg, "two") - 0.1, { y: 8, dur: 0.45 });
    // "south-west wind": the arrow over open ground, and its reading beside the clock
    const w = k.word(seg, "south-west") - 0.1;
    k.draw([$("s01-c2")], w, 0.7, 0, "power2.inOut");
    k.draw([$("s01-w")], w + 0.15, 0.5, 0, "power2.out");
    k.rise($("s01-t2"), w + 0.2, { y: 8, dur: 0.5 });
    // the ignition and wind marks let go before the fire reaches them
    const where = k.word(seg, "Where");
    tl.fromTo([$("s01-c1"), $("s01-t1"), $("s01-c2")], { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, where - 0.2);
    // "edge": the burning west flank, then "midnight": the clock
    const e = k.word(seg, "edge") - 0.12;
    k.draw([$("s01-c3")], e, 0.5, 0, "power2.out");
    k.rise($("s01-t3"), e + 0.25, { y: 8, dur: 0.45 });
    k.draw([$("s01-c4")], k.word(seg, "midnight") - 0.12, 0.5, 0, "power2.out");
    // the HUD follows the clip's own "Area burned"
    for (const [t, v, d] of seg.cnt) k.counter(S + t, "ACRES BURNED", v, d);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("starts") - 0.05, vol: 0.18 }, { name: "tick", at: ctx.word("midnight") - 0.05, vol: 0.2 }];
  },
};
