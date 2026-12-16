// 05 · The list, cut into boxes. First what a compiler does, in one row; then the same wharf,
// with three open boxes closing around the steps and roads between them: yes, no. The multiply
// sits in the first box, whichever road is taken, until a later pass moves it.

import { WHARF, act, boards, layer, road, row, worldCss } from "./_world.mjs";

const T0 = WHARF.box.top, [B1, B2, B3] = WHARF.box.at;
const mid = ([a, b]) => (a + b) / 2;

export default {
  id: "05",
  css: `${worldCss("#s05")}
#s05 .front { z-index: 2; }
#s05 .back .K, #s05 .front g[class^="L-"] { display: none; }
#s05 .def { position: absolute; left: 120px; top: 306px; display: flex; align-items: center; gap: 22px; font: italic var(--serif-w) 38px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s05 .def span { display: flex; align-items: center; height: 70px; }
#s05 .def .c { padding: 0 28px; border: 2.4px solid var(--ink); border-radius: 10px; font: var(--display-w) 44px/1 var(--display); background: var(--bg); }
#s05 .def svg { width: 74px; height: 22px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#s05 .tag { position: absolute; z-index: 3; top: ${T0 - 62}px; font: var(--display-w) 34px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s05 .nt { z-index: 3; transform: translateX(-50%); }
#s05 .ghost { z-index: 1; }`,
  html(ctx) {
    const arrow = `<svg viewBox="0 0 74 22"><path pathLength="100" d="M2 11H70M60 3L71 11L60 19"/></svg>`;
    return `${ctx.fig(4, "EXAMPLE · COMPILERS CALL THESE BOXES BASIC BLOCKS")}
<div class="hd" id="s05-hd">Most compilers keep the list</div>
<div class="stage back">${ctx.plate("wharf")}</div>
${boards("s05")}
<div class="def" id="s05-def"><span id="s05-d1">your code</span><span id="s05-d2">${arrow}</span><span class="c" id="s05-d3">a compiler</span><span id="s05-d4">${arrow}</span><span id="s05-d5">the chip's code</span></div>
${row("s05")}
<div class="stage front">${ctx.plate("wharf")}</div>
${layer(road("s05-no", [[430, T0 - 8], [560, 300], [1500, 300], [B3[1] - 46, T0 - 6]]) + road("s05-yes", [[590, T0 - 8], [650, 416], [980, 416], [1050, T0 - 6]]), "", "front")}
${[B1, B2, B3].map((b, i) => `<div class="tag" id="s05-tag${i + 1}" style="left:${b[0] + 2}px">box ${i + 1}</div>`).join("")}
<div class="nt" id="s05-y" style="left:815px;top:392px">yes, x is above zero</div>
<div class="nt" id="s05-n" style="left:1015px;top:306px">no</div>
<div class="nt" id="s05-mv" style="left:${WHARF.at[0] + 4}px;top:404px">a later pass may<br>move it, if it's safe</div>`;
  },
  motion: act((tl, S, T, k, seg, el, h) => {
    const { $, $$, w } = h;
    const box = (i) => $$(["rect", "path", "circle"].map((s) => ".front .K-box" + i + " " + s).join(", "));
    k.rise($("#s05-hd"), S + 0.02, { y: 14, dur: 0.5 });
    h.bob(["#s05-mul"], 0);
    // what a compiler is
    const a = [S + 0.12, w("your") - 0.1, w("your") + 0.1, w("into") - 0.05, w("chip's") - 0.2];
    k.pop($("#s05-d3"), a[0], { from: 0.85, dur: 0.45 });
    k.rise($("#s05-d1"), a[1], { y: 10, dur: 0.4 });
    k.fade($("#s05-d2"), a[2], 0.3);
    k.fade($("#s05-d4"), a[3], 0.3);
    k.rise($("#s05-d5"), a[4], { y: 10, dur: 0.4 });
    // ... it keeps the list: the numbers, one after another
    [1, 2, 3, 4, 5].forEach((i) => h.nudge([$("#s05-no" + i)], w("keep") + (i - 1) * 0.13, 1.3, 0.5));
    h.to($("#s05-def"), w("cut") - 0.25, 1, 0, 0.35);
    // the boxes
    const b = w("into", 1) - 0.1;
    [1, 2, 3].forEach((i) => {
      const at = b + (i - 1) * 0.28;
      tl.fromTo($(".front .K-box" + i), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, at);
      k.draw(box(i), at, 0.45, 0.25, "power2.inOut");
      k.rise($("#s05-tag" + i), at + 0.35, { y: 8, dur: 0.35 });
    });
    // the roads between them
    h.way("#s05-yes", w("arrows") - 0.1, 0.6);
    k.rise($("#s05-y"), w("arrows") + 0.35, { y: 10, dur: 0.4 });
    h.way("#s05-no", w("between") - 0.1, 0.75);
    k.rise($("#s05-n"), w("between") + 0.5, { y: 10, dur: 0.4 });
    // the multiply sits in the first one, whichever road is taken
    h.nudge([$("#s05-mul")], w("multiply") - 0.05, 1.09, 0.9);
    h.nudge([$("#s05-tag1")], w("first") - 0.05, 1.18, 0.9);
    h.nudge([$("#s05-y")], w("needed") - 0.05, 1.1, 0.6);
    h.nudge([$("#s05-n")], w("not") - 0.05, 1.3, 0.6);
    h.to([$("#s05-tag1")], w("not") - 0.25, 1, 0, 0.25);
    k.rise($("#s05-mv"), w("not") - 0.05, { y: 12, dur: 0.45 });
    tl.fromTo($("#s05-mul"), { y: 0 }, { y: -11, duration: 0.5, ease: "back.out(1.6)", immediateRender: false, force3D: false }, w("moves") - 0.05);
  }),
  sfx: (ctx) => [0, 1, 2].map((i) => ({ name: "tick", at: ctx.word("into", 1) + 0.3 + i * 0.28, vol: 0.2 })).concat([{ name: "pencil", at: ctx.word("arrows") - 0.1, vol: 0.18 }]),
};
