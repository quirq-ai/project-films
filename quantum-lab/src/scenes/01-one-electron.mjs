// 01 · One electron (the hook). The live double slit at the app's own 0.5x setting (recorded
// 10 Dec 2026, slit-fire-half.mp4 from 5.8 s): one electron's wave leaves the source, crosses
// both slits and fans out, then the electron lands as one dot on the screen (clip 11.8 s,
// scene 6.0 s). Callouts on "slits" (both slits, 5.00 nm apart on the live controls) and on
// "lands" (the dot and its flash on the screen).

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 300, y: 236, w: 960 }, H = 627;
// the clip shows page x 0 to 1224, y 100 to 900 at 960 / 1224
const s = 960 / 1224;
const X = (x) => Math.round(M.x + x * s), Y = (y) => Math.round(M.y + (y - 100) * s);

export default {
  id: "01",
  css: CALLOUT_CSS("s01") + `#s01 .fig { left: ${M.x + 10}px; }`,
  html(ctx) {
    const m = clip(ctx, "s01-fire.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `<div class="fig" id="s01-fig"><span>LIVE</span><i></i><span>DOUBLE SLIT · ONE AT A TIME · 0.5x · 10 DEC 2026</span></div>
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "s01-fire.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const edge = M.x + M.w, lx = edge + 42;
    // the slits, page (300, 456) and (300, 573); a bracket to their right, its leader at mid height
    const sa = Y(456), sb = Y(573), sx = X(300), bx = sx + 30, sm = Math.round((sa + sb) / 2);
    // the dot and its flash on the screen, page (1012, 478) and (952, 478)
    const dy = Y(478), dcx = X(982);
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <circle pathLength="100" class="cl" id="s01-c1a" cx="${sx}" cy="${sa}" r="20"/>
  <circle pathLength="100" class="cl" id="s01-c1b" cx="${sx}" cy="${sb}" r="20"/>
  <path pathLength="100" class="cl" id="s01-b1" d="M${sx + 22} ${sa}H${bx}V${sb}H${sx + 22}"/>
  <path pathLength="100" class="cl" id="s01-l1a" d="M${bx} ${sm}H${edge}"/>
  <path pathLength="100" class="cp" id="s01-l1b" d="M${edge + 6} ${sm}H${edge + 32}"/>
  <ellipse pathLength="100" class="cl" id="s01-c2" cx="${dcx}" cy="${dy}" rx="56" ry="28"/>
  <path pathLength="100" class="cl" id="s01-l2a" d="M${dcx + 58} ${dy}H${edge}"/>
  <path pathLength="100" class="cp" id="s01-l2b" d="M${edge + 6} ${dy}H${edge + 32}"/>
</svg>
<div class="callout-label" id="s01-t1" style="left:${lx}px;top:${sm - 19}px">two slits, 5.00 nm apart</div>
<div class="callout-label" id="s01-t2" style="left:${lx}px;top:${dy - 19}px">one dot on the screen</div>`;
    return `${m.video}\n${overlay("s01-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s01-m"), $("s01-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.02);
    k.rise($("s01-fig"), S + 0.1, { y: 8, dur: 0.5 });
    // "slits": the wave reaches the wall at about S + 1.8 and crosses both slits
    const t1 = k.word(seg, "slits") - 0.35;
    k.draw([$("s01-c1a"), $("s01-c1b")], t1, 0.45, 0.12, "power2.inOut");
    k.draw([$("s01-b1")], t1 + 0.35, 0.3, 0, "power2.out");
    k.draw([$("s01-l1a")], t1 + 0.6, 0.4, 0, "power2.out");
    k.draw([$("s01-l1b")], t1 + 0.98, 0.15, 0, "power2.out");
    k.rise($("s01-t1"), t1 + 1.0, { y: 10, dur: 0.5 });
    // the dot lands at S + 6.0 (capture 11.8 s), on "lands as one dot"; the slits' callout
    // lets go just before
    const t2 = Math.max(S + 6.0, k.word(seg, "lands"));
    tl.fromTo([$("s01-c1a"), $("s01-c1b"), $("s01-b1"), $("s01-l1a"), $("s01-l1b"), $("s01-t1")], { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, t2 - 0.5);
    k.draw([$("s01-c2")], t2, 0.4, 0, "power2.inOut");
    k.draw([$("s01-l2a")], t2 + 0.25, 0.3, 0, "power2.out");
    k.draw([$("s01-l2b")], t2 + 0.53, 0.12, 0, "power2.out");
    k.rise($("s01-t2"), t2 + 0.55, { y: 10, dur: 0.45 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.seg.start + 6.0, vol: 0.22 }];
  },
};
