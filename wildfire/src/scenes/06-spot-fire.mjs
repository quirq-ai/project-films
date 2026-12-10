// 06 · Spot fire. A real "Add ignition" click on the live app at 17:30 (10 Dec 2026), recorded
// frame by frame: the hover readout on the Ridgeline lookout first says "Arrival Day 2 ·
// 05:12"; a spot fire dropped about 420 m south-west of it (frame 35) re-solves the run;
// back on the lookout the readout says "Day 1 · 18:44", and the clock runs on to 19:00 as the
// flames arrive. Callouts: the drop point on "spot fire", the lookout on "lookout", the
// Arrival row on "before seven tonight", the old arrival struck on "not after five tomorrow".
// The HUD follows "Area burned", 579 to 869 acres.

import { clip, overlay, CALLOUT_CSS, LIST_CSS } from "./_kit.mjs";

const M = { x: 110, y: 214, w: 1000 }, H = 650; // spot.mp4: page (600, 110) 640 x 416 at 1.5625
const X = (x) => Math.round(M.x + (x - 600) * 1.5625), Y = (y) => Math.round(M.y + (y - 110) * 1.5625);
const LX = M.x + M.w + 40;

export default {
  id: "06",
  css: CALLOUT_CSS("s06") + LIST_CSS("s06") + `
#s06-ov .li .was { position: relative; }
#s06-ov .li .was i { position: absolute; left: -4px; right: -4px; top: 55%; height: 2.4px; background: var(--link); transform-origin: 0 50%; }
`,
  html(ctx) {
    const m = clip(ctx, "spot.mp4", M, H, { id: "s06-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(3, "SPOT FIRE · LIVE, 10 DEC 2026, FROM 17:30")}
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "spot.mp4", M, H, { id: "s06-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const drop = { x: X(946), y: Y(330) }, look = { x: X(1002), y: Y(291) };
    // the readout's Arrival value: page x 1099 to 1175, y 255 to 270
    const a = { x: X(1095), y: Y(252), w: X(1179) - X(1095), h: Y(273) - Y(252) };
    const ay = a.y + a.h / 2;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <circle pathLength="100" class="cl" id="s06-c1" cx="${drop.x}" cy="${drop.y}" r="26"/>
  <circle pathLength="100" class="cl" id="s06-c2" cx="${look.x}" cy="${look.y}" r="24"/>
  <rect pathLength="100" class="cl" id="s06-c3" x="${a.x}" y="${a.y}" width="${a.w}" height="${a.h}" rx="7"/>
  <path pathLength="100" class="cl" id="s06-l3a" d="M${a.x + a.w + 6} ${ay}H${M.x + M.w}"/>
  <path pathLength="100" class="cp" id="s06-l3b" d="M${M.x + M.w + 6} ${ay}H${LX - 10}"/>
</svg>
<div class="li" id="s06-i1" style="left:${LX}px;top:${Math.round(ay) - 78}px"><b>1</b><span>a spot fire at 17:30, 420 m upwind</span></div>
<div class="li" id="s06-i2" style="left:${LX}px;top:${Math.round(ay) - 18}px"><b>2</b><span>the lookout: Day 1 · 18:44</span></div>
<div class="li" id="s06-i3" style="left:${LX}px;top:${Math.round(ay) + 42}px"><b>3</b><span>was <span class="was">Day 2 · 05:12<i id="s06-x"></i></span></span></div>`;
    return `${m.video}\n${overlay("s06-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s06-m"), $("s06-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    // "spot fire": the click lands at frame 35
    const sp = k.word(seg, "spot") - 0.1;
    k.draw([$("s06-c1")], sp, 0.45, 0, "power2.out");
    k.rise($("s06-i1"), sp + 0.15, { y: 8, dur: 0.45 });
    tl.fromTo($("s06-c1"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, k.word(seg, "flames") - 0.2);
    // "lookout": the asset the readout is about
    k.draw([$("s06-c2")], k.word(seg, "lookout") - 0.12, 0.45, 0, "power2.out");
    // "before seven tonight": its new arrival
    const b = k.word(seg, "before") - 0.12;
    k.draw([$("s06-c3")], b, 0.45, 0, "power2.out");
    k.draw([$("s06-l3a")], b + 0.3, 0.3, 0, "power2.out");
    k.draw([$("s06-l3b")], b + 0.55, 0.15, 0, "power2.out");
    k.rise($("s06-i2"), b + 0.55, { y: 8, dur: 0.45 });
    // "not after five tomorrow": the arrival before the spot fire, struck
    k.rise($("s06-i3"), k.word(seg, "not") - 0.1, { y: 8, dur: 0.45 });
    k.strike([$("s06-x")], k.word(seg, "five") - 0.05, 0.4);
    for (const [t, v, d] of seg.cnt) k.counter(S + t, "ACRES BURNED", v, d);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.seg.start + 35 / 30 - 0.02, vol: 0.2 }, { name: "tick", at: ctx.word("before") - 0.1, vol: 0.14 }];
  },
};
