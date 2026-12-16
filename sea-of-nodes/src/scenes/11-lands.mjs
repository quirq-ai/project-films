// 11 · The multiply lands beside the add. The same landing, all ashore but the multiply. Only
// the add wants it, and the add stands after the test, so that is where it comes ashore. V8's
// real lines from FIG. 1 show the same order. Before the test stays an empty ring: the multiply
// never stood there.

import { LAND, SHORE, act, cask, float, landCss, layer, pl, place, signs, standing, thread, ways, worldCss } from "./_world.mjs";
import { codeCss } from "./_code.mjs";

const X = [452, 352, 32], Y = [470, 452, 32], MUL = [664, 398, 58];

export default {
  id: "11",
  css: `${worldCss("#s11")}${landCss("#s11")}${codeCss("#s11")}
#s11 .lst { left: 1296px; top: 706px; width: 514px; padding-bottom: 8px; }
#s11 .lst .cbar { height: 38px; margin-bottom: 7px; padding: 0 18px; font-size: 15px; letter-spacing: 2.4px; }
#s11 .row { position: relative; height: 34px; padding-left: 18px; font-size: 22px; line-height: 34px; }
#s11 .row i { position: absolute; right: 18px; top: 0; font: italic var(--serif-w) 27px/32px var(--serif); }
#s11 .row.mul, #s11 .row.mul i { color: var(--link); }`,
  html(ctx) {
    const rows = [["fcmp d2, #0.0", "the test", ""], ["fmul d0, d0, d1", "the multiply", " mul"], ["fadd d0, d0, d1", "the add", ""]];
    return `${ctx.fig(10, "EXAMPLE · AND BESIDE IT, WHAT V8 13.6 WROTE ON THIS MAC")}
<div class="hd" id="s11-hd">The multiply lands beside the add</div>
<div class="hd" id="s11-hd2">It never had a place to move from</div>
<div class="stage">${ctx.plate("sea")}</div>
<div class="stage">${ctx.plate("landing")}</div>
${ways("s11")}${signs("s11")}
<div class="b" id="s11-early" style="left:${LAND.stem.early}px;top:${standing(LAND.stem.top)}px"><svg>${pl(place(58))}</svg></div>
${layer(thread("s11-t2", MUL, X, 0) + thread("s11-t3", MUL, Y, 0) + thread("s11-t1", SHORE.add, MUL, -14) + thread("s11-t5", SHORE.ret, SHORE.add, 0))}
${float("s11-x", "x", ...X)}${float("s11-y", "y", ...Y)}
${["test", "ret", "ret0", "add"].map((id) => cask("s11-" + id, id, SHORE[id][0], SHORE[id][1], { chock: true })).join("")}
${cask("s11-mul", "mul", MUL[0], MUL[1], { water: true, chock: true, side: "below" })}
<div class="lst" id="s11-lst"><div class="cbar"><span>V8'S REAL ORDER, AS IN FIG. 1</span></div>${rows.map(([a, b, c], i) => `<div class="cln row${c}" id="s11-r${i + 1}">${a}<i>${b}</i></div>`).join("")}</div>
<div class="nt" id="s11-never" style="left:${LAND.stem.early}px;top:466px;transform:translateX(-50%)">it never<br>stood here</div>`;
  },
  motion: act((tl, S, T, k, seg, el, h) => {
    const { $, w } = h;
    const A = [1310, 496, 58], M = [664, 398], P = [1000, 496], X = [452, 352, 32], Y = [470, 452, 32];
    k.rise($("#s11-hd"), S + 0.02, { y: 14, dur: 0.45 });
    h.drift(".plate-sea .L-det path", 8);
    h.bob(["mul", "x", "y"].map((id) => "#s11-" + id), 4);
    k.fade($("#s11-s-mul"), w("there") + 0.1, 0.25);
    // who wants it, and where that one stands
    h.nudge([$("#s11-add")], w("add") - 0.1, 1.12, 0.9);
    h.nudge([$("#s11-mul")], w("multiply") - 0.1, 1.12, 0.9);
    h.nudge([$("#s11-g-add")], w("add", 1) - 0.1, 1.35, 0.8);
    h.nudge([$("#s11-g-test")], w("test") - 0.1, 1.35, 0.8);
    // it comes ashore beside the add
    const o = { p: 0 }, mul = $("#s11-mul"), go = w("multiply", 1) - 0.05;
    tl.fromTo(o, { p: 0 }, { p: 1, duration: w("there") + 0.2 - go, ease: "power2.inOut", onUpdate: () => {
      const x = M[0] + (P[0] - M[0]) * o.p, y = M[1] + (P[1] - M[1]) * o.p - Math.sin(Math.PI * o.p) * 46;
      mul.style.left = x.toFixed(1) + "px"; mul.style.top = y.toFixed(1) + "px";
      h.retie("#s11-t1", A, [x, y, 58], -14 * (1 - o.p));
      h.retie("#s11-t2", [x, y, 58], X, 10 * o.p);
      h.retie("#s11-t3", [x, y, 58], Y, -6 * o.p);
    } }, go);
    k.fade(mul.querySelector(".lap"), go + 0.15, 0.4, 1, 0);
    k.fade(mul.querySelector(".chk"), w("there") - 0.1, 0.3);
    k.fade(mul.querySelector(".nm"), go, 0.3, 1, 0);
    k.counter(w("lands") + 0.3, "THE MULTIPLY IS STEP", 2, 0.4);
    // V8's own order says the same
    k.rise($("#s11-lst"), S + 0.5, { y: 14, dur: 0.5 });
    [["r3", w("add", 1)], ["r1", w("test")], ["r2", w("there") + 0.1]].forEach(([id, at]) => tl.fromTo($("#s11-" + id), { opacity: 0.26 }, { opacity: 1, duration: 0.3, ease: "none" }, at - 0.05));
    // and nothing was moved: there is no place it left
    k.fade($("#s11-early"), w("nobody") - 0.1, 0.5);
    k.rise($("#s11-never"), w("nobody") + 0.25, { y: 10, dur: 0.4 });
    h.to([$("#s11-hd")], w("it", 1) - 0.3, 1, 0, 0.25);
    k.rise($("#s11-hd2"), w("it", 1) - 0.05, { y: 14, dur: 0.45 });
  }),
  sfx: (ctx) => [{ name: "seal", at: ctx.word("there") + 0.15, vol: 0.26 }],
};
