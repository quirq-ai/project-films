// 18 · Java keeps the sea. Its whole numbers are a dial: an answer that is too big takes the
// hand past the seam and it wraps around, so a multiply cannot fail, and Java's own source gives
// it no thick line (the first slot is nullptr). So it floats, as in FIG. 7.

import fs from "node:fs";
import { DIAL, act, cask, float, layer, pl, thread, worldCss } from "./_world.mjs";
import { codeCss } from "./_code.mjs";

const X = [1006, 388, 32], Y = [1374, 388, 32], MUL = [1186, 500, 58], ADD = [1510, 516, 58];
const num = (v) => v.toLocaleString("en-US");
const LINE = ["MulNode(Node *in1, Node *in2): Node(", "nullptr", ",in1,in2)"]; // mulnode.hpp:44, jdk-27-ga
if (!fs.readFileSync(new URL("../../FACTS.md", import.meta.url), "utf8").includes("Node(nullptr,in1,in2)")) throw new Error("the Java line is not in FACTS.md");

export default {
  id: "18",
  css: `${worldCss("#s18")}${codeCss("#s18")}
#s18 .right { clip-path: inset(0 0 ${((1072.5 - 684) / 1062.5) * 100}% ${((764 - 110) / 1700) * 100}%); } /* right of the dial, above the card */
#s18 .hand { stroke: var(--link); }
#s18 .hand .fl { fill: var(--link); stroke: none; }
#s18 .hub { fill: var(--bg); stroke: var(--ink); }
#s18 .rd1, #s18 .rd2 { position: absolute; left: ${DIAL.x - 150}px; width: 300px; text-align: center; font: var(--display-w) 43px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s18 .rd1 { top: ${DIAL.y - 128}px; } #s18 .rd2 { top: ${DIAL.y - 82}px; }
#s18 .rd1 b { font-weight: var(--display-w); color: var(--link); }
#s18 .end { position: absolute; top: ${DIAL.y + DIAL.r + 40}px; white-space: nowrap; }
#s18 .end b { display: block; font: var(--display-w) 40px/1 var(--display); color: var(--ink); }
#s18 .end i { display: block; margin-top: 4px; font: italic var(--serif-w) 28px/1.1 var(--serif); color: var(--ink); }
#s18 .zero { position: absolute; left: ${DIAL.x - 60}px; width: 120px; top: ${DIAL.y - DIAL.r - 46}px; text-align: center; font: var(--display-w) 40px/1 var(--display); color: var(--ink); }
#s18 .lst { left: 800px; top: 690px; width: 1010px; height: 178px; }
#s18 .lst .cbar { height: 38px; }
#s18 .ln { position: absolute; left: 24px; top: 60px; font: 500 25px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s18 .ln b { position: relative; font-weight: 600; }
#s18 .ln b::after { content: ""; position: absolute; left: -2px; right: -2px; bottom: -9px; height: 4px; background: var(--ink); transform: scaleX(var(--u, 0)); transform-origin: 0 50%; }
#s18 .ntl { position: absolute; left: ${24 + 36 * 15 + 2}px; top: 101px; font: italic var(--serif-w) 27px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s18 .rule { position: absolute; left: 24px; top: 136px; font: italic var(--serif-w) 27px/1 var(--serif); color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    return `${ctx.fig(17, "FROM THE SOURCE · OPENJDK 27 AND THE JAVA LANGUAGE SPECIFICATION, 15.17.1")}
<div class="hd" id="s18-h1">Java still uses the sea</div>
<div class="hd" id="s18-h2">It pays off when most steps are free to move</div>
<div class="stage right">${ctx.plate("sea")}</div>
<div class="stage">${ctx.plate("dial")}</div>
<div class="zero" id="s18-0">0</div>
<div class="rd1" id="s18-r1">50,000 <b>×</b> 50,000</div><div class="rd2" id="s18-r2">reads ${num(DIAL.reads)}</div>
<div class="end" id="s18-e1" style="left:${DIAL.x + 16}px"><b>${num(DIAL.max)}</b><i>the biggest</i></div>
<div class="end" id="s18-e2" style="right:${1920 - DIAL.x + 16}px;text-align:right"><b>${num(DIAL.min)}</b><i>the smallest</i></div>
<div class="b" style="left:${DIAL.x}px;top:${DIAL.y}px"><svg id="s18-hand" class="hand">${pl(`<path class="fl" d="M-5 20L-2.4 -158L0 -168L2.4 -158L5 20Z"/><path class="fl" d="M-8 17H8V29H-8Z"/>`)}</svg><svg>${pl(`<circle class="hub" r="13" stroke-width="2.6"/><circle r="4.5" stroke-width="1.6"/>`)}</svg></div>
${layer(thread("s18-t2", MUL, X, 0) + thread("s18-t3", MUL, Y, 0) + thread("s18-t1", ADD, MUL, -8))}
${float("s18-x", "x", ...X)}${float("s18-y", "y", ...Y)}
${cask("s18-mul", "mul", MUL[0], MUL[1], { water: true, side: "below" })}${cask("s18-add", "add", ADD[0], ADD[1], { water: true, side: "below" })}
<div class="lst" id="s18-src"><div class="cbar"><span>HOW JAVA'S COMPILER MAKES A MULTIPLY</span><span>mulnode.hpp</span></div><div class="ln">${LINE[0]}<b id="s18-null">${LINE[1]}</b>${LINE[2]}</div><div class="ntl" id="s18-ntl">no thick line</div><div class="rule" id="s18-rule">The rule: a multiplication "never throws a run-time exception".</div></div>`;
  },
  motion: act((tl, S, T, k, seg, el, h) => {
    const { $, w } = h;
    const A = [1510, 516, 58], M = [1186, 500, 58], X = [1006, 388, 32], Y = [1374, 388, 32];
    k.counter(w("sea") - 0.1, "STEPS WITH NO PLACE", 2, 0.5); // the multiply and the add
    k.rise($("#s18-h1"), S + 0.02, { y: 14, dur: 0.45 });
    k.drawPlate($(".plate-dial"), S - 0.3, T, { mainSpread: 0.03, detSpread: 0.05 });
    k.fade([$("#s18-hand"), $("#s18-0")], S + 0.4, 0.4);
    k.rise([$("#s18-e1"), $("#s18-e2")], S + 0.6, { y: 8, dur: 0.4, stagger: 0.1 });
    h.drift(".plate-sea .L-det path", 8);
    h.bob(["#s18-x", "#s18-y", "#s18-add", "#s18-mul"], 4);
    k.rise($("#s18-src"), S + 0.5, { y: 16, dur: 0.5 });
    // it can't fail: no thick line
    h.nudge([$("#s18-mul")], w("multiply") - 0.1, 1.12, 0.9);
    tl.fromTo($("#s18-null"), { "--u": 0 }, { "--u": 1, duration: 0.4, ease: "power2.inOut" }, w("can't") - 0.1);
    k.rise($("#s18-ntl"), w("can't") + 0.15, { y: 8, dur: 0.35 });
    k.rise($("#s18-rule"), w("fail") - 0.1, { y: 8, dur: 0.4 });
    // the hand goes past the seam
    const a = w("answer") - 0.1, b = w("wraps") - 0.15, e = w("around") + 0.2, full = 209.5476;
    tl.fromTo($("#s18-hand"), { rotation: 0, transformOrigin: "0px 0px" }, { rotation: 168, duration: b - a, ease: "power1.inOut" }, a);
    tl.fromTo($("#s18-hand"), { rotation: 168, transformOrigin: "0px 0px" }, { rotation: full, duration: e - b, ease: "power2.out", immediateRender: false }, b);
    k.rise($("#s18-r1"), w("big") - 0.2, { y: 8, dur: 0.35 });
    tl.fromTo($(".K-wrap"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, b);
    k.draw(Array.from(el.querySelectorAll(".K-wrap path")), b, 0.4, 0.15, "power2.inOut");
    k.rise($("#s18-r2"), w("around"), { y: 8, dur: 0.35 });
    // so it floats
    const o = { p: 0 }, go = w("floats") - 0.15, len = S + T - go, mul = $("#s18-mul");
    tl.fromTo(o, { p: 0 }, { p: 1, duration: len, ease: "none", onUpdate: () => {
      const q = o.p * len, c = q * 1.7, g = Math.min(1, q * 0.9), x = M[0] + Math.sin(c) * 74 * g, y = M[1] + (Math.sin(c * 2) * 13 + Math.sin(c) * 16) * g;
      mul.style.left = x.toFixed(1) + "px"; mul.style.top = y.toFixed(1) + "px";
      h.retie("#s18-t1", A, [x, y, 58], -8);
      h.retie("#s18-t2", [x, y, 58], X, 0);
      h.retie("#s18-t3", [x, y, 58], Y, 0);
    } }, go);
    // when it pays off
    h.to([$("#s18-h1")], w("idea") - 0.3, 1, 0, 0.25);
    k.rise($("#s18-h2"), w("idea") - 0.05, { y: 14, dur: 0.45 });
  }),
  sfx: (ctx) => [{ name: "tick", at: ctx.word("wraps") + 0.1, vol: 0.26 }, { name: "page", at: ctx.word("floats") - 0.1, vol: 0.2 }],
};
