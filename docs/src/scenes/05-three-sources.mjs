// 05 · Three sources. A real recording of the live home page (10 Dec 2026, 2x): on the xo tab,
// xo projects is picked (at about 1.2 s) and plays back under its stand-in note. Every command
// carries its source (home-commands.ts:16): on "labelled" the info bar's Stand-in badge and the
// list's Stand-in tag are ringed; then the page's own legend is underlined part by part, each
// with its count from home-commands.ts (FACTS.md): 16 recorded on "sixteen", 20 stand-in on
// "twenty" (with the terminal's stand-in note), 10 example on "ten" (with the list's Example
// tag). The counts collect in the margin and add up to the HUD's 46.

import { clip, overlay, CALLOUT_CSS, ring, uline, label, HOME, HOOK_CROP, HOOK_M } from "./_kit.mjs";

const rec = (ctx) => clip(ctx, "standin.mp4", HOOK_CROP, HOOK_M, { id: "s05-m", start: ctx.seg.start, dur: ctx.seg.dur, ...HOME });

export default {
  id: "05",
  css: CALLOUT_CSS("s05"),
  html(ctx) {
    return `${ctx.fig(2, "THREE SOURCES · LIVE, 10 DEC 2026")}
${rec(ctx).frame}`;
  },
  extra(ctx) {
    const m = rec(ctx);
    const { X, Y } = m;
    const box = (id, x1, y1, x2, y2, pad = 4, r = 8) => ring(id, X(x1) - pad, Y(y1) - pad, X(x2) - X(x1) + 2 * pad, Y(y2) - Y(y1) + 2 * pad, r);
    // 1x positions measured on the recording's frames (STORYBOARD.md)
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${box("s05-c0", 804, 487, 1087, 517, 3)}
  ${box("s05-c1", 18, 411, 80, 431)}
  ${box("s05-c2", 1031, 492, 1081, 510, 4, 6)}
  ${uline("s05-u1", X(207), X(323), Y(527))}
  ${uline("s05-u2", X(325), X(728), Y(527))}
  ${uline("s05-u2b", X(113), X(468), Y(114))}
  ${uline("s05-u3", X(263), X(639), Y(544))}
  ${box("s05-c3", 1031, 523, 1081, 541, 4, 6)}
</svg>
${label("s05-t1", 1446, 690, "<b>16</b>recorded")}
${label("s05-t2", 1446, 740, "<b>20</b>stand-in")}
${label("s05-t3", 1446, 790, "<b>10</b>example")}`;
    return `${m.video}\n${overlay("s05-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s05-m"), $("s05-m-vw")], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.02);
    // the pick, at about 1.2 s into the recording
    k.draw([$("s05-c0")], S + 1.05, 0.3, 0, "power2.out");
    tl.fromTo($("s05-c0"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, S + 1.9);
    // "labelled": the badge and the tag
    const lab = k.word(seg, "labelled") - 0.1;
    k.draw([$("s05-c1"), $("s05-c2")], lab, 0.4, 0.15, "power2.out");
    // the three sources, each on its count
    const at = [k.word(seg, "sixteen") - 0.1, k.word(seg, "twenty") - 0.1, k.word(seg, "ten") - 0.1];
    k.draw([$("s05-u1")], at[0], 0.4, 0, "power2.inOut");
    k.draw([$("s05-u2"), $("s05-u2b")], at[1], 0.5, 0.2, "power2.inOut");
    k.draw([$("s05-u3"), $("s05-c3")], at[2], 0.5, 0.2, "power2.inOut");
    at.forEach((t, i) => k.rise($(`s05-t${i + 1}`), t + 0.1, { y: 10, dur: 0.45 }));
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.seg.start + 1.2, vol: 0.18 }];
  },
};
