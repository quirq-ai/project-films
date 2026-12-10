// 01 · Ten years (the hook). The live app, recorded frame by frame (10 Dec 2026): a deciduous
// seedling at noon, +1 yr pressed ten times; the HUD year follows each press. Callouts on
// "weight" (the dry biomass readout, as it grows) and on "carbon" (the CO₂ absorbed from the
// air, 461 kg by year 10, labelled on "air").

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

// grow-main.mp4 is page x 353 to 1600, y 128 to 815 (1247 x 687), shown 1160 wide
const M = { x: 110, y: 214, w: 1160 }, SC = 1160 / 1247, H = Math.round(687 * SC);
const X = (x) => Math.round(M.x + (x - 353) * SC), Y = (y) => Math.round(M.y + (y - 128) * SC);
// the ten presses of +1 yr, by clip frame (30 fps)
const PRESS = [9, 26, 42, 59, 75, 92, 108, 125, 141, 158];

export default {
  id: "01",
  css: CALLOUT_CSS("s01"),
  html(ctx) {
    const m = clip(ctx, "grow-main.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `<div class="fig" id="s01-fig"><span>LIVE</span><i></i><span>DECIDUOUS · +1 YR × 10 · 10 DEC 2026</span></div>
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "grow-main.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    // the dry biomass value (page x 1268 to 1362, y 156 to 200); its leader runs at page y 165,
    // clear of the "a sapling" / "a mature tree" note
    const b = { x: X(1268), y: Y(156), w: X(1362) - X(1268), h: Y(200) - Y(156) }, by = Y(165);
    // the CO₂ absorbed row (page x 1272 to 1592, y 451 to 476)
    const c = { x: X(1272), y: Y(451), w: X(1592) - X(1272), h: Y(476) - Y(451) }, cy = c.y + Math.round(c.h / 2);
    const R = M.x + M.w;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s01-c1" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="8"/>
  <path pathLength="100" class="cl" id="s01-l1a" d="M${b.x + b.w + 6} ${by}H${R}"/>
  <path pathLength="100" class="cp" id="s01-l1b" d="M${R + 6} ${by}H${R + 30}"/>
  <rect pathLength="100" class="cl" id="s01-c2" x="${c.x - 4}" y="${c.y - 4}" width="${c.w + 8}" height="${c.h + 8}" rx="8"/>
  <path pathLength="100" class="cp" id="s01-l2b" d="M${R + 6} ${cy}H${R + 30}"/>
</svg>
<div class="callout-label" id="s01-t1" style="left:${R + 40}px;top:${by - 19}px">its dry weight, as it grows</div>
<div class="callout-label" id="s01-t2" style="left:${R + 40}px;top:${cy - 19}px">461 kg of CO₂ from the air</div>`;
    return `${m.video}\n${overlay("s01-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s01-m"), $("s01-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    k.rise($("s01-fig"), S + 0.1, { y: 8, dur: 0.5 });
    // the HUD year follows each press (clip frames, 30 fps)
    [9, 26, 42, 59, 75, 92, 108, 125, 141, 158].forEach((f, i) => k.counter(S + f / 30 + 0.04, "YEAR", i + 1, 0.25));
    // "weight": the dry biomass readout
    const t1 = k.word(seg, "weight") - 0.15;
    k.draw([$("s01-c1")], t1, 0.5, 0, "power2.inOut");
    k.draw([$("s01-l1a")], t1 + 0.35, 0.3, 0, "power2.out");
    k.draw([$("s01-l1b")], t1 + 0.62, 0.15, 0, "power2.out");
    k.rise($("s01-t1"), t1 + 0.68, { y: 10, dur: 0.5 });
    // "carbon ... from the air": the CO₂ absorbed row, labelled on "air"
    const t2 = k.word(seg, "carbon") - 0.1, t3 = k.word(seg, "air");
    k.draw([$("s01-c2")], t2, 0.55, 0, "power2.inOut");
    k.draw([$("s01-l2b")], t3 - 0.2, 0.15, 0, "power2.out");
    k.rise($("s01-t2"), t3 - 0.1, { y: 10, dur: 0.45 });
  },
  sfx(ctx) {
    return PRESS.map((f) => ({ name: "tick", at: ctx.seg.start + f / 30, vol: 0.09 }));
  },
};
