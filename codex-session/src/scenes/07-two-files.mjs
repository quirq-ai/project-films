// 07: your disk is one cupboard with two places in it. On the right stands the plan, your file. On the
// left hangs the conversation, a file too: one of Codex's own, 39 lines long by now.
import { OLD, RUN } from "./_lab.mjs";
import { TH7 as L, art, css, hours, knot1, lab, motion, peg, plate, second, trunk } from "./_world.mjs";

export default {
  id: "07",
  css: `${css("#s07")}
${hours("#s07", [1, 1, 1])}
#s07 .place { top: 738px; font-size: 76px; }
#s07 .place.l { left: 158px; width: 793px; } #s07 .place.r { left: 969px; width: 793px; }
#s07 .scan text { fill: var(--link); }
#s07 #s07-disk { letter-spacing: 4px; font-weight: 600; color: var(--ink); }`,
  html: (ctx) => `${ctx.fig(1, `TWO FILES · ${RUN}`)}
${plate(ctx, "cupboard")}
${art([peg(L), trunk(L), second(L), knot1(L),
    `<g class="bay0"><rect class="ac" x="158" y="270" width="793" height="570"/></g><g class="bay1"><rect class="ac" x="969" y="270" width="793" height="570"/></g>`,
    `<g class="scan"><path class="ac" d="M236,-8L249,0L236,8"/><text class="mono" id="s07-no" x="228" y="10" text-anchor="end" font-size="30" font-weight="600">${OLD.lines}</text><text class="mono" x="228" y="32" text-anchor="end" font-size="15" letter-spacing="1.5">LINE</text></g>`])}
${lab("s07-disk", 962, 217, "YOUR DISK", "c", true)}
${lab("s07-talk", 182, 290, "THE CONVERSATION")}
<div class="place l" id="s07-a">Codex's own file</div><div class="place r" id="s07-b">your file</div>`,
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { w } = H;
    H.fig();
    [9, 11, 13].forEach((h, i) => H.set(i, h));
    H.engrave(".O-cupboard", S + 0.05, 1.0);
    H.engrave(".O-plaque", S + 0.4, 0.5);
    H.engrave(".O-plank", S + 0.35, 0.7);
    H.engrave(".O-strip", S + 0.5, 0.5);
    H.engrave([".O-clock0", ".O-clock1", ".O-clock2"], S + 0.35, 0.9, { each: 0.1 });
    H.engrave(".O-friends", S + 0.6, 0.8);
    H.show([".u0", ".u1", ".u2"], S + 0.9, 0.3);
    H.engrave(".O-peg", S + 0.25, 0.6);
    H.engrave([".O-c0", ".O-c1"], S + 0.35, 0.7, { each: 0.15 });
    H.put([".n1", ".n2", ".n3", ".n4", ".n5", ".n6", ".n7"], S + 0.5, { each: 0.09 });
    H.engrave(".O-knot", S + 1.0, 0.4);
    H.engrave(".O-fray", S + 1.1, 0.3);
    // two places
    H.draw(".bay0", w("different") - 0.1, 0.6, 0); H.draw(".bay1", w("different") + 0.15, 0.6, 0);
    H.hide([".bay0", ".bay1"], w("plan") - 0.1, 0.4);
    // the plan is your file; the conversation is a file too, one of Codex's own
    H.draw(".O-plan .L-acc", w("plan"), 0.6, 0);
    H.show(".O-plan .L-lbl", w("plan") + 0.2, 0.3);
    H.rise("#s07-b", w("your") - 0.05, { y: 18, dur: 0.45 });
    H.rise("#s07-talk", w("conversation") - 0.05, { y: 8, dur: 0.35 });
    H.rise("#s07-a", w("Codex's") - 0.05, { y: 18, dur: 0.45 });
    H.rise("#s07-disk", w("your", 1) - 0.05, { y: 6, dur: 0.35 });
    // line by line: from the first line to the last
    const no = H.one("#s07-no"), o = { v: 1 }, t0 = w("grows") - 0.05, d = 1.9, y0 = 336, yk = 470, y1 = 668;
    H.show(".scan", t0 - 0.1, 0.12);
    const go = (a, b, n0, n1, t, dd, first) => {
      tl.fromTo(H.all(".scan"), { y: a }, { y: b, duration: dd, ease: "none", immediateRender: first }, t);
      tl.fromTo(o, { v: n0 }, { v: n1, duration: dd, ease: "none", immediateRender: first, onUpdate: () => (no.textContent = Math.round(o.v)) }, t);
    };
    [1, 2, 3, 4, 5, 6, 7].forEach((n) => { const y = [353, 393, 433, 506, 552, 598, 644][n - 1]; H.show(`.n${n} .mk`, t0 + (d * (y - y0)) / (y1 - y0), 0.1); });
    go(y0, yk, 1, 20, t0, (d * (yk - y0)) / (y1 - y0), true);
    go(yk, y1, 20, 39, t0 + (d * (yk - y0)) / (y1 - y0), (d * (y1 - yk)) / (y1 - y0), false);
  }),
  sfx: (ctx) => [{ name: "keys", at: ctx.word("grows"), vol: 0.16 }],
};
