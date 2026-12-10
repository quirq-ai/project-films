// 06 · Through the wall. The live tunneling bench at the app's own 0.5x setting
// (tun-launch-half.mp4, 10 Dec 2026, page x 0 to 1224, y 55 to 711): Launch is pressed at
// 0.4 s; the 0.61 eV packet meets the 0.76 eV, 0.60 nm wall, the white classical dot bounces
// back, and the part of the wave beyond the wall settles at "22% through" (predicted 21.9%).
// Callouts on "wall" (the barrier), "ball" (the classical dot, followed as it moves) and
// "fifth" (the transmitted part and its label).

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 110, y: 236, w: 1100 }, H = 590;
const s = 1100 / 1224;
const X = (x) => Math.round(M.x + x * s), Y = (y) => Math.round(M.y + (y - 55) * s);
const CX = M.x + M.w + 42;

export default {
  id: "06",
  css: CALLOUT_CSS("s06") + `
#s06 .cap { left: ${CX}px; width: ${1810 - CX}px; }
#s06-ov .cl-t { position: absolute; font: italic var(--serif-w) 27px/1.2 var(--serif); color: #a9c2ff; white-space: nowrap; }
`,
  html(ctx) {
    const m = clip(ctx, "s06-tun.mp4", M, H, { id: "s06-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(ctx.seg.fig, "TUNNELING · 0.5x · LIVE")}
${m.frame}
${ctx.cap("s06c", { big: "22%", unit: "got through", title: "Through the wall", line: "the bench predicted 21.9%" })}`;
  },
  extra(ctx) {
    const m = clip(ctx, "s06-tun.mp4", M, H, { id: "s06-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const edge = M.x + M.w;
    // the barrier, page x 632 to 655, y 367 to 607
    const b = { x: X(626), y: Y(361), w: X(661) - X(626), h: Y(613) - Y(361) }, y1 = Y(560);
    // the classical dot at scene 5.0 s (page 579, 414); it moves left about 85 page px a second
    const dot = { x: X(579), y: Y(414) };
    // the part beyond the wall, page x 680 to 1200 at y 382, with its "% through" label
    const c3 = { cx: X(935), cy: Y(382), rx: 250, ry: 42 };
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s06-c1" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="8"/>
  <path pathLength="100" class="cl" id="s06-l1a" d="M${b.x + b.w + 2} ${y1}H${edge}"/>
  <path pathLength="100" class="cp" id="s06-l1b" d="M${edge + 6} ${y1}H${edge + 32}"/>
  <g id="s06-g2"><circle pathLength="100" class="cl" id="s06-c2" cx="${dot.x}" cy="${dot.y}" r="17"/></g>
  <ellipse pathLength="100" class="cl" id="s06-c3" cx="${c3.cx}" cy="${c3.cy}" rx="${c3.rx}" ry="${c3.ry}"/>
  <path pathLength="100" class="cl" id="s06-l3a" d="M${c3.cx + c3.rx + 2} ${c3.cy}H${edge}"/>
  <path pathLength="100" class="cp" id="s06-l3b" d="M${edge + 6} ${c3.cy}H${edge + 32}"/>
</svg>
<div class="cl-t" id="s06-t2" style="left:${dot.x - 62}px;top:${dot.y + 34}px">bounced back</div>
<div class="callout-label" id="s06-t1" style="left:${CX}px;top:${y1 - 19}px">wall 0.76 eV, electron 0.61 eV</div>
<div class="callout-label" id="s06-t3" style="left:${CX}px;top:${c3.cy - 19}px">the part that got through</div>`;
    return `${m.video}\n${overlay("s06-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s06-m"), $("s06-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    // "wall": the packet meets it from about S + 1.8
    const t1 = k.word(seg, "wall") - 0.15;
    k.draw([$("s06-c1")], t1, 0.5, 0, "power2.inOut");
    k.draw([$("s06-l1a")], t1 + 0.4, 0.3, 0, "power2.out");
    k.draw([$("s06-l1b")], t1 + 0.68, 0.12, 0, "power2.out");
    k.rise($("s06-t1"), t1 + 0.7, { y: 10, dur: 0.45 });
    // "ball": the ring rides on the classical dot, page x 579 at S + 5.0, 85 page px a second left
    const t2 = k.word(seg, "ball") - 0.25, v = -85 * (1100 / 1224);
    const x0 = (t2 - (S + 5.0)) * v, x1 = (S + 6.6 - (S + 5.0)) * v;
    tl.fromTo([$("s06-g2"), $("s06-t2")], { x: x0 }, { x: x1, duration: S + 6.6 - t2, ease: "none" }, t2);
    k.draw([$("s06-c2")], t2, 0.35, 0, "power2.out");
    k.rise($("s06-t2"), t2 + 0.25, { y: 6, dur: 0.4 });
    tl.fromTo([$("s06-c2"), $("s06-t2")], { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, S + 6.25);
    // "fifth": the far side, and the number under the line
    const t3 = k.word(seg, "fifth") - 0.3;
    tl.fromTo([$("s06-c1"), $("s06-l1a"), $("s06-l1b"), $("s06-t1")], { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, t3 - 0.3);
    k.draw([$("s06-c3")], t3, 0.5, 0, "power2.inOut");
    k.draw([$("s06-l3a")], t3 + 0.4, 0.25, 0, "power2.out");
    k.draw([$("s06-l3b")], t3 + 0.63, 0.12, 0, "power2.out");
    k.rise($("s06-t3"), t3 + 0.65, { y: 10, dur: 0.45 });
    k.capBlock("s06c", t3 + 0.2);
  },
};
