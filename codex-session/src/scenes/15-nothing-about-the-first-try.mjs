// 15: you ask again. The ring runs down the thread, over to the new one, and past the loose end. What
// it meets is ticked off: the packing list is there, and nothing else.
import { RUN } from "./_lab.mjs";
import { nightCss, rows, thread, way } from "./_night.mjs";
import { hours, motion, plate } from "./_world.mjs";

export default {
  id: "15",
  css: `${nightCss("#s15")}
${hours("#s15", [1, 1, 1])}`,
  html: (ctx) => `${ctx.fig(7, `WHAT IS READ WHEN YOU ASK AGAIN · ${RUN}`)}
${thread("s15", [8])}
${plate(ctx, "column")}
${rows("s15")}
<i id="s15-way" data-way="${way(8).flat().join(",")}" hidden></i>`,
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { w } = H, f = H.one("#s15-way").dataset.way.split(",").map(Number), P = [];
    for (let i = 0; i < f.length; i += 2) P.push([f[i], f[i + 1]]);
    H.fig();
    [9, 11, 13].forEach((x, i) => H.set(i, x));
    H.engrave(".O-peg", S + 0.05, 0.5);
    H.engrave([".O-c0", ".O-c1"], S + 0.1, 0.6, { each: 0.12 });
    H.put([".n1", ".n2", ".n3", ".n4", ".n5", ".n6", ".n7"], S + 0.15, { each: 0.06 });
    H.engrave([".O-knot", ".O-fray"], S + 0.6, 0.4);
    H.engrave(".O-tie", S + 0.7, 0.3);
    H.grow("#s15-m .rv", S + 0.7, 0.8);
    H.engrave(H.all(".O-ledge"), S + 0.2, 0.5, { each: 0.08 });
    H.engrave([".O-clock0", ".O-clock1", ".O-clock2"], S + 0.25, 0.8, { each: 0.1 });
    H.engrave(".O-friends", S + 0.5, 0.7);
    H.show([".u0", ".u1", ".u2"], S + 0.7, 0.3);
    // a new slip, and better words on it
    H.put(".n8", w("again") - 0.1, { dir: 1 });
    H.write(".n8 .words", w("move") - 0.05, w("later") + 0.35 - w("move"));
    k.counter(w("again") + 0.1, "NOTES KEPT", 8, 0.5);
    // the ring reads what it meets on its way, and the loose end is not on its way
    H.rise("#s15-rh", w("better") - 0.4, { y: 8, dur: 0.35 });
    H.rise(["#s15-r0", "#s15-r1", "#s15-r2", "#s15-r3"], w("better") - 0.25, { y: 10, dur: 0.35, stagger: 0.09 });
    H.show(".ringhalf", w("better"), 0.25);
    H.run(P, w("Nothing") - 0.1, w("tells") + 0.15 - w("Nothing"));
    H.hide(".rl", w("reads") - 0.25, 0.2);
    H.show([".n1 .mk", ".n2 .mk", ".n3 .mk"], w("Nothing") + 0.2, 0.1, { each: 0.16 });
    H.show(".n8 .mk", w("tells") + 0.05, 0.1);
    H.draw("#s15-ok", w("Codex") + 0.1, 0.3, 0); H.rise("#s15-an0", w("Codex") + 0.1, { y: 8, dur: 0.25 });
    ["it", "first", "try"].forEach((x, i) => H.rise(`#s15-an${i + 1}`, w(x, x === "it" ? 1 : 0) - 0.04, { y: 8, dur: 0.25 }));
  }),
  sfx: (ctx) => [{ name: "keys", at: ctx.word("move"), vol: 0.16 }],
};
