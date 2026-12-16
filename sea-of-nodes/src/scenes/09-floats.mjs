// 09 · Nothing holds the multiply. Everything else goes pale. Its thin lines light on their
// words; it has no thick one. "Floats": it drifts, its lines following. The counter stays at 2
// (the add has no chain either). Then the water widens to a real sea: skipSpace, one function of
// Prettier, all 142 steps, as V8 kept it on this Mac.

import { act, afloat, chains, layer, threads, worldCss } from "./_world.mjs";

export default {
  id: "09",
  css: `${worldCss("#s09")}
#s09 .small { position: absolute; inset: 0; }
#s09 .wide { position: absolute; left: 110px; top: 10px; width: 1700px; height: 1062.5px; }
#s09 .big { position: absolute; left: 120px; top: 188px; font: var(--display-w) 112px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s09 .src { position: absolute; right: 110px; top: 226px; font: italic var(--serif-w) 38px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s09 .figs { position: absolute; inset: 0; }`,
  html(ctx) {
    return `<div id="s09-f1" class="figs">${ctx.fig(7, "EXAMPLE · WHAT HOLDS THE MULTIPLY")}</div>
<div class="stage" id="s09-sea">${ctx.plate("sea")}</div>
<div class="small" id="s09-small">
${layer(threads("s09") + chains("s09"))}
${afloat("s09")}
</div>
<div class="hd" id="s09-hd">Nothing holds the multiply</div>
<div class="nt" id="s09-n1" style="left:850px;top:700px;transform:translateX(-50%)">no thick line</div>
<div class="nt" id="s09-n2" style="left:850px;top:700px;transform:translateX(-50%)">nothing says when</div>
<div class="wide" id="s09-wide">${ctx.plate("wide")}</div>
<div class="big" id="s09-big" data-layout-allow-overlap>a sea of nodes</div>
<div class="src" id="s09-src">142 steps, 50 of them afloat</div>
<div id="s09-f2" class="figs">${ctx.fig(8, "LOCAL RUN · A REAL ONE IN V8: skipSpace, FROM PRETTIER")}</div>`;
  },
  motion: act((tl, S, T, k, seg, el, h) => {
    const { $, $$, w } = h;
    const A = [1216, 588, 58], M = [850, 574, 58], X = [640, 390, 34], Y = [1060, 390, 34];
    k.rise($("#s09-hd"), S + 0.02, { y: 14, dur: 0.45 });
    h.drift();
    h.bob(["test", "add", "ret", "ret0", "x", "y", "mul"].map((id) => "#s09-" + id), 4);
    // only the multiply, and what its lines touch
    h.to(["test", "ret", "ret0", "k1", "k2", "t4", "t5"].map((id) => $("#s09-" + id)), S + 0.15, 1, 0.2, 0.5);
    h.to(["test", "ret", "ret0"].map((id) => $(`#s09-${id}-n`)), S + 0.1, 1, 0, 0.3); // their names would be crossed by the waves
    h.nudge([$("#s09-mul")], w("multiply") - 0.1, 1.12, 0.9);
    k.rise($("#s09-n1"), w("no") - 0.1, { y: 10, dur: 0.4 });
    h.nudge([$("#s09-x")], w("x") - 0.1, 1.35, 0.7);
    h.nudge([$("#s09-y")], w("y") - 0.1, 1.35, 0.7);
    h.nudge([$("#s09-add")], w("add") - 0.1, 1.14, 0.8);
    const out = w("nothing") - 0.2;
    h.to([$("#s09-n1")], out, 1, 0, 0.2);
    k.rise($("#s09-n2"), out + 0.15, { y: 10, dur: 0.4 });
    // it floats, and its lines go with it
    const o = { p: 0 }, go = w("floats") - 0.2, len = S + T - go;
    h.to([$("#s09-n2")], go, 1, 0, 0.25);
    const mul = $("#s09-mul");
    tl.fromTo(o, { p: 0 }, { p: 1, duration: len, ease: "none", onUpdate: () => {
      const a = o.p * len * 2.5, g = Math.min(1, o.p * len * 1.2), dx = Math.sin(a) * 78 * g, dy = (Math.sin(a * 2) * 17 + Math.sin(a) * 20) * g, at = [M[0] + dx, M[1] + dy, M[2]];
      mul.style.left = at[0].toFixed(1) + "px";
      mul.style.top = at[1].toFixed(1) + "px";
      h.retie("#s09-t1", A, at, -9);
      h.retie("#s09-t2", at, X, 0);
      h.retie("#s09-t3", at, Y, 0);
    } }, go);
    // the whole water: one real function
    const wide = w("picture") - 0.2;
    h.to([$("#s09-small"), $("#s09-hd")], wide, 1, 0, 0.45);
    h.to([$("#s09-f1")], wide, 1, 0, 0.18);
    tl.fromTo($("#s09-small"), { scale: 1, transformOrigin: "50% 46%" }, { scale: 0.6, duration: 0.7, ease: "power2.in", immediateRender: false, force3D: false }, wide);
    tl.fromTo($("#s09-wide"), { scale: 1.14, transformOrigin: "50% 58%" }, { scale: 1, duration: S + T - wide - 0.2, ease: "power2.out", force3D: false }, wide + 0.15);
    const heads = $$("#s09-wide .nb").sort((a, b) => +b.querySelector("circle").getAttribute("r") - +a.querySelector("circle").getAttribute("r"));
    tl.fromTo(heads, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.75 / heads.length }, wide + 0.2);
    tl.fromTo($$("#s09-wide .K-thin, #s09-wide .K-thick"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" }, wide + 0.55);
    k.rise($("#s09-big"), w("called") - 0.25, { y: 18, dur: 0.5 });
    k.fade($("#s09-f2"), wide + 0.18, 0.25);
    k.rise($("#s09-src"), w("called") + 0.1, { y: 10, dur: 0.4 });
  }),
  sfx: (ctx) => [{ name: "page", at: ctx.word("floats") - 0.1, vol: 0.2 }, { name: "seal", at: ctx.word("sea"), vol: 0.2 }],
};
