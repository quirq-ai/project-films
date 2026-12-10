// 01 · One page. The hook: the dashboard of a LOCAL RUN (the unchanged code, reading public
// GitHub data fetched without a token on 10 Dec 2026, 21:38 UTC; FACTS.md, "The local runs"),
// cropped to its header, stats, chart and feed. The camera opens tight on the 190 and eases
// back while PUBLIC REPOS counts up to the page's 65; boxes land on "ninety" (the 190) and on
// "sixty-five" (Active repos of 65). The boxes ride inside the camera wrapper.

import { mount } from "./_mount.mjs";

// 1x capture pixels of local-home-tall (1600 wide)
const CROP = { x: 230, y: 0, w: 1140, h: 612 };
const M = { x: 350, y: 215, w: 1220 };

export default {
  id: "01",
  css: `
#s01 .live { position: absolute; left: 120px; top: 168px; display: flex; align-items: center; gap: 14px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s01 .live b { font-weight: 500; color: var(--link); }
#s01 .live i { display: block; width: 40px; height: 1.5px; background: var(--line); }
#s01 .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--link); }
`,
  html(ctx) {
    const s = M.w / CROP.w;
    const h = Math.round(CROP.h * s);
    const lx = (x) => Math.round((x - CROP.x) * s), ly = (y) => Math.round((y - CROP.y) * s);
    // mount-local boxes: the 190's glyph (about 266..344 x 118..156; its label above ends at
    // 108, so the box starts below it) and the whole label "Active repos of 65" (1158..1258 x 94..110)
    const r = [lx(265) - 12, ly(112), lx(345) + 12, ly(162) + 2];
    const a = [lx(1158) - 8, ly(94) - 5, lx(1258) + 8, ly(110) + 4];
    const rings = `<svg class="callouts" viewBox="0 0 ${M.w} ${h}" width="${M.w}" height="${h}">
  <rect pathLength="100" id="s01-r1" x="${r[0]}" y="${r[1]}" width="${r[2] - r[0]}" height="${r[3] - r[1]}" rx="12"/>
  <rect pathLength="100" id="s01-r2" x="${a[0]}" y="${a[1]}" width="${a[2] - a[0]}" height="${a[3] - a[1]}" rx="10"/>
</svg>`;
    const m = mount(ctx, "local-home-tall@2x.png", CROP, M, { id: "s01-m", extra: rings });
    return `<div class="live" id="s01-live"><span class="dot"></span><b>LOCAL RUN</b><i></i><span>PUBLIC DATA OF 10 DEC 2026, 21:38 UTC</span></div>
${m.html}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, S + 0.05);
    // tight on the 190, then back to the whole top of the page, then a slow drift
    const cam = $("#s01-m-cam");
    tl.fromTo(cam, { scale: 1.9, transformOrigin: "4% 12%" }, { scale: 1, duration: 3.4, ease: "power3.inOut" }, S);
    tl.fromTo(cam, { scale: 1 }, { scale: 1.025, duration: Math.max(0.2, T - 3.4), ease: "none", immediateRender: false }, S + 3.4);
    tl.fromTo($("#s01-live"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.15);
    k.counter(S + 0.35, "PUBLIC REPOS", 65, 3.6);
    k.draw([$("#s01-r1")], k.word(seg, "ninety") - 0.1, 0.7, 0, "power2.inOut");
    k.draw([$("#s01-r2")], k.word(seg, "sixty-five") - 0.1, 0.7, 0, "power2.inOut");
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [
      { name: "tick", at: S + 0.6, vol: 0.18 },
      { name: "tick", at: S + 1.6, vol: 0.18 },
      { name: "tick", at: S + 2.8, vol: 0.2 },
      { name: "pencil", at: ctx.word("ninety") - 0.05, vol: 0.18 },
      { name: "pencil", at: ctx.word("sixty-five") - 0.05, vol: 0.18 },
    ];
  },
};
