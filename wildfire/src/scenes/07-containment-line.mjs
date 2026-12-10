// 07 · Containment line. A real drag with the live app's "Containment line" tool at Day 2
// 00:00 (10 Dec 2026), recorded frame by frame: the line is drawn along the valley road
// (frames 16 to 86), the model re-solves on release (frame 87), then the clock runs on to Day
// 2 14:00 and the fire stops at the line. Without the line the default run burns over Quarry
// Road homes at 11:40 on day 2 (its alerts); with it they are not reached in the 24 h run.
// Callouts: the line's list item on "line", the release on "solves", the default run on "no
// longer", the homes on "Quarry", their count on "sixty-eight". HUD: 2,248 to 5,780 acres.

import { clip, overlay, CALLOUT_CSS, LIST_CSS, MAP_CSS } from "./_kit.mjs";

const M = { x: 110, y: 212, w: 1120 }, H = 650; // line.mp4: page (300, 330) 948 x 550 at 1.18143
const X = (x) => Math.round(M.x + (x - 300) * 1.18143), Y = (y) => Math.round(M.y + (y - 330) * 1.18143);
const LX = M.x + M.w + 40;

export default {
  id: "07",
  css: CALLOUT_CSS("s07") + LIST_CSS("s07") + MAP_CSS("s07"),
  html(ctx) {
    const m = clip(ctx, "line.mp4", M, H, { id: "s07-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(4, "CONTAINMENT LINE · LIVE, 10 DEC 2026, DAY 2 FROM 00:00")}
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "line.mp4", M, H, { id: "s07-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const q = { x: X(832), y: Y(791) }; // Quarry Road homes marker
    const items = ["drawn along the valley road", "the model re-solves on release", "without it: burned over at 11:40, day 2"];
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <circle pathLength="100" class="cl" id="s07-c1" cx="${q.x}" cy="${q.y}" r="34"/>
</svg>
<div class="ml" id="s07-t1" style="left:${q.x + 46}px;top:${q.y - 18}px">68 homes</div>
${items.map((t, i) => `<div class="li" id="s07-i${i + 1}" style="left:${LX}px;top:${300 + i * 60}px"><b>${i + 1}</b><span>${t}</span></div>`).join("\n")}`;
    return `${m.video}\n${overlay("s07-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s07-m"), $("s07-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    k.rise($("s07-i1"), k.word(seg, "line") - 0.05, { y: 8, dur: 0.45 });
    k.rise($("s07-i2"), k.word(seg, "solves") - 0.1, { y: 8, dur: 0.45 });
    k.rise($("s07-i3"), k.word(seg, "no") - 0.1, { y: 8, dur: 0.45 });
    k.draw([$("s07-c1")], k.word(seg, "Quarry") - 0.12, 0.45, 0, "power2.out");
    k.rise($("s07-t1"), k.word(seg, "sixty-eight") - 0.1, { y: 8, dur: 0.45 });
    for (const [t, v, d] of seg.cnt) k.counter(S + t, "ACRES BURNED", v, d);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.seg.start + 16 / 30, vol: 0.12 }, { name: "seal", at: ctx.seg.start + 87 / 30, vol: 0.16 }];
  },
};
