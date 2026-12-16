// 04 · The list. The four lines become five barrels on a wharf, in numbered places, in the order
// they were typed. The add's thin line runs back over the test to the multiply; the test has no
// line to it; and when the test fails, the add goes pale and the multiply's answer is for nobody.

import { WHARF, act, between, boards, layer, needs, row, worldCss } from "./_world.mjs";
import { card, codeBox, codeCss } from "./_code.mjs";

const [X1, X2, X3] = WHARF.at, Y = WHARF.cy, r = WHARF.r;

export default {
  id: "04",
  css: `${worldCss("#s04")}${codeCss("#s04")}
#s04 .nt { font-size: 34px; }
#s04 .st { display: none; }`,
  html(ctx) {
    return `${ctx.fig(3, "EXAMPLE · THE STEPS IN THE FOUR LINES")}
<div class="hd" id="s04-hd">The list, as you typed it</div>
<div class="stage">${ctx.plate("wharf")}</div>
${codeBox("s04", card({ x: 1300, y: 206, w: 510, f: 22, lh: 33, py: 11, px: 24, bar: 42 }))}
${boards("s04")}
${layer(needs("s04-t", between([X3, Y, r], [X1, Y, r], { c1: [X3 - 110, 366], c2: [X1 + 110, 366] })))}
${row("s04")}
<div class="nt" id="s04-n1" style="left:${X2}px;top:386px;transform:translateX(-50%)">needs its answer</div>
<div class="nt" id="s04-n2" style="left:${X2}px;top:454px;transform:translateX(-50%)">doesn't need it</div>
<div class="nt" id="s04-n3" style="left:${X1}px;top:454px;transform:translateX(-50%)">nobody needs it</div>`;
  },
  motion: act((tl, S, T, k, seg, el, h) => {
    const { $, $$, w } = h;
    $$(".plate-wharf .K").forEach((g) => (g.style.display = "none"));
    k.drawPlate($(".plate-wharf"), S - 0.2, T, { mainSpread: 0.04, detSpread: 0.06 });
    k.rise($("#s04-hd"), S + 0.05, { y: 14, dur: 0.5 });
    k.rise($("#s04-code"), S + 0.1, { y: 14, dur: 0.5 });
    // the steps land in the order they were typed
    ["mul", "test", "add", "ret", "ret0"].forEach((id, i) => {
      const at = S + 0.35 + i * 0.2;
      tl.fromTo($("#s04-" + id), { y: -90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.in" }, at);
      tl.fromTo($(`#s04-bn${i + 1}`), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, at + 0.4);
    });
    // the add needs the multiply
    h.thread("#s04-t", w("needs") - 0.15, 0.9);
    k.rise($("#s04-n1"), w("answer") - 0.35, { y: 12, dur: 0.45 });
    h.nudge([$("#s04-no1")], w("before") - 0.1, 1.3, 0.9);
    h.nudge([$("#s04-no3")], w("it", 0) - 0.1, 1.3, 0.9);
    // the test doesn't
    h.nudge([$("#s04-test")], w("test", 0) - 0.05, 1.08, 0.8);
    k.rise($("#s04-n2"), w("doesn't") - 0.05, { y: 12, dur: 0.45 });
    // when the test fails, nobody does
    const f = w("fails") - 0.05;
    h.to([$("#s04-add"), $("#s04-ret"), $("#s04-bn3"), $("#s04-bn4")], f, 1, 0.22, 0.5);
    h.to([$("#s04-t"), $("#s04-n1"), $("#s04-n2")], f + 0.2, 1, 0.12, 0.5);
    k.rise($("#s04-n3"), w("nothing") - 0.05, { y: 12, dur: 0.45 });
  }),
  sfx: (ctx) => [0, 1, 2, 3, 4].map((i) => ({ name: "tick", at: ctx.seg.start + 0.78 + i * 0.2, vol: 0.16 })).concat([{ name: "pencil", at: ctx.word("needs") - 0.1, vol: 0.18 }]),
};
