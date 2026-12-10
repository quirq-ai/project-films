// 01 · Half an hour. The hook: the real week on book.quirq.dev (captured live, 10 Dec 2026),
// cropped to its grid of open half hours. The mount rises in tight and eases back while
// OPEN SLOTS counts up to the live 43; on "pick" a ring draws round one half hour
// (Tuesday, 1:00pm).

import { mount } from "./_mount.mjs";

// The week grid below its header (the header's date range is cut away), 1x capture pixels.
const CROP = { x: 461, y: 246, w: 958, h: 520 };
const M = { x: 330, y: 210, w: 1180 };

export default {
  id: "01",
  css: `
#s01 .live { position: absolute; left: 120px; top: 168px; display: flex; align-items: center; gap: 14px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s01 .live b { font-weight: 500; color: var(--link); }
#s01 .live i { display: block; width: 40px; height: 1.5px; background: var(--line); }
#s01 .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--link); }
`,
  html(ctx) {
    const m = mount(ctx, "live-week@2x.png", CROP, M, { id: "s01-m" });
    const x0 = m.X(668), y0 = m.Y(421), x1 = m.X(782), y1 = m.Y(459);
    return `<div class="live" id="s01-live"><span class="dot"></span><b>LIVE</b><i></i><span>BOOK.QUIRQ.DEV · 10 DEC 2026</span></div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s01-ring" x="${x0 - 9}" y="${y0 - 9}" width="${x1 - x0 + 18}" height="${y1 - y0 + 18}" rx="12"/>
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, S + 0.05);
    // tight on Tuesday, then back to the whole grid, then a slow drift
    const cam = $("#s01-m-cam");
    tl.fromTo(cam, { scale: 1.16, xPercent: -6, yPercent: -2, transformOrigin: "40% 40%" }, { scale: 1, xPercent: 0, yPercent: 0, duration: 3.2, ease: "power3.inOut" }, S);
    tl.fromTo(cam, { scale: 1 }, { scale: 1.025, duration: Math.max(0.2, T - 3.2), ease: "none", immediateRender: false }, S + 3.2);
    tl.fromTo($("#s01-live"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.15);
    k.counter(S + 0.35, "OPEN SLOTS", 43, 2.6);
    const pick = k.word(seg, "pick");
    k.draw([$("#s01-ring")], pick - 0.1, 0.7, 0, "power2.inOut");
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [
      { name: "tick", at: S + 0.6, vol: 0.18 },
      { name: "tick", at: S + 1.5, vol: 0.18 },
      { name: "tick", at: S + 2.6, vol: 0.2 },
      { name: "pencil", at: ctx.word("pick") - 0.05, vol: 0.2 },
    ];
  },
};
