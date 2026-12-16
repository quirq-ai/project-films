// 03: one small change, and too much of it. The words go into the box and up into the talk; then all
// three clocks move, and not the one that was meant.
import { RUN } from "./_lab.mjs";
import { bag } from "./_bag.mjs";
import { SHELF, around, art, css, hours, lab, motion, plate, tag, ttl, win, without } from "./_world.mjs";

export default {
  id: "03",
  css: `${css("#s03")}
#s03 .cur { opacity: .45; }
${hours("#s03", [0, 0, 0], ["t0-1", "t1-1", "t2-1"])}`,
  html: (ctx) => `${tag(RUN, "THE PLAN IS MADE UP")}
${win("s03")}
<div class="full">${without(ctx.plate("shelf", "art"), ["cloth0", "cloth1", "cloth2"])}</div>
${art([bag(), around("meant")])}

${lab("s03-this", SHELF.cx[2], 306, "YOU MEAN THIS ONE", "c acc")}
${ttl("s03-name", 122, 722, "Codex")}
${lab("s03-who0", 340, 733, "OPENAI'S CODING AGENT,")}${lab("s03-who1", 340, 763, "IN A TERMINAL, ON YOUR OWN COMPUTER")}`,
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { w } = H, d3 = w("later") + 0.45;
    [8, 10, 12].forEach((h, i) => H.set(i, h, S - 0.05));
    H.hide(["#s03-name", "#s03-who0", "#s03-who1"], S + 0.05, 0.3);
    // first a packing list
    H.hide("#s03-cur", S + 0.3, 0.05, { from: 0.45 });
    H.rise("#s03-ask1", S + 0.3, { y: 14, dur: 0.35 });
    H.show("#s03-d1", S + 0.8, 0.2);
    H.rise("#s03-say1", w("writes") - 0.02, { y: 10, dur: 0.35 });
    H.engrave(".O-bag", w("packing") - 0.1, 0.8);
    H.draw(".O-bag .L-acc", w("fine"), 0.4, 0);
    k.counter(w("fine"), "NOTES KEPT", 3, 0.6);
    // then the message: typed in the box, sent up into the talk
    H.show("#s03-ask2", w("type") - 0.02, 0.02);
    H.show("#s03-ask2 b", d3 + 0.1, 0.2);
    H.hide("#s03-empty", w("move") - 0.1, 0.08);
    H.type("#s03-t2", w("move") - 0.05, w("later") + 0.3 - w("move"));
    tl.fromTo("#s03-ask2", { y: 123 }, { y: 0, duration: 0.4, ease: "power3.inOut" }, d3);
    H.show("#s03-empty", d3 + 0.3, 0.2, { again: true });
    H.show("#s03-cur", d3 + 0.3, 0.2, { again: true, to: 0.45 });
    // lunch was meant
    H.draw(".meant", w("mean") - 0.05, 0.6, 0);
    H.rise("#s03-this", w("mean") + 0.1, { y: 8, dur: 0.3 });
    // and the whole day moves
    H.show("#s03-d2", w("It", 1) - 0.1, 0.2);
    [[8, 9], [10, 11], [12, 13]].forEach(([a, b], i) => { H.turn(i, a, b, w("moves") + i * 0.08, 1.0); H.hour(i, 0, 1, w("moves") + 0.55 + i * 0.08); });
    H.rise("#s03-say2", w("day") + 0.1, { y: 10, dur: 0.35 });
    k.counter(w("moves"), "NOTES KEPT", 7, 0.9);
  }),
  sfx: (ctx) => [
    { name: "keys", at: ctx.word("move"), vol: 0.2 },
    { name: "tick", at: ctx.word("moves"), vol: 0.3 },
  ],
};
