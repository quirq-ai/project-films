// 09 · Session shape (night). LOCAL RUN: the made-up session's Overview, tiles, session
// shape and cumulative cost. The bars are boxed on "tokens", the cost line on "cost", and
// on "failed" turn 8's red bar is ringed and tied to the Tool errors tile ("first at turn #8").

import { mount } from "./_mount.mjs";

const CROP = { x: 228, y: 60, w: 1352, h: 606 };
const M = { x: 240, y: 236, w: 1250 };

export default {
  id: "09",
  css: `
#s09 .callout-label.r { left: 1522px; }
`,
  html(ctx) {
    const m = mount(ctx, "lr-overview@2x.png", CROP, M, { id: "s09-m" });
    const { X, Y } = m;
    const bars = [X(238), Y(232), X(1570), Y(334)];
    const cost = [X(238), Y(352), X(1570), Y(442)];
    const tile = [X(1320), Y(68), X(1580), Y(170)];
    const red = { cx: X(1040), cy: Y(262), rx: 44, ry: 17 };
    const mid = (r) => Math.round((r[1] + r[3]) / 2);
    return `${ctx.fig(7, "ONE SESSION'S SHAPE · LOCAL RUN, MADE-UP SESSION")}
<div class="rig" id="s09-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s09-c1" x="${bars[0]}" y="${bars[1]}" width="${bars[2] - bars[0]}" height="${bars[3] - bars[1]}" rx="8"/>
  <path pathLength="100" id="s09-l1" d="M${bars[2] + 4} ${mid(bars)}L1510 ${mid(bars)}"/>
  <rect pathLength="100" id="s09-c2" x="${cost[0]}" y="${cost[1]}" width="${cost[2] - cost[0]}" height="${cost[3] - cost[1]}" rx="8"/>
  <path pathLength="100" id="s09-l2" d="M${cost[2] + 4} ${mid(cost)}L1510 ${mid(cost)}"/>
  <ellipse pathLength="100" id="s09-c3" cx="${red.cx}" cy="${red.cy}" rx="${red.rx}" ry="${red.ry}"/>
  <path pathLength="100" id="s09-l3" d="M${red.cx + 30} ${red.cy - 14}L${tile[0] - 6} ${tile[3] + 6}"/>
  <rect pathLength="100" id="s09-c4" x="${tile[0]}" y="${tile[1]}" width="${tile[2] - tile[0]}" height="${tile[3] - tile[1]}" rx="8"/>
  <path pathLength="100" id="s09-l4" d="M${tile[2] + 4} ${mid(tile)}L1510 ${mid(tile)}"/>
</svg>
<div class="callout-label r" id="s09-t1" style="top:${mid(bars) - 20}px">tokens per turn</div>
<div class="callout-label r" id="s09-t2" style="top:${mid(cost) - 20}px">the cost, adding up</div>
<div class="callout-label r" id="s09-t4" style="top:${mid(tile) - 20}px">turn 8: a tool failed</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s09-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s09-rig"), { scale: 1, transformOrigin: "45% 45%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    const beat = (c, l, t, at) => {
      k.draw([$(c)], at, 0.6, 0, "power2.inOut");
      if (l) k.draw([$(l)], at + 0.35, 0.3, 0, "power2.out");
      if (t) k.rise($(t), at + 0.5, { y: 10, dur: 0.5 });
    };
    beat("#s09-c1", "#s09-l1", "#s09-t1", k.word(seg, "tokens") - 0.15);
    beat("#s09-c2", "#s09-l2", "#s09-t2", k.word(seg, "cost") - 0.15);
    const f = k.word(seg, "failed") - 0.45;
    beat("#s09-c3", "#s09-l3", null, f);
    beat("#s09-c4", "#s09-l4", "#s09-t4", f + 0.5);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("failed") - 0.4, vol: 0.18 },
    ];
  },
};
