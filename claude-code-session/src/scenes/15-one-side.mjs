// 15 THE LAST THING YOU ASKED FOR. The same picture goes on. Both windows shut; a third program
// hangs its lamp over the notebook and follows the line, and where it parts it can follow only
// one side. The other side is in the file, and nobody has told it.
import { DROP, FORK } from "../../assets/plates/src/split-geo.mjs";
import { css, labPx, len, motion, over, X } from "./_kit.mjs";
import { split, splitCss } from "./_split.mjs";
import { BLUE, MAP } from "./_lab.mjs";

const sc = "#s15";
export default {
  id: "15",
  css: `${css(sc, { night: true })}${splitCss(sc)}
${sc} .ov circle { stroke-width: 3.6; }
`,
  html: (ctx) => `
${split(ctx, "s15", { third: true })}
${over([len(`<circle cx="${FORK.left}" cy="${FORK.next}" r="17.5"/>`, "s15-o0"), len(`<circle cx="${FORK.right}" cy="${FORK.next}" r="17.5"/>`, "s15-o1")])}
${labPx("s15-k0", X(0), 222, "IT KNOWS", { cls: "acc" })}
${labPx("s15-k1", X(0), 252, BLUE, { cls: "say knows" })}
${labPx("s15-n0", X(1600), 222, "IT HAS NEVER HEARD OF", { at: "r" })}
${labPx("s15-n1", X(1600), 252, MAP, { at: "r", cls: "say knows" })}
${labPx("s15-runs", X(0), 356, "IN OUR RUNS, 4 OF 4.<br>THE DOCS DON'T<br>PROMISE WHICH", { cls: "" })}
${labPx("s15-third", X(DROP.x) + 106, 214, "A THIRD PROGRAM", { cls: "" })}
${ctx.fig(9, "LOCAL RUN · A STAND-IN MODEL")}`,
  motion: motion(function (tl, S, T, k, seg, el, H) {
    const w = H.w;
    // both windows shut, both lamps out; the notebook stays
    H.shut("#s15-w0", S + 0.12); H.lampOff(["#s15-b0", ".K-rays0"], S + 0.24);
    H.shut("#s15-w1", S + 0.34); H.lampOff(["#s15-b1", ".K-rays1"], S + 0.46);
    H.hide(["#s15-no0", "#s15-no1"], S + 0.2, 0.25);
    H.hide("#s15-code", w("back") - 0.1, 0.25);
    // a third one hangs its lamp over it
    H.draw(".K-drop", w("back") + 0.1, 0.55, 0.2); H.draw(".K-drop2", w("back") + 0.3, 0.4, 0.3);
    H.lampOn("#s15-b2", w("knows") - 0.05);
    H.show("#s15-third", w("back") + 0.2, 0.3);
    // and follows the line
    H.draw(".K-follow", w("knows"), 0.95, 0.6);
    H.show("#s15-k0", w("knows") + 0.1, 0.3); H.rise("#s15-k1", w("blue") - 0.1, { y: 14, dur: 0.45 });
    H.show("#s15-n0", w("never") - 0.1, 0.3); H.rise("#s15-n1", w("map") - 0.1, { y: 14, dur: 0.45 });
    H.hide([".K-right", ".K-right2", "#s15-t1"], w("never"), 0.5, { to: 0.4 });
    H.show("#s15-runs", w("last") + 0.4, 0.4);
    // both are in the file
    H.show([".K-right", ".K-right2", "#s15-t1"], w("Both") - 0.05, 0.3, { from: 0.4, again: true });
    H.draw("#s15-o0", w("Both"), 0.45, 0); H.draw("#s15-o1", w("Both") + 0.2, 0.45, 0);
    // it follows only one
    H.hide([".K-right", ".K-right2", "#s15-t1", "#s15-o1"], w("follows"), 0.5, { to: 0.4 });
    tl.fromTo(H.all(".K-follow"), { strokeWidth: 6 }, { strokeWidth: 9, duration: 0.35, ease: "power1.inOut", yoyo: true, repeat: 1 }, w("follows"));
  }),
  sfx: (ctx) => [
    { name: "lock", at: ctx.seg.start + 0.1, vol: 0.3 }, { name: "lock", at: ctx.seg.start + 0.32, vol: 0.3 },
    { name: "tick", at: ctx.word("knows") - 0.05, vol: 0.26 },
    { name: "pencil", at: ctx.word("knows") + 0.05, vol: 0.22 },
  ],
};
