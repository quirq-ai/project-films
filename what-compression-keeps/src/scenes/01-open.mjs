// 01 · What did it lose? The strip alone in the middle of the frame, three lines a minute. It gets
// smaller and leaves the outline of the place it filled, and the question goes beside that place.
// How it got smaller is not shown, because the answer depends on it. 0.4 of its height and 0.4 of
// its width is the 6.24 times that the zip takes off the log.

import { P, FOLDED, minute, paperCss, strip, ghost, ov, motion } from "./_paper.mjs";

const X = 176, Y = 112, n = 6;

export default {
  id: "01",
  css: `${paperCss("#s01")}
#s01 .q { position: absolute; left: 858px; top: 356px; font: var(--display-w) 208px/0.98 var(--display); color: var(--ink); letter-spacing: -0.012em; white-space: nowrap; }
#s01 .q span { display: inline-block; }
#s01 .q .k { color: var(--link); }
#s01 .ov text.nm { font-size: 27px; font-weight: 500; }
`,
  html() {
    const panels = [minute("16:00"), minute("16:01"), { more: "2,865 lines" }, minute("07:57"), minute("07:58"), minute("07:59")];
    return `<div class="pw" id="s01-pw">${ov(`
<g id="s01-gh">${ghost({ id: "s01-g", x: X, y: Y, n })}</g>
<g id="s01-fit" data-k="${Math.sqrt(FOLDED).toFixed(4)}" data-x="${X + P.w / 2}" data-y="${Y + P.h * n}">${strip({ id: "s01-st", x: X, y: Y, panels })}</g>
<text class="nm" id="s01-nm" x="${X}" y="${Y - 20}">night.log</text>`)}</div>
<div class="q"><div><span id="s01-q1" data-layout-allow-overlap>What</span> <span id="s01-q2" data-layout-allow-overlap>did</span></div><div><span id="s01-q3" data-layout-allow-overlap>it</span> <span class="k" id="s01-q4" data-layout-allow-overlap>lose?</span></div></div>`;
  },
  motion: motion(function ($, w) {
    const fit = $("#s01-fit"), K = +fit.dataset.k, cx = +fit.dataset.x, cy = +fit.dataset.y, side = 800 - cx;
    const go = w("gets") - S, done = w("smaller") - S + 0.62;
    k.rise($("#s01-st-m"), S + 0.02, { y: 46, dur: 0.6 });
    k.rise($("#s01-nm"), S + 0.2, { y: 10, dur: 0.4 });
    clock((t) => {
      const p = ramp(t, go, done), z = 1 + (K - 1) * p, dx = side * (1 - ramp(t, go, done + 0.15));
      fit.setAttribute("transform", `translate(${(cx * (1 - z)).toFixed(2)} ${(cy * (1 - z)).toFixed(2)}) scale(${z.toFixed(4)})`);
      $("#s01-pw").style.transform = `translate(${(dx * 0.9).toFixed(2)}px, ${(-6 * ramp(t, 0, T)).toFixed(2)}px)`;
      $("#s01-gh").style.opacity = ramp(t, go + 0.1, go + 0.35).toFixed(3);
    });
    [["#s01-q1", "What"], ["#s01-q2", "did"], ["#s01-q3", "it"], ["#s01-q4", "lose"]].forEach(([id, x]) => k.rise($(id), w(x) - 0.12, { y: 30, dur: 0.5 }));
  }),
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("gets"), vol: 0.24 }, { name: "seal", at: ctx.word("lose") - 0.04, vol: 0.2 }];
  },
};
