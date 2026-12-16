// 17: you want the old times back. The ring starts at the top, and the first times it meets are nine,
// eleven and one. Eight, ten and twelve are still there, on the end it does not reach.
import { RUN } from "./_lab.mjs";
import { nightCss, tally, thread, way } from "./_night.mjs";
import { hours, lab, motion, plate } from "./_world.mjs";

export default {
  id: "17",
  css: `${nightCss("#s17")}
${hours("#s17", [1, 1, 2], ["t2-2"])}
#s17 .rl { opacity: 0; }
#s17 .n1 .mk, #s17 .n2 .mk, #s17 .n3 .mk, #s17 .n8 .mk, #s17 .n9 .mk { opacity: 1; }
#s17 .n6 .w2 .bx, #s17 .n6 .a2 .bx, #s17 .n10 .w0 .bx, #s17 .n10 .a0 .bx { opacity: 1; }`,
  html: (ctx) => `${ctx.fig(9, `YOU ASK FOR THE OLD TIMES · ${RUN}`)}
${thread("s17", [8, 9, 10, 11, 12, 13, 14, 15])}
${plate(ctx, "column")}
${tally("s17")}
${lab("s17-d0", 134, 748, "STILL ON YOUR DISK.")}${lab("s17-d1", 134, 776, "NOT ON THE THREAD THAT CODEX READS.")}
<i id="s17-way" data-way="${way(9).flat().join(",")}" hidden></i>`,
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { w } = H, f = H.one("#s17-way").dataset.way.split(",").map(Number), P = [];
    for (let i = 0; i < f.length; i += 2) P.push([f[i], f[i + 1]]);
    const at = P[P.length - 1];
    [9, 11, 14].forEach((x, i) => H.set(i, x, S - 0.05));
    H.ring(at, at, S - 0.05, 0.01, "none", true);
    H.hide(["#s17-l0", "#s17-n0", "#s17-l1", "#s17-n1", "#s17-x0", "#s17-x1", ".n6 .w2 .bx", ".n6 .a2 .bx", ".n10 .w0 .bx", ".n10 .a0 .bx"], S + 0.05, 0.3);
    // the old times, please
    H.put(".n12", w("ask") - 0.25, { dir: 1 });
    H.write(".n12 .words", w("ask"), w("back") + 0.2 - w("ask"));
    k.counter(w("ask"), "NOTES KEPT", 12, 0.4);
    H.put(".n13", w("back") + 0.15, { dir: 1 });
    k.counter(w("back") + 0.3, "NOTES KEPT", 13, 0.3);
    // the ring starts again at the top: which times does it meet first?
    H.hide(".ringhalf", S + 0.3, 0.2);
    H.hide([".n1 .mk", ".n2 .mk", ".n3 .mk", ".n8 .mk", ".n9 .mk"], S + 0.3, 0.2);
    H.ring([0, 0], [0, 0], S + 0.8, 0.01, "none");
    H.show(".ringhalf", S + 1.0, 0.25, { again: true });
    H.show(".rl", S + 1.0, 0.25);
    H.run(P, w("oldest") - 0.25, w("nine") - w("oldest"));
    H.hide(".rl", w("thread") - 0.25, 0.2);
    H.show([".n1 .mk", ".n2 .mk", ".n3 .mk"], w("oldest") + 0.05, 0.1, { each: 0.14, again: true });
    H.show([".n8 .mk", ".n9 .mk"], w("nine") - 0.45, 0.1, { each: 0.15, again: true });
    ["nine", "eleven", "one"].forEach((x, i) => H.show(`.n9 .g${i} .bx`, w(x) - 0.04, 0.15));
    // so lunch goes back to one, and that is as far as it goes
    H.put(".n14", w("one") - 0.25, { dir: 1 });
    H.turn(2, 14, 13, w("one") - 0.1, 0.8); H.hour(2, 2, 1, w("one") + 0.35);
    H.put(".n15", w("one") + 0.25, { dir: 1 });
    k.counter(w("one"), "NOTES KEPT", 15, 0.5);
    // in the dark
    H.hide(".loose", w("Eight") - 0.1, 0.4, { from: 0.42, to: 0.68 });
    ["Eight", "ten", "twelve"].forEach((x, i) => H.show(`.n5 .g${i} .bx`, w(x) - 0.04, 0.15));
    H.sway(".loose", "740 400", w("hang"), 1.7, 5, 0.5);
    H.rise(["#s17-d0", "#s17-d1"], w("twelve") - 0.1, { y: 8, dur: 0.35, stagger: 0.08 });
  }),
  sfx: (ctx) => [{ name: "tick", at: ctx.word("nine") - 0.3, vol: 0.24 }, { name: "tick", at: ctx.word("one"), vol: 0.22 }],
};
