// 06 · Tune. Two live clips side by side (10 Dec 2026, Vorticity view, each restarted and run to
// t* 30 first), each with its real slider moved with the arrow keys: left, viscosity up to
// 0.00300, Re 42, and the wake lies still (measured: no swing at all); right, inlet speed up to
// 1.20 at the default viscosity, Re 720, and it swings every 0.849 t* (measured; 1.713 at
// Re 360). The first run opens alone, centred, and moves left on "inlet" as the second joins.
// The HUD shows the app's own readout: 42 as the first run appears, 720 on "inlet".

import { clip, still, overlay, halo, CALLOUT_CSS, PAGE } from "./_kit.mjs";

const W = 820, H = 425, s = W / 1172;
const L = { x: 110, y: 236, w: W }, R = { x: 990, y: 236, w: W };
const head = (x, y, t, k = 13) =>
  `M${(x - k * Math.cos(t - 0.45)).toFixed(1)} ${(y - k * Math.sin(t - 0.45)).toFixed(1)}L${x} ${y}L${(x - k * Math.cos(t + 0.45)).toFixed(1)} ${(y - k * Math.sin(t + 0.45)).toFixed(1)}`;

export default {
  id: "06",
  css: CALLOUT_CSS("s06"),
  html(ctx) {
    const a = clip(ctx, "re42.mp4", L, H, { id: "s06-l", start: ctx.seg.start, dur: ctx.seg.dur });
    const b = clip(ctx, "re720.mp4", R, H, { id: "s06-r", start: ctx.seg.start, dur: ctx.seg.dur });
    const sl = still(ctx, "tune-42@2x.png", PAGE, { x: 56, y: 651, w: 236, h: 62 }, { x: L.x, y: 716, w: 400 }, { id: "s06-sl" });
    const sr = still(ctx, "tune-720@2x.png", PAGE, { x: 56, y: 752, w: 236, h: 62 }, { x: R.x, y: 716, w: 400 }, { id: "s06-sr" });
    return `${ctx.fig(ctx.seg.fig, "TUNE · TWO LIVE RUNS · VORTICITY")}
${a.frame}
${b.frame}
${sl.html}
${sr.html}
<div class="callout-label" id="s06-t1" style="left:${L.x + 440}px;top:744px">the wake lies still</div>
<div class="callout-label" id="s06-t2" style="left:${R.x + 440}px;top:726px">a swing every 0.85 t*,<br>was 1.71</div>`;
  },
  extra(ctx) {
    const a = clip(ctx, "re42.mp4", L, H, { id: "s06-l", start: ctx.seg.start, dur: ctx.seg.dur });
    const b = clip(ctx, "re720.mp4", R, H, { id: "s06-r", start: ctx.seg.start, dur: ctx.seg.dur });
    const fx0 = Math.round(L.x + 470 * s), fx1 = Math.round(L.x + 1110 * s), fy = Math.round(L.y + 320 * s);
    const dx = Math.round(R.x + 900 * s), dy0 = Math.round(R.y + 200 * s), dy1 = Math.round(R.y + 550 * s);
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${halo("s06-c1", "path", `d="M${fx0} ${fy}L${fx1} ${fy}${head(fx1, fy, 0)}"`)}
  ${halo("s06-c2", "path", `d="M${dx} ${dy0}L${dx} ${dy1}${head(dx, dy1, Math.PI / 2)}${head(dx, dy0, -Math.PI / 2)}"`)}
</svg>`;
    return `${a.video}\n${b.video}\n${overlay("s06-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const tv = k.word(seg, "viscosity") - 0.2;
    tl.fromTo([$("s06-l"), $("s06-l-vw")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    k.counter(S + 0.05, "REYNOLDS NUMBER", 42, 0.9);
    k.rise($("s06-sl"), tv, { y: 14, dur: 0.55 });
    const ts = k.word(seg, "still") - 0.2;
    k.draw([$("s06-c1-h"), $("s06-c1")], ts, 0.6, 0, "power2.inOut");
    k.rise($("s06-t1"), ts + 0.3, { y: 10, dur: 0.5 });
    // the first run waits centred, then moves left to make room for the second on "inlet"
    const tin = k.word(seg, "inlet"), DX = 440; // DX: how far right of its slot the first run starts
    const left = [$("s06-l"), $("s06-l-vw"), $("s06-sl"), $("s06-t1"), $("s06-c1-h"), $("s06-c1")];
    tl.fromTo(left, { x: DX }, { x: 0, duration: 0.85, ease: "power3.inOut" }, tin - 0.45);
    const ti = tin + 0.12;
    tl.fromTo([$("s06-r"), $("s06-r-vw")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, ti);
    k.rise($("s06-sr"), ti + 0.15, { y: 14, dur: 0.55 });
    k.counter(ti + 0.2, "REYNOLDS NUMBER", 720, 0.6);
    const tw = k.word(seg, "swings") - 0.15;
    k.draw([$("s06-c2-h"), $("s06-c2")], tw, 0.5, 0, "power2.inOut");
    k.rise($("s06-t2"), k.word(seg, "twice") - 0.15, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("Reynolds") - 0.05, vol: 0.16 }, { name: "tick", at: ctx.word("inlet") - 0.02, vol: 0.16 }];
  },
};
