// 13 · A thousand years. The live app, recorded frame by frame (10 Dec 2026): a redwood
// seedling at year 0, noon; +1000 yr is pressed on "thousand" (clip frame 21) and the page
// returns at year 1000. The HUD year follows. Callouts: the dry biomass, 406 t, on "four
// hundred tonnes"; the CO₂ absorbed from the air, 6700 t, on "six thousand tonnes". Below,
// the app's own growth chart over the same thousand years.

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

// thousand-main.mp4 is page x 353 to 1600, y 128 to 815; thousand-chart.mp4 page x 0 to 1200,
// y 815 to 975. Both shown 880 wide.
const M = { x: 110, y: 210, w: 880 }, SC = 880 / 1247, H = Math.round(687 * SC);
const C = { x: 110, y: M.y + H + 40, w: 880 }, CH = Math.round(160 * (880 / 1200));
const X = (x) => Math.round(M.x + (x - 353) * SC), Y = (y) => Math.round(M.y + (y - 128) * SC);
const CLICK = 21 / 30;

export default {
  id: "13",
  css: CALLOUT_CSS("s13") + `
#s13 .mcap.c { left: ${C.x + C.w + 50}px; top: ${C.y + Math.round(CH / 2) - 8}px; }
`,
  html(ctx) {
    const m = clip(ctx, "thousand-main.mp4", M, H, { id: "s13-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const c = clip(ctx, "thousand-chart.mp4", C, CH, { id: "s13-ch", start: ctx.seg.start, dur: ctx.seg.dur });
    return `<div class="fig" id="s13-fig"><span>LIVE</span><i></i><span>REDWOOD · +1000 YR · 10 DEC 2026</span></div>
${m.frame}
${c.frame}
<div class="mcap c" id="s13-cc">THE APP'S GROWTH CHART, YEAR 0 TO 1000</div>`;
  },
  extra(ctx) {
    const m = clip(ctx, "thousand-main.mp4", M, H, { id: "s13-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const c = clip(ctx, "thousand-chart.mp4", C, CH, { id: "s13-ch", start: ctx.seg.start, dur: ctx.seg.dur });
    const R = M.x + M.w;
    const b = { x: X(1268), y: Y(156), w: X(1362) - X(1268), h: Y(200) - Y(156) }, by = Y(166);
    const r = { x: X(1272) - 3, y: Y(451) - 3, w: X(1592) - X(1272) + 6, h: Y(476) - Y(451) + 6 }, ry = r.y + Math.round(r.h / 2);
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s13-c1" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="8"/>
  <path pathLength="100" class="cl" id="s13-l1a" d="M${b.x + b.w + 6} ${by}H${R}"/>
  <path pathLength="100" class="cp" id="s13-l1b" d="M${R + 6} ${by}H${R + 34}"/>
  <rect pathLength="100" class="cl" id="s13-c2" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="8"/>
  <path pathLength="100" class="cp" id="s13-l2b" d="M${R + 6} ${ry}H${R + 34}"/>
</svg>
<div class="callout-label" id="s13-t1" style="left:${R + 44}px;top:${by - 19}px">406 t of dry biomass</div>
<div class="callout-label" id="s13-t2" style="left:${R + 44}px;top:${ry - 19}px">6,700 t of CO₂ from the air</div>`;
    return `${m.video}\n${c.video}\n${overlay("s13-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s13-m"), $("s13-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.02);
    tl.fromTo([$("s13-ch"), $("s13-ch-vw")], { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.12);
    k.rise($("s13-fig"), S + 0.1, { y: 8, dur: 0.5 });
    // the jump lands on clip frame 21
    const click = 21 / 30;
    k.counter(S, "YEAR", 0, 0.3); // the redwood seedling, year 0, until the click
    k.counter(S + click, "YEAR", 1000, 0.45);
    k.rise($("s13-cc"), S + click + 0.6, { y: 6, dur: 0.5 });
    // "four hundred tonnes"
    const t1 = k.word(seg, "four") - 0.2;
    k.draw([$("s13-c1")], t1, 0.45, 0, "power2.inOut");
    k.draw([$("s13-l1a")], t1 + 0.3, 0.3, 0, "power2.out");
    k.draw([$("s13-l1b")], t1 + 0.55, 0.15, 0, "power2.out");
    k.rise($("s13-t1"), t1 + 0.62, { y: 8, dur: 0.45 });
    // "six thousand tonnes of CO₂"
    const t2 = k.word(seg, "six") - 0.2;
    k.draw([$("s13-c2")], t2, 0.5, 0, "power2.inOut");
    k.draw([$("s13-l2b")], t2 + 0.45, 0.15, 0, "power2.out");
    k.rise($("s13-t2"), t2 + 0.52, { y: 8, dur: 0.45 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.seg.start + CLICK - 0.02, vol: 0.22 }];
  },
};
