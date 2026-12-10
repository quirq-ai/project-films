// 06 · Build. Six defenses going up in the left pass before wave 1 of Day 10 (build.mp4,
// 10 Dec 2026, 4.5 s, its last frame held as build-held.mp4): keys 1, 2 and 3 pick a defense
// from the build bar and a click places it (main.gd:616 to :682); gold falls from 980 to 530,
// 4 x 60 + 120 + 90 (towers.gd:10 to :17). On "machans" the four Archer Machans are ringed,
// on "shataghni" the Shataghni, on "serpent" the Naga Stambha, the serpent pillar
// (towers.gd:16). Positions are read off the held frame (1600x900).

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 120, y: 214, w: 1150 }, H = 647; // 1600x900 video at 0.71875
const X = (x) => Math.round(M.x + x * 0.71875), Y = (y) => Math.round(M.y + y * 0.71875);
const COL = 1330;

export default {
  id: "06",
  css: CALLOUT_CSS("s06") + `
#s06-ov .callouts { position: absolute; left: 0; top: 0; overflow: visible; }
#s06-ov .onimg { filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.6)); }
#s06-ov .onimg .cl { stroke: #ffffff; stroke-width: 3; }
#s06-ov .keys { position: absolute; left: ${COL}px; font: 400 16px/1.7 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s06 .mcap { left: ${M.x}px; top: ${M.y + H + 22}px; }
`,
  html(ctx) {
    const m = clip(ctx, "build-held.mp4", M, H, { id: "s06-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(ctx.seg.fig, "BUILDING IN THE LEFT PASS · LIVE, 10 DEC 2026")}
${m.frame}
<div class="mcap" id="s06-mcap">DAY 10, BEFORE WAVE 1 · GOLD 980 TO 530</div>`;
  },
  extra(ctx) {
    const m = clip(ctx, "build-held.mp4", M, H, { id: "s06-m", start: ctx.seg.start, dur: ctx.seg.dur });
    // the held frame: machans at (622, 500), (975, 500), (418, 605), (1183, 605);
    // the Shataghni at (800, 695); the Naga Stambha at (800, 398)
    const mach = [[622, 492], [975, 492], [418, 597], [1183, 597]];
    const sh = { x: X(800), y: Y(690) }, ng = { x: X(800), y: Y(398) };
    const edge = M.x + M.w;
    // labels stacked in the order the defenses stand on screen (Naga Stambha highest), so
    // no two leaders cross
    const y1 = 470, y2 = 600, y3 = 372;
    const rings = mach.map(([x, y], i) => `<ellipse pathLength="100" class="cl" id="s06-c1${i}" cx="${X(x)}" cy="${Y(y)}" rx="30" ry="44"/>`).join("\n  ");
    const inner = `<svg class="callouts onimg" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${rings}
  <path pathLength="100" class="cl" id="s06-l1a" d="M${X(975) + 30} ${Y(492) - 20}L${edge} ${y1}"/>
  <ellipse pathLength="100" class="cl" id="s06-c2" cx="${sh.x}" cy="${sh.y}" rx="40" ry="30"/>
  <path pathLength="100" class="cl" id="s06-l2a" d="M${sh.x + 40} ${sh.y}L${edge} ${y2}"/>
  <ellipse pathLength="100" class="cl" id="s06-c3" cx="${ng.x}" cy="${ng.y}" rx="24" ry="50"/>
  <path pathLength="100" class="cl" id="s06-l3a" d="M${ng.x + 24} ${ng.y + 10}L${edge} ${y3}"/>
</svg>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="cp" id="s06-l1b" d="M${edge + 4} ${y1}H${COL - 12}"/>
  <path pathLength="100" class="cp" id="s06-l2b" d="M${edge + 4} ${y2}H${COL - 12}"/>
  <path pathLength="100" class="cp" id="s06-l3b" d="M${edge + 4} ${y3}H${COL - 12}"/>
</svg>
<div class="callout-label" id="s06-t1" style="left:${COL}px;top:${y1 - 19}px">four Archer Machans</div>
<div class="keys" id="s06-k1" style="top:${y1 + 22}px">KEY 1 · 60 GOLD</div>
<div class="callout-label" id="s06-t3" style="left:${COL}px;top:${y3 - 19}px">the Naga Stambha</div>
<div class="keys" id="s06-k3" style="top:${y3 + 22}px">KEY 3 · 90 GOLD</div>
<div class="callout-label" id="s06-t2" style="left:${COL}px;top:${y2 - 19}px">a Shataghni</div>
<div class="keys" id="s06-k2" style="top:${y2 + 22}px">KEY 2 · 120 GOLD</div>`;
    return `${m.video}\n${overlay("s06-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s06-m"), $("s06-m-vw")], { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.out" }, S);
    k.rise($("s06-mcap"), S + 0.5, { y: 6, dur: 0.5 });
    // the defenses go up at 0.47 s (machan), 1.07 (machan), 1.67 (Naga Stambha), 2.27 (Shataghni),
    // 2.87 and 3.47 (machans) into the clip; no ring lands before its defense stands
    const stands = [0.47, 1.07, 2.87, 3.47];
    const beats = [["machans", 1, [0, 1, 2, 3]], ["shataghni", 2], ["serpent", 3]];
    for (const [w, i, many] of beats) {
      const t = k.word(seg, w) - 0.18;
      if (many) many.forEach((j) => k.draw([$(`s06-c1${j}`)], Math.max(t + j * 0.12, S + stands[j] + 0.15), 0.45, 0, "power2.inOut"));
      else k.draw([$(`s06-c${i}`)], t, 0.45, 0, "power2.inOut");
      k.draw([$(`s06-l${i}a`)], t + 0.3, 0.4, 0, "power2.out");
      k.draw([$(`s06-l${i}b`)], t + 0.66, 0.2, 0, "power2.out");
      k.rise([$(`s06-t${i}`), $(`s06-k${i}`)], t + 0.7, { y: 10, dur: 0.5, stagger: 0.15 });
    }
  },
  sfx(ctx) {
    // a defense goes up at clip frames 14, 32, 50, 68, 86 and 104 (build.mp4)
    return [14, 32, 50, 68, 86, 104].map((f) => ({ name: "tick", at: ctx.seg.start + f / 30, vol: 0.14 }));
  },
};
