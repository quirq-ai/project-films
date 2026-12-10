// 01 · The march. The open: Day 10, wave 1 in the live game (battle-march.mp4, 10 Dec 2026, the
// strategy view looking north at the right Kaurava camp), its first 7.1 s cropped to 800x450 from
// (800, 180) so no HUD shows, cut as open-army.mp4. Foot soldiers, horsemen and war elephants
// march out of the camp toward the Pandava camp. On "220" the wave's make-up stacks in the margin
// (story.gd:71; the live ticker "160 foot soldiers, 50 horsemen and 10 war elephants"); on
// "march" an arrow runs beside the column, the way it goes.

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 120, y: 214, w: 1150 }, H = 647; // 800x450 crop at 1.4375
const s = M.w / 800;
const X = (x) => Math.round(M.x + x * s), Y = (y) => Math.round(M.y + y * s); // crop pixels
const COL = 1330;

export default {
  id: "01",
  css: CALLOUT_CSS("s01") + `
#s01-ov .callouts { position: absolute; left: 0; top: 0; overflow: visible; }
#s01-ov .onimg { filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.6)); }
#s01-ov .onimg .cl { stroke: #ffffff; stroke-width: 3; }
#s01-ov .stack { position: absolute; left: ${COL}px; top: 236px; }
#s01-ov .stack div { font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; margin-bottom: 18px; }
#s01-ov .stack b { font-weight: 500; color: var(--ink); }
#s01-ov .keys { position: absolute; left: ${COL}px; font: 400 16px/1.7 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s01 .mcap { left: ${M.x}px; top: ${M.y + H + 22}px; }
`,
  html(ctx) {
    const m = clip(ctx, "open-army.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(ctx.seg.fig, "DAY 10, WAVE 1 · LIVE, 10 DEC 2026")}
${m.frame}
<div class="mcap" id="s01-mcap">THE RIGHT KAURAVA CAMP, LOOKING NORTH · STRATEGY VIEW</div>`;
  },
  extra(ctx) {
    const m = clip(ctx, "open-army.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    // in open-army.mp4 (crop pixels) the column leaves the camp at about (560, 130) and heads down
    // and to the right; the foot soldiers' block is at (490 to 700, 130 to 210) on "march". The
    // arrow runs just below it, toward the bottom right, the way the column goes.
    const a = { x: X(500), y: Y(215) }, b = { x: X(565), y: Y(305) }, c = { x: X(650), y: Y(392) };
    const ly = 690, edge = M.x + M.w;
    const inner = `<svg class="callouts onimg" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="cl" id="s01-a" d="M${a.x} ${a.y}C${a.x + 6} ${a.y + 55} ${b.x - 30} ${b.y - 25} ${b.x} ${b.y}S${c.x - 40} ${c.y - 30} ${c.x} ${c.y}"/>
  <path pathLength="100" class="cl" id="s01-ah" d="M${c.x - 6.6} ${c.y - 18.9}L${c.x} ${c.y}L${c.x - 18.7} ${c.y - 7}"/>
  <path pathLength="100" class="cl" id="s01-l1" d="M${c.x + 10} ${c.y - 6}L${edge} ${ly}"/>
</svg>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="cp" id="s01-l2" d="M${edge + 4} ${ly}H${COL - 12}"/>
</svg>
<div class="stack" id="s01-stack">
  <div id="s01-k1"><b>160</b> PADATI · FOOT</div>
  <div id="s01-k2"><b>50</b> ASHVA · HORSE</div>
  <div id="s01-k3"><b>10</b> GAJA · ELEPHANTS</div>
</div>
<div class="callout-label" id="s01-t1" style="left:${COL}px;top:${ly - 19}px">out of the Kaurava camp,<br>toward the Pandava camp</div>
<div class="keys" id="s01-k4" style="top:${ly + 52}px">WAVE 1 OF 2</div>`;
    return `${m.video}\n${overlay("s01-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s01-m"), $("s01-m-vw")], { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.out" }, S);
    k.rise($("s01-mcap"), S + 0.5, { y: 6, dur: 0.5 });
    k.rise([$("s01-k1"), $("s01-k2"), $("s01-k3")], k.word(seg, "220") - 0.1, { y: 10, dur: 0.5, stagger: 0.22 });
    const m = k.word(seg, "march") - 0.25;
    k.draw([$("s01-a")], m, 0.8, 0, "power2.inOut");
    k.draw([$("s01-ah")], m + 0.72, 0.2, 0, "power2.out");
    k.draw([$("s01-l1")], m + 0.78, 0.4, 0, "power2.out"); // from the arrow's head, once it lands
    k.draw([$("s01-l2")], m + 1.1, 0.25, 0, "power2.out");
    k.rise([$("s01-t1"), $("s01-k4")], m + 1.18, { y: 10, dur: 0.5, stagger: 0.2 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("220") - 0.05, vol: 0.16 }];
  },
};
