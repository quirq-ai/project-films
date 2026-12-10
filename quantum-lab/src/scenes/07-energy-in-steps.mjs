// 07 · Energy in steps. The live energy-levels bench (10 Dec 2026, page x 0 to 1224, y 55 to
// 789): first the 2.00 nm box in its ground state with the ladder of allowed levels (look-4),
// then, on "Blend", the "Levels 1 + 2" state sloshing from wall to wall (levels-two.mp4 from
// 0 s, beat period 14.7 fs on the bench's readout). Callouts on "energies" (the ladder) and
// "sloshes" (the swing).

import { still, clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 110, y: 228, w: 1060 }, H = 636;
const s = 1060 / 1224;
const X = (x) => Math.round(M.x + x * s), Y = (y) => Math.round(M.y + (y - 55) * s);
const CX = M.x + M.w + 42;

export default {
  id: "07",
  css: CALLOUT_CSS("s07") + `#s07 .cap { left: ${CX}px; width: ${1810 - CX}px; }`,
  html(ctx) {
    const m = still(ctx, "look-4@2x.png", { w: 3200, h: 2000 }, { x: 0, y: 110, w: 2448, h: 1470 }, M, { id: "s07-m" });
    return `${ctx.fig(ctx.seg.fig, "ENERGY LEVELS · LIVE")}
${m.html}
${ctx.cap("s07c", { big: "2.00", unit: "nm wide", title: "Energy in steps", line: "level 1 at 0.09 eV, level 2 at 0.38" })}`;
  },
  extra(ctx) {
    const blend = ctx.word("Blend") - 0.15;
    const end = ctx.seg.start + ctx.seg.dur;
    const v = clip(ctx, "s07-levels.mp4", M, H, { id: "s07-v", start: blend, dur: end - blend });
    const edge = M.x + M.w;
    // the ladder of levels, page x 1128 to 1200, y 92 to 668: a bracket on its right
    const lx = X(1206), la = Y(92), lb = Y(668), lm = Math.round((la + lb) / 2);
    // the swing: a two-headed arrow across the box, page x 400 to 790 at y 475, clear of the
    // level bars and the packet; its label rises to page y 334
    const ay = Y(475), ax1 = X(400), ax2 = X(790), ly = Y(334);
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="cl" id="s07-c1" d="M${lx - 10} ${la}H${lx}V${lb}H${lx - 10}"/>
  <path pathLength="100" class="cl" id="s07-l1a" d="M${lx} ${lm}H${edge}"/>
  <path pathLength="100" class="cp" id="s07-l1b" d="M${edge + 6} ${lm}H${edge + 32}"/>
  <path pathLength="100" class="cl" id="s07-c2" d="M${ax1 + 14} ${ay - 9}L${ax1} ${ay}L${ax1 + 14} ${ay + 9}M${ax1} ${ay}H${ax2}M${ax2 - 14} ${ay - 9}L${ax2} ${ay}L${ax2 - 14} ${ay + 9}"/>
  <path pathLength="100" class="cl" id="s07-l2a" d="M${ax2 + 8} ${ay}L${X(850)} ${ly}H${edge}"/>
  <path pathLength="100" class="cp" id="s07-l2b" d="M${edge + 6} ${ly}H${edge + 32}"/>
</svg>
<div class="callout-label" id="s07-t1" style="left:${CX}px;top:${lm - 19}px">only these energies fit</div>
<div class="callout-label" id="s07-t2" style="left:${CX}px;top:${ly - 19}px">there and back every 14.7 fs</div>`;
    return `${v.video}\n${overlay("s07-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s07-m"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    k.capBlock("s07c", k.word(seg, "box") - 0.35);
    const t1 = k.word(seg, "energies") - 0.2;
    k.draw([$("s07-c1")], t1, 0.5, 0, "power2.inOut");
    k.draw([$("s07-l1a")], t1 + 0.4, 0.12, 0, "power2.out");
    k.draw([$("s07-l1b")], t1 + 0.5, 0.12, 0, "power2.out");
    k.rise($("s07-t1"), t1 + 0.55, { y: 10, dur: 0.45 });
    // "Blend": the sloshing capture takes over the mount
    const tb = k.word(seg, "Blend") - 0.15;
    tl.fromTo($("s07-v-vw"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.inOut" }, tb);
    const t2 = k.word(seg, "sloshes") - 0.25;
    tl.fromTo([$("s07-c1"), $("s07-l1a"), $("s07-l1b"), $("s07-t1")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, t2 - 0.3);
    k.draw([$("s07-c2")], t2, 0.5, 0, "power2.inOut");
    k.draw([$("s07-l2a")], t2 + 0.4, 0.25, 0, "power2.out");
    k.draw([$("s07-l2b")], t2 + 0.63, 0.12, 0, "power2.out");
    k.rise($("s07-t2"), t2 + 0.65, { y: 10, dur: 0.45 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("Blend") - 0.15, vol: 0.18 }];
  },
};
