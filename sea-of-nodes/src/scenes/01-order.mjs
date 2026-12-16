// 01 · Who changed the order? On the left the function, as typed; on the right what V8 gave the
// chip for it, when it had seen decimals (lab/out.txt, step 2). Only two of V8's lines light up,
// the test and the multiply, and a ribbon ties each to its typed line: the two ribbons cross.
// When x is not above zero the list ends at "ret", before the multiply: a note says so, and the
// line itself stays pale. Then the question.

import { act, worldCss } from "./_world.mjs";
import { DECIMALS, bottom, card, codeBox, codeCss, listBox, ribbon, rowY } from "./_code.mjs";

const A = card({ x: 120, w: 660 }), B = card({ x: 1096, w: 714 });

export default {
  id: "01",
  css: `${worldCss("#s01")}${codeCss("#s01")}
#s01 .ask { position: absolute; left: 0; right: 0; top: 760px; text-align: center; font: var(--display-w) 108px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s01 .end { position: absolute; left: ${B.x + 132}px; top: ${rowY(B, 4) - 20}px; display: flex; align-items: center; gap: 14px; font: italic var(--serif-w) 32px/40px var(--serif); color: var(--ink); white-space: nowrap; }
#s01 .end u { display: block; width: 4px; height: 34px; background: var(--ink); }`,
  html(ctx) {
    return `${ctx.fig(1, "LOCAL RUN · V8 13.6 IN NODE 24 · f(3.5, 2.25) AND f(-1.5, 2.5)")}
${ribbon("s01-rm", "mul", [A.x + A.w, rowY(A, 1)], [B.x, rowY(B, 5)], A.lh - 10)}
${ribbon("s01-rt", "test", [A.x + A.w, rowY(A, 2)], [B.x, rowY(B, 0)], A.lh - 10)}
${codeBox("s01", A)}
${listBox("s01", B, "WHAT THE COMPUTER RUNS", DECIMALS)}
<div class="end" id="s01-end"><u></u><span>x not above zero: it stops here</span></div>
<div class="ask" id="s01-ask">Who changed the order?</div>`;
  },
  motion: act((tl, S, T, k, seg, el, h) => {
    const { $, w } = h;
    const grow = (id, at, d = 0.45) => tl.fromTo($(id), { scaleX: 0 }, { scaleX: 1, duration: d, ease: "power2.inOut" }, at);
    const run = (id, at, d = 0.6) => tl.fromTo($(id), { clipPath: "inset(-2% 100% -2% 0%)" }, { clipPath: "inset(-2% 0% -2% 0%)", duration: d, ease: "power2.inOut" }, at);
    k.counter(S + 0.02, "THE MULTIPLY IS STEP", 1, 0.4);
    k.rise($("#s01-code"), S + 0.05, { y: 18, dur: 0.5 });
    k.rise($("#s01-list"), S + 0.2, { y: 18, dur: 0.5 });
    // every line of V8's is pale at first
    const pale = 0.3;
    [1, 2, 3, 4, 5, 6, 7, 8].forEach((i) => tl.fromTo($(`#s01-v${i} > span`), { opacity: 0 }, { opacity: pale, duration: 0.3, ease: "none" }, S + 0.35 + i * 0.05));
    // the two typed lines
    grow("#s01-cs-mul", w("multiplies") - 0.1);
    grow("#s01-cs-test", w("tests") - 0.1);
    // the computer runs the test first ...
    const t = w("runs") - 0.1;
    run("#s01-rt", t, 0.65);
    grow("#s01-vs-test", t + 0.5);
    h.to([$("#s01-v1 > span")], t + 0.5, pale, 1, 0.3);
    k.rise($("#s01-tg-test"), t + 0.65, { y: 8, dur: 0.35 });
    // ... and the multiply only later
    const m = w("first") + 0.15;
    run("#s01-rm", m, 0.65);
    grow("#s01-vs-mul", m + 0.5);
    h.to([$("#s01-v6 > span")], m + 0.5, pale, 1, 0.3);
    k.rise($("#s01-tg-mul"), m + 0.65, { y: 8, dur: 0.35 });
    k.counter(w("first") + 0.65, "THE MULTIPLY IS STEP", 2, 0.4);
    // sometimes it never gets there
    k.rise($("#s01-end"), w("doesn't") - 0.2, { y: 8, dur: 0.35 });
    h.to([$("#s01-v6 > span"), $("#s01-vs-mul"), $("#s01-tg-mul"), $("#s01-rm")], w("multiply") - 0.1, 1, 0.22, 0.3);
    h.to([$("#s01-v6 > span"), $("#s01-vs-mul"), $("#s01-tg-mul"), $("#s01-rm")], w("who") - 0.15, 0.22, 1, 0.35);
    k.rise($("#s01-ask"), w("who") - 0.08, { y: 26, dur: 0.6 });
  }),
  sfx: (ctx) => [{ name: "keys", at: ctx.seg.start + 0.2, vol: 0.16 }, { name: "tick", at: ctx.word("first") + 0.7, vol: 0.24 }, { name: "seal", at: ctx.word("who"), vol: 0.24 }],
};
