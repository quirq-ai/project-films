// 12: what happens instead. A new file is tied on at the knot. Its first line says which file to read
// and how far. The old file has the same fingerprint before and after: it was not touched at all.
import { RUN } from "./_lab.mjs";
import { flag, labelCss, labelWords, overCord } from "./_label.mjs";
import { art, css, hours, knot1, lab, motion, newCord, peg, plate, second, tie, trunk } from "./_world.mjs";

export default {
  id: "12",
  css: `${css("#s12")}${labelCss("#s12")}
${hours("#s12", [1, 1, 1])}
#s12 .plate-column { opacity: .3; }
#s12 .place { top: 748px; }`,
  html: (ctx) => `${ctx.fig(5, `WHAT IS ON THE DISK AFTER IT · ${RUN}`)}
${art([peg(), trunk(), newCord("s12-m"), second(), knot1(), tie(),
    `<g class="br"><path class="ac" d="M792,426H806V524"/><path class="ac" d="M792,622H806V524"/><path class="ac" d="M806,524H822"/></g>`, flag()])}
${plate(ctx, "column")}
${plate(ctx, "label")}
${art([overCord()])}
${lab("s12-last", 836, 511, "THE LAST TURN", "acc")}
<div class="place l" id="s12-only">only the thread</div>
${labelWords("s12")}`,
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { w } = H;
    [9, 11, 13].forEach((x, i) => H.set(i, x, S - 0.05));
    // the clocks have no part in this
    H.hide(".plate-column", w("starts") - 0.3, 0.3, { from: 0.3 });
    H.hide([".br", "#s12-last", "#s12-only"], w("starts") - 0.3, 0.25);
    // a new file, tied on at the knot
    H.engrave(".O-tie", w("starts") - 0.05, 0.4);
    H.grow("#s12-m .rv", w("starts"), 1.3);
    H.rise("#s12-new", w("new"), { y: 8, dur: 0.35 });
    H.engrave(".O-tag", w("starts") + 0.15, 0.8);
    H.show(".O-over", w("new") + 0.6, 0.1);
    H.show([".fp", "#s12-old", "#s12-b", "#s12-a"], w("first") - 0.3, 0.4, { to: 0.55 });
    H.rise(["#s12-x0", "#s12-x1"], w("new") + 0.3, { y: 8, dur: 0.35, stagger: 0.08 });
    // its first line
    H.write("#s12-j0", w("line") - 0.1, 0.5); H.write("#s12-j1", w("line") + 0.3, 0.4);
    H.strike("#s12-u0", w("read"), 0.35); H.rise("#s12-m0", w("read") - 0.02, { y: 8, dur: 0.3 });
    H.strike("#s12-u1", w("up"), 0.2); H.rise("#s12-m1", w("up") - 0.02, { y: 8, dur: 0.3 });
    H.draw(".flag", w("here") - 0.12, 0.35, 0); H.rise("#s12-l20", w("here") - 0.05, { y: 6, dur: 0.25 });
    // the old file, before and after
    H.show([".fp", "#s12-old", "#s12-b", "#s12-a"], w("compared") - 0.1, 0.25, { from: 0.55, again: true });
    H.write("#s12-f0", w("before") - 0.15, 0.4);
    H.write("#s12-f1", w("after") - 0.1, 0.4);
    H.rise("#s12-eq", w("Not") - 0.05, { y: 10, dur: 0.3 });
    H.rise("#s12-same", w("Not") + 0.05, { y: 8, dur: 0.35 });
    k.pulseMeter(w("Not"), 2.2);
  }),
  sfx: (ctx) => [{ name: "pencil", at: ctx.word("starts") + 0.15, vol: 0.18 }, { name: "seal", at: ctx.word("Not"), vol: 0.3 }],
};
