// 05 · Stir. The live app, Free exploration in the Dye view (10 Dec 2026), recorded frame by
// frame at 1x: a real mouse drag across the box 0.67 s in (page (560, 720) through
// (700, 560), (860, 520), (1000, 600) to (1080, 720), over 0.83 s). The stroke's own path
// draws in step with the drag; a drag adds a push of pointer movement × 24 × stir strength
// (fluid.ts:160 to :166, page.tsx:66). On "curls" the eddy at top left is ringed where the dye
// turns (dye is a passive tracer, fluid.ts:138 to :144); it drifts left about 32 px a second
// (tracked in the clip). The HUD follows the app's own Re readout, which in a closed box uses
// the fastest flow (page.tsx:68): 363 before, 5,284 at its peak, 2,130 at 4.0 s, 1,231 at the end.

import { clip, overlay, halo, badge, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 110, y: 222, w: 1240 }, H = 645;
const PTS = [[401.5, 748.6], [609.8, 510.6], [847.8, 451.1], [1056, 570.1], [1175, 748.6]];
const head = (x, y, t, k = 15) =>
  `M${(x - k * Math.cos(t - 0.45)).toFixed(1)} ${(y - k * Math.sin(t - 0.45)).toFixed(1)}L${x} ${y}L${(x - k * Math.cos(t + 0.45)).toFixed(1)} ${(y - k * Math.sin(t + 0.45)).toFixed(1)}`;

export default {
  id: "05",
  css: CALLOUT_CSS("s05"),
  html(ctx) {
    const m = clip(ctx, "stir.mp4", M, H, { id: "s05-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(ctx.seg.fig, "STIR · FREE EXPLORATION · DYE · LIVE")}
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "stir.mp4", M, H, { id: "s05-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const d = "M" + PTS.map((p) => p.join(" ")).join("L");
    const [a, b] = [PTS[3], PTS[4]];
    const end = head(b[0], b[1], Math.atan2(b[1] - a[1], b[0] - a[0]));
    const ed = { x: 507, y: 344, rx: 183, ry: 100 };
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${halo("s05-st", "path", `d="${d}"`)}
  ${halo("s05-sh", "path", `d="${end}"`)}
  ${badge("s05-b1", 1, PTS[0][0] - 28, PTS[0][1] + 6)}
  <g id="s05-g2">${halo("s05-ed", "ellipse", `cx="${ed.x}" cy="${ed.y}" rx="${ed.rx}" ry="${ed.ry}"`)}${badge("s05-b2", 2, ed.x + ed.rx - 18, ed.y + ed.ry - 26)}</g>
</svg>
<div class="li" id="s05-i1" style="left:${M.x + M.w + 40}px;top:300px"><b>1</b><span>a push: pointer movement<br>× 24 × stir strength</span></div>
<div class="li" id="s05-i2" style="left:${M.x + M.w + 40}px;top:438px"><b>2</b><span>dye only rides along,<br>so eddies show up</span></div>`;
    return `${m.video}\n${overlay("s05-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s05-m"), $("s05-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    // the drag in the clip: frame 20 to 45 at 30 fps
    const d0 = S + 20 / 30, d1 = S + 45 / 30;
    k.draw([$("s05-st-h"), $("s05-st")], d0, d1 - d0, 0, "none");
    k.draw([$("s05-sh-h"), $("s05-sh")], d1 - 0.02, 0.18, 0, "power2.out");
    tl.fromTo($("s05-b1"), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, d0 + 0.1);
    k.rise($("s05-i1"), d0 + 0.25, { y: 10, dur: 0.5 });
    // the stroke lets go once the push has spread
    tl.fromTo([$("s05-st-h"), $("s05-st"), $("s05-sh-h"), $("s05-sh")], { opacity: 1 }, { opacity: 0.35, duration: 0.6, ease: "none", immediateRender: false }, k.word(seg, "leaving"));
    // "curls": the eddy at top left, drifting left with the flow
    const tc = k.word(seg, "curls") - 0.15;
    k.draw([$("s05-ed-h"), $("s05-ed")], tc, 0.55, 0, "power2.inOut");
    tl.fromTo($("s05-b2"), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, tc + 0.35);
    k.rise($("s05-i2"), tc + 0.2, { y: 10, dur: 0.5 });
    tl.fromTo($("s05-g2"), { x: 0 }, { x: -32 * (S + T - tc), duration: S + T - tc, ease: "none" }, tc);
    // the app's own Re readout (closed box: the fastest flow)
    k.counter(S + 0.05, "REYNOLDS NUMBER", 363, 0.5);
    k.counter(S + 0.70, "REYNOLDS NUMBER", 5284, 0.37);
    k.counter(S + 1.25, "REYNOLDS NUMBER", 2130, 2.75);
    k.counter(S + 4.1, "REYNOLDS NUMBER", 1231, 2.8);
  },
  sfx(ctx) {
    return [{ name: "whoosh", at: ctx.seg.start + 20 / 30, vol: 0.12 }];
  },
};
