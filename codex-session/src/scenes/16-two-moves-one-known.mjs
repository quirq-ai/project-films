// 16: Codex does what it is asked, rightly, and lunch moves a second time. Then it is quiet, with two
// numbers: how often lunch moved, and how much of it Codex knows.
import { RUN } from "./_lab.mjs";
import { aroundCol, nightCss, rows, tally, thread, way } from "./_night.mjs";
import { hours, motion, plate } from "./_world.mjs";

export default {
  id: "16",
  css: `${nightCss("#s16")}
${hours("#s16", [1, 1, 1], ["t2-2"])}
#s16 .rl { opacity: 0; }
#s16 .n1 .mk, #s16 .n2 .mk, #s16 .n3 .mk, #s16 .n8 .mk { opacity: 1; }`,
  html: (ctx) => `${ctx.fig(8, `LUNCH MOVES A SECOND TIME · ${RUN}`)}
${thread("s16", [8, 9, 10, 11], aroundCol("this"))}
${plate(ctx, "column")}
${rows("s16")}
${tally("s16")}
<i id="s16-way" data-a="${way(8)[5].join(",")}" data-b="${way(9)[5].join(",")}" hidden></i>`,
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { w } = H, d = H.one("#s16-way").dataset, a = d.a.split(",").map(Number), b = d.b.split(",").map(Number);
    [9, 11, 13].forEach((x, i) => H.set(i, x, S - 0.05));
    H.ring(a, a, S - 0.05, 0.01, "none", true);
    H.hide("#s16-rd", S + 0.1, 0.35);
    // it opens the plan and finds lunch at one
    H.put(".n9", w("opens") - 0.05, { dir: 1 });
    H.ring(a, b, w("opens") + 0.35, 0.4);
    H.show(".n9 .mk", w("opens") + 0.6, 0.1);
    H.box(".n9 .g2 .bx", w("lunch") - 0.05, w("makes") - 0.2);
    H.draw(".this", w("one") - 0.1, 0.45, 0);
    k.counter(w("opens"), "NOTES KEPT", 9, 0.4);
    // and moves it to two
    H.put(".n10", w("moves") - 0.05, { dir: 1 });
    H.turn(2, 13, 14, w("moves") + 0.2, 0.9); H.hour(2, 1, 2, w("two") - 0.02);
    H.put(".n11", w("two") + 0.4, { dir: 1 });
    H.engrave(".O-knot2", w("two") + 0.8, 0.35);
    k.counter(w("two") + 0.45, "NOTES KEPT", 11, 0.5);
    H.rise(["#s16-x0", "#s16-x1"], w("two") + 0.5, { y: 8, dur: 0.4, stagger: 0.1 });
    // two moves: one on the loose end, one on the thread that is read
    H.hide(".loose", w("makes") - 0.1, 0.3, { from: 0.42, to: 1 });
    H.hide(".this", w("makes") - 0.1, 0.3);
    H.show([".n6 .w2 .bx", ".n6 .a2 .bx"], w("makes"), 0.2);
    H.show([".n10 .w0 .bx", ".n10 .a0 .bx"], w("two", 1) - 0.1, 0.2);
    H.rise("#s16-l0", w("makes") - 0.1, { y: 8, dur: 0.3 });
    H.rise("#s16-n0", w("two", 1) - 0.05, { y: 20, dur: 0.4 });
    // Codex knows of one
    H.hide(".loose", w("Codex") - 0.05, 0.5, { to: 0.42 });
    H.rise("#s16-l1", w("Codex") - 0.05, { y: 8, dur: 0.3 });
    H.rise("#s16-n1", w("one", 1) - 0.05, { y: 20, dur: 0.4 });
  }),
  sfx: (ctx) => [{ name: "tick", at: ctx.word("moves") + 0.3, vol: 0.28 }],
};
