// 01 · Forty-seven of fifty. The hook: the live Activity tab of the team space quirq/quirq
// (hub.quirq.dev, captured 10 Dec 2026, not signed in). The mount rises in tight on its
// filter and eases back to the feed while the HUD counts the project's 118 activities; a
// ring draws round "All 50" on "fifty", then round "Agents 47" on "forty-seven".

import { mount } from "./_mount.mjs";

// The tab's filter and the newest rows, 1x capture pixels.
const CROP = { x: 284, y: 214, w: 972, h: 500 };
const M = { x: 334, y: 220, w: 1252 };

export default {
  id: "01",
  css: `
#s01 .live { position: absolute; left: 120px; top: 168px; display: flex; align-items: center; gap: 14px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s01 .live b { font-weight: 500; color: var(--link); }
#s01 .live i { display: block; width: 40px; height: 1.5px; background: var(--line); }
#s01 .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--link); }
`,
  html(ctx) {
    // rings live inside the camera, in the mount's own pixels, so they follow the push-in
    const s = M.w / CROP.w;
    const lx = (x) => Math.round((x - CROP.x) * s), ly = (y) => Math.round((y - CROP.y) * s);
    const ring = (id, x0, y0, x1, y1) => `<rect pathLength="100" id="${id}" x="${lx(x0) - 9}" y="${ly(y0) - 9}" width="${lx(x1) - lx(x0) + 18}" height="${ly(y1) - ly(y0) + 18}" rx="14"/>`;
    const h = Math.round(CROP.h * s);
    const extra = `<svg class="callouts" viewBox="0 0 ${M.w} ${h}" width="${M.w}" height="${h}">${ring("s01-all", 294, 226, 362, 252)}${ring("s01-agents", 458, 226, 550, 252)}</svg>`;
    const m = mount(ctx, "live-activity@2x.png", CROP, M, { id: "s01-m", extra });
    return `<div class="live" id="s01-live"><span class="dot"></span><b>LIVE</b><i></i><span>HUB.QUIRQ.DEV/QUIRQ/QUIRQ · ACTIVITY · 10 DEC 2026</span></div>
${m.html}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, S + 0.05);
    // tight on the filter, then back to the feed, then a slow drift
    const cam = $("#s01-m-cam");
    tl.fromTo(cam, { scale: 1.5, transformOrigin: "0% 0%" }, { scale: 1, duration: 3.4, ease: "power3.inOut" }, S);
    tl.fromTo(cam, { scale: 1 }, { scale: 1.02, duration: Math.max(0.2, T - 3.4), ease: "none", immediateRender: false }, S + 3.4);
    tl.fromTo($("#s01-live"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.15);
    k.counter(S + 0.3, "ACTIVITY · QUIRQ/QUIRQ", 118, 2.4);
    k.draw([$("#s01-all")], k.word(seg, "fifty") - 0.1, 0.6, 0, "power2.inOut");
    k.draw([$("#s01-agents")], k.word(seg, "forty-seven") - 0.1, 0.7, 0, "power2.inOut");
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [
      { name: "tick", at: S + 0.6, vol: 0.16 },
      { name: "tick", at: S + 1.5, vol: 0.16 },
      { name: "pencil", at: ctx.word("fifty") - 0.05, vol: 0.18 },
      { name: "pencil", at: ctx.word("forty-seven") - 0.05, vol: 0.2 },
    ];
  },
};
