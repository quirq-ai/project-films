// 15 · The same wall as in frame 01, and now the empty place is filled: a second meter that counts
// finished and checked jobs. Between the two stands the sum (lab/out.txt, step 5): 14.03 cents in,
// 3 jobs out, 4.68 cents for each one finished. The left meter reaches its total on "in".

import { wall, wallCss, wallRuns, under, underCss, WG } from "./_wall.mjs";
import { withKit } from "./_motion.mjs";

const ROW = [226, 346, 490];

export default {
  id: "15",
  css: `${wallCss("#s15")}${underCss("#s15")}
#s15 .nu { position: absolute; left: 600px; width: 348px; text-align: right; font: var(--display-w) 116px/1 var(--display); color: var(--ink); white-space: nowrap; font-variant-numeric: tabular-nums; }
#s15 .tx { position: absolute; left: 984px; width: 340px; font: italic var(--serif-w) 43px/1.08 var(--serif); color: var(--ink2); white-space: nowrap; }
#s15 .ru { position: absolute; left: 640px; top: 474px; width: 640px; height: 2.4px; background: var(--ink); transform-origin: 0 50%; }
#s15 .blue { color: var(--link); }`,
  html(ctx) {
    return `${ctx.fig(11, "WHAT FOUR TRIES OF ONE JOB USED, AND WHAT THEY FINISHED")}
<div id="s15-big">${wall(ctx, "s15")}</div>
<div class="nu" data-layout-allow-overlap id="s15-a1" style="top:${ROW[0]}px">14.03¢</div><div class="tx" id="s15-a2" style="top:${ROW[0] + 46}px">went in</div>
<div class="nu blue" data-layout-allow-overlap id="s15-b1" style="top:${ROW[1]}px">3</div><div class="tx" id="s15-b2" style="top:${ROW[1] + 46}px">jobs came out</div>
<div class="ru" id="s15-ru"></div>
<div class="nu blue" id="s15-c1" style="top:${ROW[2]}px">4.68¢</div><div class="tx blue" id="s15-c2" style="top:${ROW[2] + 12}px">for each one<br>really finished</div>
${under("s15", ["what AI uses", "counted, word by word"], ["what it finishes", "counted, job by job"])}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    k.fade($(".fig"), S + 0.75, 0.4); // once the small wall has flown past
    H.runs(tl, S, T, k, "s15");
    // the small wall flies back (its own clip), and the big one takes its place
    k.fade($("#s15-big"), S + 0.5, 0.34);
    // the second meter comes in and seats in the empty place
    const at = w("now") - 0.1, sit = at + 0.85, m = [$(".K-m2"), $(".K-m2d"), $("#s15-two")];
    tl.fromTo(m, { x: 640 }, { x: 0, duration: sit - at, ease: "power3.out" }, at);
    tl.fromTo(m, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, at);
    for (const q of [".K-ring", ".K-bracket", ".K-stubs"]) tl.fromTo($(q), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none" }, sit - 0.3);
    // connected, it catches up with the counter in the corner: the three jobs of frame 14
    k.countUp($("#s15-n"), sit + 0.1, 0.55, 0, 3);
    k.rise($("#s15-u1"), S + 0.75, { y: 12, dur: 0.45 });
    k.rise($("#s15-u2"), sit - 0.1, { y: 12, dur: 0.45 });
    // in, out, and what one finished job took
    k.rise($("#s15-a1"), w("Fourteen") - 0.1, { y: 18, dur: 0.5 });
    k.rise($("#s15-a2"), w("went") - 0.1, { y: 10, dur: 0.4 });
    k.pulseMeter(w("cents"), 1.8);
    k.rise($("#s15-b1"), w("three") - 0.12, { y: 18, dur: 0.45 });
    k.rise($("#s15-b2"), w("jobs") - 0.15, { y: 10, dur: 0.4 });
    k.strike($("#s15-ru"), w("under") - 0.1, 0.4);
    k.rise($("#s15-c1"), w("five") - 0.1, { y: 18, dur: 0.5 });
    k.rise($("#s15-c2"), w("each") - 0.15, { y: 10, dur: 0.45 });
  }, { runs: wallRuns }, WG),
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("now"), vol: 0.12 },
      { name: "seal", at: ctx.word("second") + 0.05, vol: 0.3 },
      { name: "tick", at: ctx.word("now") + 0.95, vol: 0.18 }, { name: "tick", at: ctx.word("now") + 1.13, vol: 0.18 }, { name: "tick", at: ctx.word("now") + 1.31, vol: 0.2 },
      { name: "tick", at: ctx.word("three"), vol: 0.2 },
    ];
  },
};
