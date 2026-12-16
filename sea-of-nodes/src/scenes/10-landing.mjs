// 10 · The order is written last. A jetty that forks after the test rises out of the water, its
// places numbered and empty. What the thick lines hold comes ashore first: the test, and a
// return at the end of each arm. Then the rule, shown on the add: it may stand anywhere after
// what it needs; it passes the first free place and takes the last one, just before the return.

import { SHORE, act, cask, float, landCss, layer, signs, thread, ways, worldCss } from "./_world.mjs";

const X = [452, 352, 32], Y = [470, 452, 32], MUL = [664, 398, 58], ADD = [884, 392, 58];

export default {
  id: "10",
  css: `${worldCss("#s10")}${landCss("#s10")}
#s10 .sm { left: 1300px; top: 742px; }
#s10 .sm b { font-weight: 600; color: var(--ink); }
#s10 .sg-mul i { visibility: hidden; }`,
  html(ctx) {
    return `${ctx.fig(9, "EXAMPLE · THE ORDER, WRITTEN FROM THE GRAPH")}
<div class="hd" id="s10-hd">The last job: write the list</div>
<div class="stage">${ctx.plate("sea")}</div>
<div class="stage" id="s10-land">${ctx.plate("landing")}</div>
${ways("s10")}${signs("s10")}
${layer(thread("s10-t2", MUL, X, 0) + thread("s10-t3", MUL, Y, 0) + thread("s10-t1", ADD, MUL, 0) + thread("s10-t5", SHORE.ret, ADD, 26))}
${float("s10-x", "x", ...X)}${float("s10-y", "y", ...Y)}
${["test", "ret", "ret0"].map((id) => cask("s10-" + id, id, SHORE[id][0], SHORE[id][1], { chock: true })).join("")}
${cask("s10-mul", "mul", MUL[0], MUL[1], { water: true, side: "below" })}
${cask("s10-add", "add", ADD[0], ADD[1], { water: true, chock: true, side: "below" })}
<div class="nt" id="s10-fix" style="left:1206px;top:336px">the thick lines fix these three</div>
<div class="nt" id="s10-late" style="left:1206px;top:336px">just before the return that wants it</div>
<div class="sm" id="s10-loop">WANTED ONLY INSIDE A LOOP?<br>IT GOES JUST <b>BEFORE</b> THE LOOP</div>`;
  },
  motion: act((tl, S, T, k, seg, el, h) => {
    const { $, $$, w } = h;
    const P2 = [1000, 496], P3 = [1310, 496], RET = [1640, 496, 58], A = [884, 392], M = [664, 398, 58];
    k.drawPlate($(".plate-landing"), S - 0.35, T, { mainSpread: 0.045, detSpread: 0.055 });
    // a timber hides the water behind it once its edge is drawn, not before
    $$(".plate-landing .L-main path, .plate-landing .L-main rect").forEach((e, i, all) => {
      if (e.matches(".tim")) tl.fromTo(e, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.35, ease: "none" }, S + 0.2 + (i * T * 0.045) / all.length);
    });
    k.rise($("#s10-hd"), S + 0.02, { y: 14, dur: 0.45 });
    h.drift(".plate-sea .L-det path", 8);
    h.bob(["mul", "x", "y"].map((id) => "#s10-" + id), 4);
    k.fade($$(".sg b"), S + 0.75, 0.4);
    k.fade([$("#s10-wy"), $("#s10-wn")], S + 0.75, 0.4);
    // what the thick lines hold comes ashore first
    [["test", w("list") - 0.35], ["ret0", w("list") + 0.05], ["ret", w("list") + 0.4]].forEach(([id, at]) => {
      tl.fromTo($("#s10-" + id), { y: -80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.in", force3D: false }, at);
      k.fade($("#s10-s-" + id), at + 0.4, 0.25);
    });
    k.rise($("#s10-fix"), w("list") + 0.75, { y: 10, dur: 0.4 });
    h.thread("#s10-t5", w("list") + 0.85, 0.6);
    // the rule, on the add: after what it needs ...
    h.to([$("#s10-fix")], w("each") - 0.1, 1, 0, 0.3);
    h.nudge([$("#s10-mul")], w("needs", 1) - 0.1, 1.12, 0.8);
    const o = { p: 0, q: 0 }, add = $("#s10-add");
    const go = () => {
      const x = A[0] + (P2[0] - A[0]) * o.p + (P3[0] - P2[0]) * o.q, y = A[1] + (P2[1] - A[1]) * o.p - Math.sin(Math.PI * o.p) * 30;
      add.style.left = x.toFixed(1) + "px"; add.style.top = y.toFixed(1) + "px";
      h.retie("#s10-t1", [x, y, 58], M, -14 * o.q);
      h.retie("#s10-t5", RET, [x, y, 58], 26 * (1 - Math.max(o.p, o.q)));
    };
    tl.fromTo(o, { p: 0 }, { p: 1, duration: 1.0, ease: "power2.inOut", onUpdate: go }, w("goes") - 0.15);
    k.fade(add.querySelector(".lap"), w("goes"), 0.4, 1, 0);
    k.fade(add.querySelector(".chk"), w("goes") + 0.55, 0.3);
    k.fade(add.querySelector(".nm"), w("goes") - 0.1, 0.3, 1, 0);
    // ... but as late as it can
    tl.fromTo(o, { q: 0 }, { q: 1, duration: 0.85, ease: "power2.inOut", onUpdate: go, immediateRender: false }, w("late") - 0.1);
    k.fade($("#s10-s-add"), w("late") + 0.7, 0.25);
    k.counter(w("late") + 0.6, "STEPS WITH NO PLACE", 1, 0.5);
    k.rise($("#s10-late"), w("late") + 0.5, { y: 10, dur: 0.4 });
    k.rise($("#s10-loop"), w("late") + 0.35, { y: 10, dur: 0.4 });
    h.nudge([$("#s10-ret")], w("wanted") - 0.1, 1.1, 0.8);
  }),
  sfx: (ctx) => [-0.35, 0.05, 0.4].map((d) => ({ name: "tick", at: ctx.word("list") + d + 0.43, vol: 0.2 })).concat([{ name: "tick", at: ctx.word("late") + 0.72, vol: 0.24 }]),
};
