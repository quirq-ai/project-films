// 01 · Fifty-eight repos. The hook: the Board's live overview (monitoring-lac-chi.vercel.app,
// 10 Dec 2026), every repo in the org indexed by group. The mount rises in tight on the
// products and eases back to all six groups while REPOS counts up to the live 58; on
// "Fifty-eight" a ring draws round the page's own "58 repos".

import { mount } from "./_mount.mjs";

// The overview box, 1x capture pixels (raw-board: x 225 to 1375, y 395 to 1027).
const CROP = { x: 224, y: 394, w: 1152, h: 634 };
const M = { x: 350, y: 208, w: 1220 };

export default {
  id: "01",
  css: `
#s01 .live { position: absolute; left: 120px; top: 168px; display: flex; align-items: center; gap: 14px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s01 .live b { font-weight: 500; color: var(--link); }
#s01 .live i { display: block; width: 40px; height: 1.5px; background: var(--line); }
#s01 .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--link); }
`,
  html(ctx) {
    // the ring rides inside the camera wrapper, in the mount's own pixels, so it stays on
    // "58 repos" while the camera eases back
    const s = M.w / CROP.w, h = Math.round(CROP.h * s);
    const lx = Math.round((345 - CROP.x) * s), ly = Math.round((428 - CROP.y) * s);
    const ring = `<svg class="callouts" viewBox="0 0 ${M.w} ${h}" width="${M.w}" height="${h}"><ellipse pathLength="100" id="s01-ring" cx="${lx}" cy="${ly}" rx="${Math.round(38 * s)}" ry="${Math.round(17 * s)}"/></svg>`;
    const m = mount(ctx, "raw-board@2x.png", CROP, M, { id: "s01-m", extra: ring });
    return `<div class="live" id="s01-live"><span class="dot"></span><b>LIVE</b><i></i><span>MONITORING · 10 DEC 2026</span></div>
${m.html}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, S + 0.05);
    // tight on the products, then back to the whole index, then a slow drift
    const cam = $("#s01-m-cam");
    tl.fromTo(cam, { scale: 1.22, xPercent: 8, yPercent: 6, transformOrigin: "10% 10%" }, { scale: 1, xPercent: 0, yPercent: 0, duration: 3.4, ease: "power3.inOut" }, S);
    tl.fromTo(cam, { scale: 1 }, { scale: 1.03, duration: Math.max(0.2, T - 3.4), ease: "none", immediateRender: false }, S + 3.4);
    tl.fromTo($("#s01-live"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.15);
    k.counter(S + 0.35, "REPOS", 58, 2.6);
    k.draw([$("#s01-ring")], k.word(seg, "Fifty-eight") - 0.05, 0.8, 0, "power2.inOut");
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [
      { name: "tick", at: S + 0.6, vol: 0.18 },
      { name: "tick", at: S + 1.5, vol: 0.18 },
      { name: "tick", at: S + 2.6, vol: 0.2 },
      { name: "pencil", at: ctx.word("Fifty-eight"), vol: 0.18 },
    ];
  },
};
