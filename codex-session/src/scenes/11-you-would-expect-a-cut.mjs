// 11: taking back touches the thread and nothing else. The shears come up to it, open, and go away
// again without closing.
import { RUN } from "./_lab.mjs";
import { art, css, hours, knot1, lab, motion, only, peg, plate, second, trunk } from "./_world.mjs";

export default {
  id: "11",
  css: `${css("#s11")}
${hours("#s11", [1, 1, 1])}
#s11 .place { top: 748px; }`,
  html: (ctx) => `${ctx.fig(4, `YOU TAKE THE MESSAGE BACK · ${RUN}`)}
<div class="full sh">${only(ctx.plate("shears", "art"), ["back"])}</div>
${art([peg(), trunk(), second(), knot1(),
    `<g class="br"><path class="ac" d="M792,426H806V524"/><path class="ac" d="M792,622H806V524"/><path class="ac" d="M806,524H822"/></g>`])}
<div class="full sh">${only(ctx.plate("shears", "art"), ["front"])}</div>
${plate(ctx, "column")}
${lab("s11-last", 836, 511, "THE LAST TURN", "acc")}
<div class="place l" id="s11-only">only the thread</div>`,
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { w } = H;
    H.fig();
    [9, 11, 13].forEach((x, i) => H.set(i, x));
    H.engrave(".O-peg", S + 0.05, 0.5);
    H.engrave([".O-c0", ".O-c1"], S + 0.1, 0.6, { each: 0.12 });
    H.put([".n1", ".n2", ".n3", ".n4", ".n5", ".n6", ".n7"], S + 0.15, { each: 0.07 });
    H.engrave([".O-knot", ".O-fray"], S + 0.7, 0.4);
    H.engrave(H.all(".O-ledge"), S + 0.2, 0.5, { each: 0.08 });
    H.engrave([".O-clock0", ".O-clock1", ".O-clock2"], S + 0.25, 0.8, { each: 0.1 });
    H.engrave(".O-friends", S + 0.5, 0.7);
    H.show([".u0", ".u1", ".u2"], S + 0.7, 0.3);
    // it touches only the thread: the clocks have nothing to do with it
    H.sway(".loose", "740 400", w("touches"), 1.1, 5, 0.42);
    H.hide(".plate-column", w("only") - 0.1, 0.5, { to: 0.3 });
    H.rise("#s11-only", w("only") - 0.05, { y: 16, dur: 0.4 });
    // you would expect a cut
    H.show(".sh", w("would") - 0.3, 0.01);
    tl.fromTo(H.all(".sh"), { x: 880, y: 0 }, { x: 0, y: 0, duration: 0.75, ease: "power3.out" }, w("would") - 0.3);
    H.draw(".br", w("last") - 0.1, 0.45, 0.1);
    H.rise("#s11-last", w("last"), { y: 8, dur: 0.3 });
    // it cuts nothing
    tl.fromTo(H.all(".sh"), { x: 0, y: 0 }, { x: 900, y: 0, duration: 0.7, ease: "power2.in", immediateRender: false }, w("cuts", 1) + 0.02);
    H.hide(".sh", w("cuts", 1) + 0.72, 0.01);
    // and the badge in the corner says so from here on
    tl.fromTo("#hud-meter", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w("nothing"));
    k.pulseMeter(w("nothing"), 2.2);
  }),
  sfx: (ctx) => [{ name: "whoosh", at: ctx.word("would") - 0.25, vol: 0.12 }, { name: "whoosh", at: ctx.word("cuts", 1), vol: 0.12 }],
};
