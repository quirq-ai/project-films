// 01 · Five globes. The hook: a real recording of the live site (10 Dec 2026, a 2400x1000
// window, no sign-in), its orbit turning on its own. The mount crops the orbit clear of the
// hero text. The HUD counts the globes on "Five"; on "orbit" the ring they ride is traced
// over the site's own faint dashed ring (projected with the site's camera, _orbit.mjs, which
// matches this recording to about 2 px).

import { clip, overlay, two, CALLOUT_CSS } from "./_kit.mjs";
import { camera, pathOf } from "./_orbit.mjs";

const VID = { w: 2400, h: 1000 };
const CROP = { x: 890, y: 150, w: 1140, h: 700 };
const M = { x: 419, y: 216, w: 1081 };

export default {
  id: "01",
  css: CALLOUT_CSS("s01"),
  html(ctx) {
    const m = clip(ctx, "orbit-wide.mp4", VID, CROP, M, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(1, "THE XO LABS SITE · LIVE, 10 DEC 2026")}
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "orbit-wide.mp4", VID, CROP, M, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const ring = pathOf(camera(2400, 1000).ring(160).map((p) => [m.X(p.x), m.Y(p.y)]));
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${two("path", `d="${ring}"`, "s01-ring")}</svg>`;
    return `${m.video}\n${overlay("s01-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s01-m"), $("s01-m-vw")], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S);
    k.counter(k.word(seg, "Five") - 0.05, "GLOBES", 5, 0.9);
    const o = k.word(seg, "orbit") - 0.15;
    k.draw([$("s01-ring-h"), $("s01-ring")], o, 1.6, 0, "power2.inOut");
    tl.fromTo([$("s01-ring-h"), $("s01-ring")], { opacity: 1 }, { opacity: 0.55, duration: 0.8, ease: "none", immediateRender: false }, o + 2.2);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("orbit") - 0.15, vol: 0.12 }];
  },
};
