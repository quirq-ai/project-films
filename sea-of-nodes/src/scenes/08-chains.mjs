// 08 · Some steps must wait. The same water. No answer passes from the test to the two returns:
// a faint dotted way shows that nothing runs there. Then the second kind of line, a thick chain,
// runs out from the test to each of them, and gets its name: must wait. A step on a thick line
// has its place again, so the counter falls from 5 to 2 (the multiply and the add).

import { act, afloat, chains, layer, threads, worldCss, SEA, between } from "./_world.mjs";

const dots = (cv) => { const [a, b, c, d] = cv; return `<path class="dt" d="M${a}C${b} ${c} ${d}"/>`.replace(/(\d),(\d)/g, "$1 $2"); };
const K1 = between(SEA.test, SEA.ret, { c1: [600, 850], c2: [1180, 880], gap: 6 }), K2 = between(SEA.test, SEA.ret0, { gap: 5 });

export default {
  id: "08",
  css: `${worldCss("#s08")}
#s08 .dots path { stroke-dasharray: 1 13; stroke-width: 4.5; stroke: var(--ink2); }`,
  html(ctx) {
    return `${ctx.fig(6, "EXAMPLE · COMPILERS CALL THE THICK LINE CONTROL")}
<div class="hd" id="s08-hd">Some steps must wait</div>
<div class="stage">${ctx.plate("sea")}</div>
<svg class="ly dots" id="s08-dots" viewBox="0 0 1920 1080">${dots(K1)}${dots(K2)}</svg>
${layer(threads("s08") + chains("s08"))}
${afloat("s08")}
<div class="nt" id="s08-needs" style="left:1034px;top:528px;transform:translateX(-50%)">needs</div>
<div class="nt" id="s08-none" style="left:1000px;top:826px;transform:translateX(-50%)">no answer passes here</div>
<div class="nt" id="s08-wait" style="left:1000px;top:826px;transform:translateX(-50%)">must wait</div>
<div class="nt" id="s08-yes" style="left:566px;top:606px">if yes</div>
<div class="nt" id="s08-no" style="left:402px;top:628px;transform:translateX(-100%)">if no</div>`;
  },
  motion: act((tl, S, T, k, seg, el, h) => {
    const { $, w } = h;
    k.rise($("#s08-hd"), S + 0.02, { y: 14, dur: 0.45 });
    h.drift();
    h.bob(["mul", "test", "add", "ret", "ret0", "x", "y"].map((id) => "#s08-" + id), 4);
    // nothing passes between them
    k.fade($("#s08-dots"), w("must") - 0.1, 0.5);
    k.rise($("#s08-none"), w("no") - 0.1, { y: 10, dur: 0.4 });
    h.nudge([$("#s08-ret"), $("#s08-ret0")], w("return") - 0.1, 1.1, 0.9);
    h.nudge([$("#s08-test")], w("test") - 0.1, 1.1, 0.9);
    k.rise($("#s08-yes"), w("decided") - 0.2, { y: 8, dur: 0.35 });
    k.rise($("#s08-no"), w("decided") + 0.05, { y: 8, dur: 0.35 });
    // the second kind of line
    h.to([$("#s08-none")], w("so") - 0.15, 1, 0, 0.3);
    h.links("#s08-k2", w("second") - 0.1, 0.45);
    h.links("#s08-k1", w("second") + 0.1, 1.25);
    k.counter(w("second") + 0.3, "STEPS WITH NO PLACE", 3, 0.3);
    k.counter(w("second") + 1.2, "STEPS WITH NO PLACE", 2, 0.3);
    h.to([$("#s08-dots")], w("second") + 0.6, 1, 0, 0.5);
    k.rise($("#s08-wait"), w("line") - 0.1, { y: 10, dur: 0.45 });
  }),
  sfx: (ctx) => [0, 1, 2, 3, 4, 5].map((i) => ({ name: "tick", at: ctx.word("second") + i * 0.21, vol: 0.14 })).concat([{ name: "seal", at: ctx.word("thick"), vol: 0.2 }]),
};
