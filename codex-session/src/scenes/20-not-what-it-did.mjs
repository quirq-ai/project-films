// 20: the first frame again, now with everything in it: the whole thread, its loose end, and the
// clocks without their cloths. The ring goes back up, and nothing else moves. Two places, two answers.
import { closeCss, closeHtml } from "./_close.mjs";
import { A, TH1, art, css, hours, knot1, motion, along, pathOf, peg, question, ring, second, trunk, without } from "./_world.mjs";

const x2 = TH1.x + 72, pts = [...A.curve([TH1.x + 12, TH1.knot - 2], [TH1.x + 40, TH1.knot - 4], [x2, TH1.knot + 2], [x2, TH1.knot + 34], 14), [x2, 730]];
const Y = { 8: 536, 9: 558, 10: 580, 11: 602, 12: 632, 13: 654, 14: 676, 15: 698 };
// eight notes of the same day, too small to read here
const small = (n) => A.slip({ hx: x2, y: Y[n], h: 18, w: 166, side: "R", seed: n, cls: `n${n} small`, cw: 7, inner: `<g class="L-det far" stroke="currentColor" stroke-width="1.3" stroke-linecap="round">${A.scrawl(x2 + 22, Y[n] + 12, 46 + ((n * 37) % 50), n, 6)}</g>` });
const R = ring(TH1);

export default {
  id: "20",
  css: `${css("#s20")}${closeCss("#s20")}
${hours("#s20", [1, 1, 1])}
#s20 .all { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 960px 140px; }
#s20 .place { top: 738px; }`,
  html: (ctx) => `<div class="all"><div class="full">${without(ctx.plate("trio", "art"), ["cloth0", "cloth1", "cloth2"])}</div>
${art([peg(TH1), R.far, trunk(TH1), along("s20-m", pathOf(pts), A.cord(pts, { name: "c2" })), second(TH1), knot1(TH1), A.knot(TH1.x + 17, TH1.knot - 2, 0.7, { name: "tie" }), Object.keys(Y).map((n) => small(+n)), R.near])}
<div class="place l" id="s20-a">What Codex knows.</div><div class="place r" id="s20-b">Not what it did.</div>
${question("s20")}</div>
${closeHtml("s20")}`,
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { w } = H, end = H.end();
    [9, 11, 13].forEach((x, i) => H.set(i, x));
    H.engrave(".O-peg", S + 0.05, 0.6);
    H.engrave([".O-c0", ".O-c1"], S + 0.1, 0.6, { each: 0.15 });
    H.put([".n1", ".n2", ".n3", ".n4", ".n5", ".n6", ".n7"], S + 0.15, { each: 0.06 });
    H.engrave([".O-knot", ".O-fray", ".O-tie"], S + 0.5, 0.4);
    H.grow("#s20-m .rv", S + 0.5, 0.6);
    H.put([".n8", ".n9", ".n10", ".n11", ".n12", ".n13", ".n14", ".n15"], S + 0.65, { each: 0.05, dir: 1 });
    H.engrave(".O-plank", S + 0.1, 0.8);
    H.engrave(".O-strip", S + 0.3, 0.6);
    H.engrave([".O-clock0", ".O-clock1", ".O-clock2"], S + 0.2, 1.0, { each: 0.1 });
    H.show([".u0", ".u1", ".u2"], S + 0.9, 0.3);
    H.show(".O-plan", S + 0.9, 0.01);
    // you take the message back: the ring goes up, the slips stay, the clocks stay
    H.show(".ringhalf", S + 0.7, 0.25);
    H.ring([0, 296], [0, 296], S + 0.01, 0.01, "none", true);
    H.run([[0, 296], [0, 114]], w("take"), w("back") + 0.2 - w("take"));
    H.hide([".n7", ".n6", ".n5", ".n4"], w("take") + 0.3, 0.3, { to: 0.45, each: 0.2 });
    ["#s20-q0", "#s20-q1", "#s20-q2"].forEach((q, i) => H.rise(q, [w("What"), w("goes"), w("back", 1)][i] - 0.04, { y: 26, dur: 0.4 }));
    // what Codex knows; not what it did
    H.rise("#s20-a", w("What", 1) - 0.05, { y: 20, dur: 0.45 });
    H.show([".n1 .mk", ".n2 .mk", ".n3 .mk"], w("knows") - 0.2, 0.12, { each: 0.1 });
    H.rise("#s20-b", w("Not") - 0.05, { y: 20, dur: 0.45 });
    H.draw(".O-plan .L-acc", w("did") - 0.1, 0.5, 0);
    H.show(".O-plan .L-lbl", w("did") + 0.1, 0.3);
    // where to read more
    tl.fromTo(H.all(".all"), { scale: 1 }, { scale: 0.74, duration: 0.8, ease: "power3.inOut" }, end - 0.15);
    k.rise("#s20-more", end + 0.35, { y: 16, dur: 0.7 });
    k.rise("#s20-url", end + 0.55, { y: 16, dur: 0.7 });
    k.rise("#s20-credit", end + 1.0, { y: 12, dur: 0.8 });
  }),
  sfx: (ctx) => [{ name: "tick", at: ctx.word("back") + 0.1, vol: 0.24 }, { name: "bell", at: ctx.word("did"), vol: 0.2 }],
};
