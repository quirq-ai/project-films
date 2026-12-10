// 01 · Two galaxies (the hook). The live Collision preset, recorded frame by frame from the
// deployed app (10 Dec 2026) and played at 1.5x: two disks swing through each other and come
// out trailing tidal tails. The callouts land on "past" (the two cores in their close pass)
// and on "tails" (the tails, traced where they are in that frame).

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 110, y: 236, w: 1380 }, H = 532;
// page px (1600x1000) to screen: the clip shows x 0 to 1600, y 191 to 808
const X = (x) => Math.round(M.x + x * 0.8625), Y = (y) => Math.round(M.y + (y - 191) * 0.8625);

export default {
  id: "01",
  css: CALLOUT_CSS("s01"),
  html(ctx) {
    const m = clip(ctx, "collision-open.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `<div class="fig" id="s01-fig"><span>LIVE</span><i></i><span>COLLISION PRESET · 1.5x · 10 DEC 2026</span></div>
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "collision-open.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    // frame 85 of the capture ("past"): the two cores overlap near page (795, 495)
    const c1 = { cx: X(795), cy: Y(495), rx: 104, ry: 60 };
    // frame 198 ("tails"): the orange tail arcs right of its core, the blue one left of its core
    const t1 = `M${X(500)} ${Y(360)}Q${X(470)} ${Y(560)} ${X(330)} ${Y(615)}`;
    const t2 = `M${X(990)} ${Y(470)}Q${X(1080)} ${Y(560)} ${X(1180)} ${Y(700)}`;
    const ly1 = c1.cy, ly2 = Y(690);
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" class="cl" id="s01-c1" cx="${c1.cx}" cy="${c1.cy}" rx="${c1.rx}" ry="${c1.ry}"/>
  <path pathLength="100" class="cl" id="s01-l1a" d="M${c1.cx + c1.rx + 6} ${ly1}H${M.x + M.w}"/>
  <path pathLength="100" class="cp" id="s01-l1b" d="M${M.x + M.w + 6} ${ly1}H${M.x + M.w + 32}"/>
  <path pathLength="100" class="cl" id="s01-c2a" d="${t1}"/>
  <path pathLength="100" class="cl" id="s01-c2b" d="${t2}"/>
  <path pathLength="100" class="cl" id="s01-l2a" d="M${X(1180) + 8} ${ly2}H${M.x + M.w}"/>
  <path pathLength="100" class="cp" id="s01-l2b" d="M${M.x + M.w + 6} ${ly2}H${M.x + M.w + 32}"/>
</svg>
<div class="callout-label" id="s01-t1" style="left:${M.x + M.w + 42}px;top:${ly1 - 19}px">2 × 2,100 stars</div>
<div class="callout-label" id="s01-t2" style="left:${M.x + M.w + 42}px;top:${ly2 - 19}px">tidal tails</div>`;
    return `${m.video}\n${overlay("s01-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s01-m"), $("s01-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.02);
    k.rise($("s01-fig"), S + 0.1, { y: 8, dur: 0.5 });
    // "past": the close pass, then the ring lets go as the cores separate
    const t1 = k.word(seg, "past") - 0.18;
    k.draw([$("s01-c1")], t1, 0.5, 0, "power2.inOut");
    k.draw([$("s01-l1a")], t1 + 0.3, 0.4, 0, "power2.out");
    k.draw([$("s01-l1b")], t1 + 0.68, 0.15, 0, "power2.out");
    k.rise($("s01-t1"), t1 + 0.7, { y: 10, dur: 0.5 });
    tl.fromTo([$("s01-c1"), $("s01-l1a")], { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "none", immediateRender: false }, t1 + 1.25);
    tl.fromTo([$("s01-l1b"), $("s01-t1")], { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, t1 + 2.7);
    // "into long tails": both tails traced where they stretch out; the label follows "tails"
    const t2 = k.word(seg, "into") - 0.05, t3 = k.word(seg, "tails");
    k.draw([$("s01-c2a"), $("s01-c2b")], t2, 0.55, 0.15, "power2.inOut");
    k.draw([$("s01-l2a")], t3 - 0.14, 0.3, 0, "power2.out");
    k.draw([$("s01-l2b")], t3 + 0.13, 0.15, 0, "power2.out");
    k.rise($("s01-t2"), t3 + 0.16, { y: 10, dur: 0.45 });
  },
};
