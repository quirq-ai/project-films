// 07 · Astra. An Agneyastra called down on the army in the live game (battle-astra.mp4, 10 Dec
// 2026, Day 10, wave 1, the strategy view looking north at the right Kaurava camp), cropped to
// 800x450 from (800, 120) and its first frame held 2.4 s, cut as astra-army.mp4. Q at 3.2 s into
// the scene picks the astra and its targeting ring follows the pointer (main.gd:684 to :692) onto
// the column leaving the camp; the click at 5.0 s drops it there (main.gd:857; spells.gd:85 to
// :90): the orange light about 0.75 s later, the white-gold blast from about 1.55 s. The HUD,
// cropped out here, goes from 220 on the field and 0 fallen to 196 and 24 (FACTS.md). On
// "Agneyastra" the key and recharge sit in the margin; on "comes" the spot is ringed; on "blast"
// the count of the fallen (spells.gd:20 to :29 for the numbers).

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 120, y: 214, w: 1150 }, H = 647; // 800x450 crop at 1.4375
const s = M.w / 800;
const X = (x) => Math.round(M.x + x * s), Y = (y) => Math.round(M.y + y * s); // crop pixels
const COL = 1330;

export default {
  id: "07",
  css: CALLOUT_CSS("s07") + `
#s07-ov .callouts { position: absolute; left: 0; top: 0; overflow: visible; }
#s07-ov .onimg { filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.6)); }
#s07-ov .onimg .cl { stroke: #ffffff; stroke-width: 3; }
#s07-ov .keys { position: absolute; left: ${COL}px; font: 400 16px/1.7 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s07 .mcap { left: ${M.x}px; top: ${M.y + H + 22}px; }
`,
  html(ctx) {
    const m = clip(ctx, "astra-army.mp4", M, H, { id: "s07-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(ctx.seg.fig, "AGNEYASTRA · LIVE, 10 DEC 2026")}
${m.frame}
<div class="mcap" id="s07-mcap">DAY 10, WAVE 1 · THE RIGHT KAURAVA CAMP, LOOKING NORTH</div>`;
  },
  extra(ctx) {
    const m = clip(ctx, "astra-army.mp4", M, H, { id: "s07-m", start: ctx.seg.start, dur: ctx.seg.dur });
    // crop pixels: the targeting ring settles on the column at (546, 212), about 124 by 40 across
    const p = { x: X(546), y: Y(212), rx: 98, ry: 38 };
    const edge = M.x + M.w;
    const y1 = 318, y2 = 470;
    const inner = `<svg class="callouts onimg" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" class="cl" id="s07-c2" cx="${p.x}" cy="${p.y}" rx="${p.rx}" ry="${p.ry}"/>
  <path pathLength="100" class="cl" id="s07-l2a" d="M${p.x + p.rx + 2} ${p.y - 8}L${edge} ${y2}"/>
</svg>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="cp" id="s07-l2b" d="M${edge + 4} ${y2}H${COL - 12}"/>
</svg>
<div class="callout-label" id="s07-t1" style="left:${COL}px;top:${y1 - 19}px">Q, the Agneyastra</div>
<div class="keys" id="s07-k1" style="top:${y1 + 22}px">THEN 10 s TO RECHARGE</div>
<div class="callout-label" id="s07-t2" style="left:${COL}px;top:${y2 - 19}px">it falls where you click</div>
<div class="keys" id="s07-k2" style="top:${y2 + 22}px">150 TO ALL WITHIN 9 m</div>
<div class="keys" id="s07-k3" style="top:${y2 + 52}px">HERE 24 FALL AT ONCE</div>`;
    return `${m.video}\n${overlay("s07-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s07-m"), $("s07-m-vw")], { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.out" }, S);
    k.rise($("s07-mcap"), S + 0.5, { y: 6, dur: 0.5 });
    const a = k.word(seg, "Agneyastra") - 0.2;
    k.rise([$("s07-t1"), $("s07-k1")], a, { y: 10, dur: 0.5, stagger: 0.18 });
    const c = k.word(seg, "comes") - 0.1; // the click lands at S + 5.0
    k.draw([$("s07-c2")], c, 0.5, 0, "power2.inOut");
    k.draw([$("s07-l2a")], c + 0.35, 0.4, 0, "power2.out");
    k.draw([$("s07-l2b")], c + 0.72, 0.2, 0, "power2.out");
    k.rise([$("s07-t2"), $("s07-k2")], c + 0.76, { y: 10, dur: 0.5, stagger: 0.18 });
    k.rise($("s07-k3"), k.word(seg, "blast") - 0.1, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    // Q at 3.2 s into the scene, the click at 5.0 s, the orange light about 0.75 s after it
    const S = ctx.seg.start;
    return [{ name: "tick", at: S + 3.2, vol: 0.12 }, { name: "tick", at: S + 5.0, vol: 0.16 }, { name: "whoosh", at: S + 5.7, vol: 0.18 }];
  },
};
