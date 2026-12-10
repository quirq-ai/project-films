// 06 · Type one. A real recording of the live home page (10 Dec 2026, 2x), the terminal pane
// only: qq status is typed (0.47 to 1.27 s) and entered (1.73 s); it is a known command, an
// Example, so its output plays back under the example note (2.33 s). Then xo ops is typed and
// entered (4.67 s): not in this replay, Try xo --version, or type help (home-terminal.tsx:260
// to 266). Callouts land on the words: the typed command on "Known", the output on "play back",
// the miss on "nowhere", the suggestion on "suggestion".

import { clip, overlay, CALLOUT_CSS, ring, uline, bracket, lead, label, HOME } from "./_kit.mjs";

const CROP = { x: 0, y: 0, w: 776, h: 460 };
const M = { x: 140, y: 222, w: 1086 };
const rec = (ctx) => clip(ctx, "typed.mp4", CROP, M, { id: "s06-m", start: ctx.seg.start, dur: ctx.seg.dur, ...HOME });

export default {
  id: "06",
  css: CALLOUT_CSS("s06"),
  html(ctx) {
    return `${ctx.fig(3, "TYPE ONE · LIVE, 10 DEC 2026")}
${rec(ctx).frame}`;
  },
  extra(ctx) {
    const m = rec(ctx);
    const { X, Y } = m;
    // 1x rows (centres): typed 131, note 152, output 173 and 194, miss 235.5. The terminal is
    // monospaced: character i starts at x 21 + 7.7 i.
    const cell = (i) => 21 + 7.7 * i;
    const bx = X(552);
    // "Try xo --version" is characters 30 to 45 of the miss note
    const tr = { x: X(cell(30)) - 5, y: Y(226) - 3, w: X(cell(46)) - X(cell(30)) + 8, h: Y(245) - Y(226) + 6 };
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${uline("s06-u1", X(cell(20)), X(cell(29)), Y(140))}
  ${bracket("s06-c2", bx, Y(143), Y(203), -1, 12)}
  ${uline("s06-u3", X(cell(2)), X(cell(29)), Y(245))}
  ${ring("s06-c4", tr.x, tr.y, tr.w, tr.h, 8)}
  ${lead("s06-l4", tr.x + tr.w / 2, tr.y + tr.h + 2, tr.x + tr.w / 2, tr.y + tr.h + 30)}
</svg>
${label("s06-t1", X(258), Y(131) - 20, "a known command")}
${label("s06-t2", bx + 22, Math.round((Y(143) + Y(203)) / 2) - 18, "plays back")}
${label("s06-t3", X(500), Y(235.5) - 19, "runs nowhere")}
${label("s06-t4", tr.x + tr.w / 2 - 80, tr.y + tr.h + 34, "a suggestion")}`;
    return `${m.video}\n${overlay("s06-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s06-m"), $("s06-m-vw")], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.02);
    const known = Math.max(S + 1.78, k.word(seg, "Known") - 0.05);
    k.draw([$("s06-u1")], known, 0.35, 0, "power2.out");
    k.rise($("s06-t1"), known + 0.1, { y: 8, dur: 0.4 });
    const play = Math.max(S + 2.45, k.word(seg, "play") - 0.1);
    k.draw([$("s06-c2")], play, 0.4, 0, "power2.inOut");
    k.rise($("s06-t2"), play + 0.15, { y: 8, dur: 0.4 });
    const nowhere = Math.max(S + 4.72, k.word(seg, "nowhere") - 0.1);
    k.draw([$("s06-u3")], nowhere, 0.4, 0, "power2.inOut");
    k.rise($("s06-t3"), nowhere + 0.15, { y: 8, dur: 0.4 });
    const sug = k.word(seg, "suggestion") - 0.1;
    k.draw([$("s06-c4")], sug, 0.4, 0, "power2.out");
    k.draw([$("s06-l4")], sug + 0.2, 0.2, 0, "power2.out");
    k.rise($("s06-t4"), sug + 0.25, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    const s = ctx.seg.start;
    return [
      { name: "keys", at: s + 0.45, vol: 0.22 },
      { name: "keys", at: s + 3.3, vol: 0.2 },
    ];
  },
};
