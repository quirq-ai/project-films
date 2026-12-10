// 01 · Drawn by hand. The hook: a real figure from the live site (what-is-quirq, "Work is a
// path; the checks are a boundary", captured 10 Dec 2026), cropped to its frame (the caption
// under it is left out). The mount opens tight on the hand-drawn paths and eases back while
// the HUD counts the site's pieces up to 83; on "hand" a ring draws round the boundary curve, and
// on "trust" the figure's status pill, CONCEPTUAL, is magnified in place (a loupe of the same
// capture) and ringed.

import { mount, loupe, LOUPE_CSS } from "./_mount.mjs";

// The figure's frame on the page, 1x capture pixels.
const CROP = { x: 330, y: 362, w: 1125, h: 556 };
const M = { x: 160, y: 222, w: 1240 };

export default {
  id: "01",
  css: `
#s01 .live { position: absolute; left: 120px; top: 168px; display: flex; align-items: center; gap: 14px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s01 .live b { font-weight: 500; color: var(--link); }
#s01 .live i { display: block; width: 40px; height: 1.5px; background: var(--line); }
#s01 .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--link); }
#s01 .callout-label { left: 1446px; }
${LOUPE_CSS("s01")}
`,
  html(ctx) {
    const m = mount(ctx, "wiq-path@2x.png", CROP, M, { id: "s01-m" });
    const { X, Y } = m;
    // the CONCEPTUAL pill, magnified 2.6x, its right edge and top kept where the pill is
    const L = loupe(ctx, "wiq-path@2x.png", { x: 1355, y: 378, w: 82, h: 33 }, { x: X(1437) - 213, y: Y(378) - 2, w: 213 }, { id: "s01-lp" });
    const ly = Math.round((L.y0 + L.y1) / 2);
    const curve = { cx: X(1242), cy: Y(662), rx: Math.round(186 * m.s), ry: Math.round(44 * m.s) };
    return `<div class="live" id="s01-live"><span class="dot"></span><b>LIVE</b><i></i><span>WHAT IS A UNIT OF WORK? · 10 DEC 2026</span></div>
${m.html}
${L.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" id="s01-c1" cx="${curve.cx}" cy="${curve.cy}" rx="${curve.rx}" ry="${curve.ry}"/>
  <path pathLength="100" id="s01-l1" d="M${curve.cx + curve.rx + 4} ${curve.cy}L1430 ${curve.cy}"/>
  <rect pathLength="100" id="s01-c2" x="${L.x0 - 7}" y="${L.y0 - 7}" width="${L.x1 - L.x0 + 14}" height="${L.y1 - L.y0 + 14}" rx="12"/>
  <path pathLength="100" id="s01-l2" d="M${L.x1 + 9} ${ly}L1430 ${ly}"/>
</svg>
<div class="callout-label" id="s01-t1" style="top:${curve.cy - 20}px">drawn by hand</div>
<div class="callout-label" id="s01-t2" style="top:${ly - 20}px">how far to trust it</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, S + 0.05);
    // tight on the paths, then back to the whole figure, then a slow drift
    const cam = $("#s01-m-cam");
    tl.fromTo(cam, { scale: 1.2, xPercent: 4, yPercent: 3, transformOrigin: "55% 55%" }, { scale: 1, xPercent: 0, yPercent: 0, duration: 3.0, ease: "power3.inOut" }, S);
    tl.fromTo(cam, { scale: 1 }, { scale: 1.02, duration: Math.max(0.2, T - 3.0), ease: "none", immediateRender: false }, S + 3.0);
    tl.fromTo($("#s01-live"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.15);
    k.counter(S + 0.35, "PIECES · 10 DEC 2026", 83, 2.4);
    const hand = k.word(seg, "hand");
    k.draw([$("#s01-c1")], hand - 0.15, 0.7, 0, "power2.inOut");
    k.draw([$("#s01-l1")], hand + 0.3, 0.35, 0, "power2.out");
    k.rise($("#s01-t1"), hand + 0.45, { y: 10, dur: 0.5 });
    const trust = k.word(seg, "trust");
    tl.fromTo($("#s01-lp"), { opacity: 0, scale: 0.45, transformOrigin: "100% 0%" }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.5)" }, trust - 0.55);
    k.draw([$("#s01-c2")], trust - 0.15, 0.55, 0, "power2.inOut");
    k.draw([$("#s01-l2")], trust + 0.15, 0.35, 0, "power2.out");
    k.rise($("#s01-t2"), trust + 0.3, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [
      { name: "tick", at: S + 0.6, vol: 0.16 },
      { name: "tick", at: S + 1.3, vol: 0.16 },
      { name: "tick", at: S + 2.3, vol: 0.18 },
      { name: "pencil", at: ctx.word("hand") - 0.1, vol: 0.18 },
      { name: "pencil", at: ctx.word("trust") - 0.2, vol: 0.16 },
    ];
  },
};
