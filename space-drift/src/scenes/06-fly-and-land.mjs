// 06 · Fly and land. The live atlas (M, 10 Dec 2026): its "Heaviest" list is ringed on
// "ranks"; the Land button on the space-drift row is ringed on "Land", and the landing it
// starts rises beside it, recorded live at 1x: the ship flies itself through the landing ring,
// down through the clouds and onto the surface (flight-hd.mp4 from 6.1 s, the same crop as
// the hook). The HUD switches to the planet's 143 atoms as it lands.

import { mount } from "./_mount.mjs";
import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const CROP = { x: 536, y: 90, w: 528, h: 820 };
const M = { x: 200, y: 222, w: 410 };
const M2 = { x: 700, y: 236, w: 1080 }, H2 = 628;

const clipAt = (ctx) => ctx.word("Land") - 0.05;

export default {
  id: "06",
  css: CALLOUT_CSS("s06"),
  html(ctx) {
    const m = mount(ctx, "atlas@2x.png", CROP, M, { id: "s06-m" });
    const { X, Y } = m;
    const hb = { x: X(564) - 6, y: Y(256) - 6, w: X(793) - X(564) + 12, h: Y(414) - Y(256) + 12 };
    const hy = Y(436); // the gap between the two lists and the search field
    const land = { cx: Math.round((X(929) + X(974)) / 2), cy: Math.round((Y(768) + Y(797)) / 2), rx: 36, ry: 22 };
    const R = M.x + M.w;
    const c = clip(ctx, "landing.mp4", M2, H2, { id: "s06-v", start: clipAt(ctx), dur: ctx.seg.start + ctx.seg.dur - clipAt(ctx) });
    return `${ctx.fig(3, "FLY AND LAND · LIVE, 10 DEC 2026")}
${m.html}
${c.frame}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s06-c1" x="${hb.x}" y="${hb.y}" width="${hb.w}" height="${hb.h}" rx="10"/>
  <path pathLength="100" class="cl" id="s06-l1a" d="M${Math.round(hb.x + hb.w / 2)} ${hb.y + hb.h + 4}V${hy}H${R}"/>
  <path pathLength="100" class="cp" id="s06-l1b" d="M${R + 6} ${hy}H${R + 40}"/>
  <ellipse pathLength="100" class="cl" id="s06-c2" cx="${land.cx}" cy="${land.cy}" rx="${land.rx}" ry="${land.ry}"/>
  <path pathLength="100" class="cl" id="s06-l2a" d="M${land.cx + land.rx + 4} ${land.cy}H${R}"/>
  <path pathLength="100" class="cp" id="s06-l2b" d="M${R + 6} ${land.cy}H${M2.x - 22}"/>
</svg>
<div class="callout-label" id="s06-t1" style="left:${R + 50}px;top:${hy - 20}px">ranked by weight</div>`;
  },
  extra(ctx) {
    const c = clip(ctx, "landing.mp4", M2, H2, { id: "s06-v", start: clipAt(ctx), dur: ctx.seg.start + ctx.seg.dur - clipAt(ctx) });
    return c.video;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const byId = (id) => document.getElementById(id);
    tl.fromTo($("#s06-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s06-m-cam"), { scale: 1.03, transformOrigin: "50% 30%" }, { scale: 1, duration: T, ease: "none" }, S);
    // "ranks": the Heaviest list (early enough to hold before it leaves on "Land")
    const w = k.word(seg, "ranks");
    k.draw([$("#s06-c1")], w, 0.55, 0, "power2.inOut");
    k.draw([$("#s06-l1a")], w + 0.35, 0.2, 0, "power2.out");
    k.draw([$("#s06-l1b")], w + 0.5, 0.15, 0, "power2.out");
    k.rise($("#s06-t1"), w + 0.55, { y: 10, dur: 0.5 });
    // "Land": the button, then the landing it starts rises beside the atlas
    const land = k.word(seg, "Land");
    tl.fromTo([$("#s06-c1"), $("#s06-l1a"), $("#s06-l1b"), $("#s06-t1")], { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, land - 0.45);
    k.draw([$("#s06-c2")], land - 0.25, 0.45, 0, "power2.inOut");
    k.draw([$("#s06-l2a")], land + 0.1, 0.15, 0, "power2.out");
    k.draw([$("#s06-l2b")], land + 0.2, 0.2, 0, "power2.out");
    const at = land - 0.05;
    tl.fromTo([byId("s06-v"), byId("s06-v-vw")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, at);
    // the ship touches down about 3.2 s into the clip (flight 9.3 s): the HUD counts the atoms
    k.counter(at + 3.2, "ATOMS", 143, 1.2);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("Land") - 0.05, vol: 0.18 }];
  },
};
