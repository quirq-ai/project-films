// 01 · Pick a command. The hook: a real recording of the live home page (docs.quirq.dev,
// 10 Dec 2026, 2x, scripts/rec2x.mjs). At 0.43 s qq test is picked from the list; the command
// types itself and its four PASS lines arrive with the recorded waits (home-qq.json:169 to 198:
// 0.684, 0.168, 2.72 cut to 1.5, 1.074 s). A ring marks the pick; a bracket marks the output on
// "plays back"; the info bar's own Recorded badge is underlined on "real". The HUD counts the
// 46 commands up from zero.

import { clip, overlay, CALLOUT_CSS, ring, uline, bracket, lead, label, HOME, HOOK_CROP, HOOK_M } from "./_kit.mjs";

const pick = (ctx) => clip(ctx, "pick.mp4", HOOK_CROP, HOOK_M, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur, ...HOME });

export default {
  id: "01",
  css: CALLOUT_CSS("s01"),
  html(ctx) {
    return pick(ctx).frame;
  },
  extra(ctx) {
    const m = pick(ctx);
    const { X, Y } = m;
    // the picked row (1x 799 to 1087, 358 to 389), the four output lines (1x rows 163 to 245,
    // ending by x 306), the Recorded badge in the info bar (1x 33 to 84, baseline 421)
    const row = { x: X(799) - 4, y: Y(358) - 3, w: X(1087) - X(799) + 8, h: Y(389) - Y(358) + 6 };
    const bx = X(322);
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${ring("s01-c1", row.x, row.y, row.w, row.h, 8)}
  ${lead("s01-l1", row.x + row.w + 4, row.y + row.h / 2, 1432, row.y + row.h / 2)}
  ${bracket("s01-c2", bx, Y(163), Y(245), -1, 12)}
  ${uline("s01-c3", X(33) - 2, X(84) + 2, Y(431))}
  ${lead("s01-l3", X(58), Y(431) - 40, X(58), Y(431) - 22)}
</svg>
${label("s01-t1", 1444, row.y + row.h / 2 - 18, "picked")}
${label("s01-t2", bx + 22, Math.round((Y(163) + Y(245)) / 2) - 18, "plays back what it printed")}
${label("s01-t3", X(33) - 2, Y(431) - 78, "a real run")}`;
    return `${m.video}\n${overlay("s01-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s01-m"), $("s01-m-vw")], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out" }, S);
    // the pick lands at 0.43 s into the recording
    k.draw([$("s01-c1")], S + 0.36, 0.35, 0, "power2.out");
    k.draw([$("s01-l1")], S + 0.62, 0.25, 0, "power2.out");
    k.rise($("s01-t1"), S + 0.7, { y: 8, dur: 0.4 });
    // the output, on "plays back"
    const pb = k.word(seg, "plays") - 0.1;
    k.draw([$("s01-c2")], pb, 0.45, 0, "power2.inOut");
    k.rise($("s01-t2"), pb + 0.2, { y: 8, dur: 0.45 });
    // the badge, on "real"
    const real = k.word(seg, "real") - 0.1;
    k.draw([$("s01-c3")], real, 0.35, 0, "power2.out");
    k.draw([$("s01-l3")], real + 0.15, 0.2, 0, "power2.out");
    k.rise($("s01-t3"), real + 0.2, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.seg.start + 0.43, vol: 0.2 }];
  },
};
