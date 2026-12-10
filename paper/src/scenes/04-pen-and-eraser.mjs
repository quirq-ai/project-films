// 04 · Pen and eraser. Recorded live in the session (10 Dec 2026, run.log marks): E picks the
// eraser, one stroke takes the I out of LET IT FLI, P picks the pen up again, three strokes
// make a Y, T picks text, a click opens the box and "fold, throw, try again." is typed and
// added. The shortcuts are app.js:473-474 (p pen, e eraser, t text) and the toolbar's own
// titles say so ("Pen (P)", "Eraser (E)", "Text (T)", index.html:65). The ring on the toolbar
// follows the tool the page shows as active. The HUD counts the eraser stroke and the Y.
//
// f04-fix.mp4 is the page region x 380 to 1420, y 120 to 850, at 0.92. The recorder kept
// its last frame back (FACTS.md), so from 6.65 s, when the text is added, the clip holds the
// still a7-note, taken 0.8 s later on the same screen.

import { clip, overlay, CALLOUT_CSS, KEY_CSS, key } from "./_kit.mjs";

const M = { x: 150, y: 207, w: 957 }, H = 672;
const s = M.w / 1040;
const X = (x) => +(M.x + (x - 380) * s).toFixed(1), Y = (y) => +(M.y + (y - 120) * s).toFixed(1);
// the recording's marks (run.log), seconds from the clip's start = the scene's start
const AT = { E: 0.982, erase: 2.211, eraseUp: 2.775, P: 3.487, Y: [3.822, 4.167, 4.498], T: 5.496, type: 5.726 };

export default {
  id: "04",
  css: CALLOUT_CSS("s04") + KEY_CSS("s04") + `
#s04 .row { position: absolute; left: 1196px; display: flex; align-items: center; gap: 26px; white-space: nowrap; }
#s04 .row .what { font: italic var(--serif-w) 40px/1.1 var(--serif); color: var(--ink); }
#s04 .row .why { display: block; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); margin-top: 10px; font-style: normal; }
`,
  html(ctx) {
    const m = clip(ctx, "f04-fix.mp4", M, H, { id: "s04-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const row = (n, k, what, why, y) => `<div class="row" id="s04-r${n}" style="top:${y}px">${key(k)}<span class="what">${what}<span class="why">${why}</span></span></div>`;
    return `${ctx.fig(1, "PEN, ERASER, TEXT · LIVE, 10 DEC 2026")}
${m.frame}
${row(1, "E", "the eraser", "TAKES THE I OUT", 300)}
${row(2, "P", "the pen", "THREE STROKES: Y", 440)}
${row(3, "T", "text", "A THOUGHT, A NOTE", 580)}`;
  },
  extra(ctx) {
    const { start, dur } = ctx.seg;
    const m = clip(ctx, "f04-fix.mp4", M, H, { id: "s04-m", start, dur });
    const ring = (id, x, y) => `<circle pathLength="100" class="cp" id="${id}" cx="${X(x)}" cy="${Y(y)}" r="23"/>`;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${ring("s04-cE", 806, 155)}
  ${ring("s04-cP", 728, 155)}
  ${ring("s04-cT", 845, 155)}
  <ellipse pathLength="100" class="cp" id="s04-cI" cx="${X(795)}" cy="${Y(697)}" rx="34" ry="52"/>
</svg>`;
    return `${m.video}\n${overlay("s04-ov", start, dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s04-m"), $("s04-m-vw")], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.02);
    const E = S + 0.982, P = S + 3.487, Tt = S + 5.496;
    // the active tool, as the page shows it
    k.draw([$("s04-cE")], E + 0.02, 0.35, 0, "power2.out");
    tl.fromTo($("s04-cE"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, P);
    k.draw([$("s04-cP")], P + 0.02, 0.35, 0, "power2.out");
    tl.fromTo($("s04-cP"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, Tt);
    k.draw([$("s04-cT")], Tt + 0.02, 0.35, 0, "power2.out");
    // the letter the eraser takes
    k.draw([$("s04-cI")], S + 2.0, 0.4, 0, "power2.out");
    tl.fromTo($("s04-cI"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, S + 3.3);
    // the keys, one row per shortcut; the earlier rows step back
    const rows = [$("s04-r1"), $("s04-r2"), $("s04-r3")];
    [E, P, Tt].forEach((t, i) => {
      k.rise(rows[i], t - 0.05, { y: 14, dur: 0.45 });
      if (i > 0) tl.fromTo(rows.slice(0, i), { opacity: 1 }, { opacity: 0.4, duration: 0.3, ease: "none", immediateRender: false }, t);
    });
    // the HUD: the eraser stroke, then the Y
    k.counter(S + 2.82, "STROKES", 47, 0.25);
    k.counter(S + 4.11, "STROKES", 48, 0.2);
    k.counter(S + 4.44, "STROKES", 49, 0.2);
    k.counter(S + 4.78, "STROKES", 50, 0.2);
  },
  sfx(ctx) {
    const s0 = ctx.seg.start;
    return [
      ...[AT.E, AT.P, AT.T].map((t) => ({ name: "tick", at: s0 + t, vol: 0.2 })),
      { name: "pencil", at: s0 + AT.erase, vol: 0.1 },
      ...AT.Y.map((t) => ({ name: "pencil", at: s0 + t, vol: 0.08 })),
      { name: "keys", at: s0 + AT.type + 0.05, vol: 0.22 }, // 50 ms on: clear of the Y pencil on its track
    ];
  },
};
