// 14 TWO WINDOWS, ONE FILE. Two programs borrow the one notebook. The line of the talk grows on
// from its last bead, and parts in two: a side for each window. Nothing warns anybody.
import { css, motion } from "./_kit.mjs";
import { split, splitCss } from "./_split.mjs";

const sc = "#s14";
export default {
  id: "14",
  css: `${css(sc, { night: true })}${splitCss(sc)}`,
  html: (ctx) => `
${split(ctx, "s14")}
${ctx.fig(8, "LOCAL RUN · A STAND-IN MODEL")}`,
  motion: motion(function (tl, S, T, k, seg, el, H) {
    const w = H.w;
    k.drawPlate(el, S, 2.2, { lblSpan: 0.3 });
    H.show([".K-follow", ".K-drop", ".K-drop2"], S + T + 5, 0.1);
    H.show("#s14-sheet", S + 0.2, 0.5); H.show("#s14-name", S + 0.5, 0.4);
    // one program
    H.draw(".K-lamp0", S + 0.1, 0.8, 0.4); H.draw(".K-lampd0", S + 0.5, 0.5, 0.3);
    H.open("#s14-w0", S + 0.3);
    H.draw(".K-spine", S + 0.5, 0.6, 0); H.draw([".K-beads", ".K-said"], S + 0.6, 0.7, 0.6);
    H.lampOn(["#s14-b0", ".K-rays0"], w("borrow"));
    // and a second one
    H.draw(".K-lamp1", w("so") - 0.15, 0.7, 0.4); H.draw(".K-lampd1", w("so") + 0.25, 0.45, 0.3);
    H.open("#s14-w1", w("so") + 0.2);
    H.lampOn(["#s14-b1", ".K-rays1"], w("two") + 0.2);
    H.show(["#s14-q0-l b", "#s14-q1-l b"], S + 0.8, 0.2);
    // each writes on from the same bead
    H.type("#s14-q0", w("write") - 0.15, w("blue") + 0.1 - w("write"));
    H.draw(".K-left", w("blue") + 0.05, 0.6, 0.4); H.show("#s14-t0", w("blue") + 0.4, 0.3);
    H.draw(".K-left2", w("blue") + 0.6, 0.6, 0.5); H.show("#s14-y0", w("blue") + 0.6, 0.25);
    H.type("#s14-q1", w("add") - 0.2, w("map") + 0.1 - w("add"));
    H.draw(".K-right", w("map") + 0.05, 0.6, 0.4); H.show("#s14-t1", w("map") + 0.4, 0.3);
    H.draw(".K-right2", w("map") + 0.6, 0.6, 0.5); H.show("#s14-y1", w("map") + 0.6, 0.25);
    // in the same file, and no warning
    H.show("#s14-code", w("go") - 0.1, 0.35);
    H.show(["#s14-no0", "#s14-no1"], w("nothing") - 0.1, 0.3);
  }),
  sfx: (ctx) => [
    { name: "tick", at: ctx.word("borrow"), vol: 0.24 }, { name: "tick", at: ctx.word("two") + 0.2, vol: 0.24 },
    { name: "keys", at: ctx.word("write") - 0.1, vol: 0.18 }, { name: "pencil", at: ctx.word("blue") + 0.1, vol: 0.24 },
    { name: "keys", at: ctx.word("add") - 0.15, vol: 0.18 }, { name: "pencil", at: ctx.word("map") + 0.1, vol: 0.24 },
  ],
};
