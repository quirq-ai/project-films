// 18: morning, and the same day again from the first mistake. The message stays where it is, so the
// ring goes on down the same thread and meets the old times. Codex can put two clocks back.
import { RUN } from "./_lab.mjs";
import { A, TH, art, css, hours, knot1, motion, note, peg, ring, second, trunk, ttl, without } from "./_world.mjs";

const R = ring(TH, "CODEX READS");
const frame = (cls, i) => `<g class="${cls}"><rect class="ac" x="${TH.x + 30 - TH.w - 2}" y="${TH.t2[i] - 2}" width="${TH.w + 4}" height="${TH.h + 4}" rx="3"/></g>`;

export default {
  id: "18",
  css: `${css("#s18")}
${hours("#s18", [1, 1, 1], ["t0-0", "t1-0"])}
#s18 .rl text { fill: var(--link); }
#s18 .place { top: 744px; }`,
  html: (ctx) => `${ctx.fig(10, `LEAVE IT, AND SAY WHAT YOU MEANT · ${RUN}`)}
${art([peg(), R.far, trunk(), second(TH, { cls: "kept", tail: TH.kb, end: false }), knot1(),
    A.cord([[TH.x, TH.kb], [TH.x, 866]], { name: "c3" }), A.knot(TH.x, TH.kb, 0.8, { name: "knot2" }),
    [8, 9, 10, 11].map((n, i) => note(n, { y: TH.tb[i], again: true })), R.near, frame("wrong", 2), frame("leave", 0)])}
<div class="full">${without(ctx.plate("shelf", "art"), ["cloth0", "cloth1", "cloth2"])}</div>
${ttl("s18-same", 984, 212, "The same day, run again", "acc")}
<div class="place r" id="s18-say">Say what you meant.</div>`,
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { w } = H;
    H.fig();
    [9, 11, 13].forEach((x, i) => H.set(i, x));
    k.counter(S, "SAME DAY, RUN AGAIN", 7, 0.01);
    H.engrave(".O-peg", S + 0.05, 0.5);
    H.engrave([".O-c0", ".O-c1", ".O-c3"], S + 0.1, 0.6, { each: 0.12 });
    H.put([".n1", ".n2", ".n3", ".n4", ".n5", ".n6", ".n7"], S + 0.15, { each: 0.07 });
    H.engrave([".O-knot", ".O-knot2"], S + 0.7, 0.4);
    H.engrave(".O-plank", S + 0.1, 0.7);
    H.engrave(".O-strip", S + 0.25, 0.5);
    H.engrave([".O-clock0", ".O-clock1", ".O-clock2"], S + 0.2, 0.9, { each: 0.1 });
    H.engrave(".O-friends", S + 0.4, 0.8);
    H.show([".u0", ".u1", ".u2"], S + 0.8, 0.3);
    H.draw(".O-plan .L-acc", S + 0.9, 0.5, 0);
    H.show(".O-plan .L-lbl", S + 1.1, 0.3);
    // back to the first mistake
    H.rise("#s18-same", w("back") - 0.1, { y: 18, dur: 0.45 });
    H.draw(".wrong", w("mistake") - 0.15, 0.5, 0);
    H.hide(".wrong", w("leave") - 0.2, 0.3);
    // the message stays where it is
    H.draw(".leave", w("message") - 0.1, 0.5, 0);
    H.hide(".leave", w("say") + 0.3, 0.3);
    // and you say what you meant
    H.rise("#s18-say", w("say") - 0.05, { y: 18, dur: 0.45 });
    H.put(".n8", w("meant") - 0.1);
    H.write(".n8 .words", w("only") - 0.2, w("back", 1) + 0.3 - w("only"));
    k.counter(w("meant") + 0.1, "SAME DAY, RUN AGAIN", 8, 0.4);
    // the same thread still holds the old times
    H.show(".ringhalf", w("thread") - 0.5, 0.2);
    H.run([[0, 0], [0, 230]], w("thread") - 0.25, w("old") + 0.1 - w("thread"));
    H.show([".n1 .mk", ".n2 .mk", ".n3 .mk", ".n4 .mk", ".n5 .mk"], w("thread"), 0.1, { each: 0.22 });
    H.show([".n5 .g0 .bx", ".n5 .g1 .bx", ".n5 .g2 .bx"], w("old") - 0.04, 0.15, { each: 0.12 });
    // so Codex can: two clocks go back, and lunch stays at one
    H.put(".n9", w("so", 1) - 0.1); H.put(".n10", w("Codex") - 0.05); H.put(".n11", w("Codex") + 0.35);
    k.counter(w("so", 1), "SAME DAY, RUN AGAIN", 11, 0.7);
    [[9, 8], [11, 10]].forEach(([a, b], i) => { H.turn(i, a, b, w("Codex") + 0.05 + i * 0.1, 0.9); H.hour(i, 1, 0, w("Codex") + 0.5 + i * 0.1); });
  }),
  sfx: (ctx) => [{ name: "keys", at: ctx.word("only"), vol: 0.16 }, { name: "tick", at: ctx.word("Codex") + 0.2, vol: 0.28 }],
};
