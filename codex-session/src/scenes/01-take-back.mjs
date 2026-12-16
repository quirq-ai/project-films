// 01: the question. A message comes onto the thread and something jolts under three cloths; then the
// message comes off again. What is under the cloths is not shown: that would be the answer.
import { TH1, art, css, knot1, motion, peg, question, second, trunk, without } from "./_world.mjs";

export default {
  id: "01",
  css: `${css("#s01")}
#s01 .n4 .L-main, #s01 .n4 .words { color: var(--link); }
#s01 .n4 .words .m { fill: var(--link); }
#s01 .place { font-size: 116px; line-height: 110px; top: 736px; }`,
  html: (ctx) => `<div class="full">${without(ctx.plate("trio", "art"), ["clock0", "clock1", "clock2", "under0", "under1", "under2", "plan"])}</div>
${art([peg(TH1), trunk(TH1, { far: true }), second(TH1, { far: (n) => n !== 4 }), knot1(TH1)])}
<div class="place l" id="s01-a">?</div><div class="place r" id="s01-b">?</div>
${question("s01")}`,
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { w } = H;
    // the counter starts with the example (02), and the badge would give the answer away: it comes
    // in frame 11, on "it cuts nothing"
    tl.fromTo("#hud-lab, #hud-val", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + T + 0.2);
    H.engrave(".O-peg", S + 0.05, 0.9);
    H.engrave(".O-c0", S + 0.15, 0.8);
    H.engrave(".O-plank", S + 0.1, 0.9);
    H.engrave(".O-strip", S + 0.35, 0.6);
    H.engrave([".O-cloth0", ".O-cloth1", ".O-cloth2"], S + 0.2, 1.1, { each: 0.12 });
    H.put([".n1", ".n2", ".n3"], S + 0.4, { each: 0.15 });
    H.engrave(".O-knot", S + 0.95, 0.5);
    H.engrave(".O-c1", S + 1.0, 0.6);
    H.engrave(".O-fray", S + 1.35, 0.4);
    H.put(".n4", w("one") - 0.05);
    H.put([".n5", ".n6", ".n7"], w("changes") - 0.05, { each: 0.2 });
    H.jolt([".O-cloth0", ".O-cloth1", ".O-cloth2"], w("too"), { each: 0.2 });
    H.off([".n7", ".n6", ".n5"], w("take") - 0.05, { each: 0.16 });
    H.off(".n4", w("message") + 0.12, { d: 0.62, x: -210, y: 34 });
    H.sway(".loose", "740 494", w("message") + 0.6, 1.5, 5, 0.6);
    ["#s01-q0", "#s01-q1", "#s01-q2"].forEach((q, i) => H.rise(q, [w("What"), w("goes"), w("back", 1)][i] - 0.04, { y: 26, dur: 0.4 }));
    H.rise(["#s01-a", "#s01-b"], w("back", 1) + 0.15, { y: 20, dur: 0.45, stagger: 0.14 });
  }),
  sfx: (ctx) => [
    { name: "page", at: ctx.word("one"), vol: 0.22 },
    { name: "page", at: ctx.word("changes"), vol: 0.16 },
    { name: "tick", at: ctx.word("too"), vol: 0.22 },
    { name: "page", at: ctx.word("message") + 0.1, vol: 0.2 },
  ],
};
