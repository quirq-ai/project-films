// 17 · V8 goes back to boxes. First the wharf of FIG. 4 at night: the boxes close around the
// steps again, and two bars show what V8's team says of the time it takes. Then the two cards of
// FIG. 1 in their old places, with the new compiler's real lines (lab/out.txt, step 4): the
// ribbons no longer cross.

import { WHARF, act, boards, row, worldCss } from "./_world.mjs";
import { NEWER, card, codeBox, codeCss, listBox, ribbon, rowY } from "./_code.mjs";

const A = card({ x: 120, y: 290, w: 660 }), B = card({ x: 1096, y: 290, w: 714 });
const X0 = 452, FULL = 1240, HALF = FULL / 2, Y1 = 300, Y2 = 366, H = 36;
const waves = Array.from({ length: 3 }, (_, r) => { let d = ""; for (let x = 14 + r * 11; x < FULL - 34; x += 46) d += `M${x} ${9 + r * 9}q9 -5 18 0`; return d; }).join("");
const cells = Array.from({ length: 11 }, (_, i) => `M${((i + 1) * HALF) / 12} 2V${H - 2}`).join("");

export default {
  id: "17",
  css: `${worldCss("#s17")}${codeCss("#s17")}
#s17 .figs, #s17 .part { position: absolute; inset: 0; }
#s17 .front { z-index: 2; }
#s17 .back .K, #s17 .front g[class^="L-"] { display: none; }
#s17 .bar { position: absolute; left: ${X0}px; height: ${H}px; border: 2.4px solid var(--ink); border-radius: 5px; overflow: hidden; background: var(--bg); transform-origin: 0 50%; }
#s17 .bar0 { position: absolute; left: ${X0}px; width: ${FULL}px; height: ${H}px; border: 1.6px dashed var(--ink); border-radius: 5px; opacity: .4; }
#s17 .bar svg { position: absolute; left: 0; top: 0; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 1.6; stroke-linecap: round; }
#s17 .bl { position: absolute; left: 120px; width: ${X0 - 150}px; text-align: right; font: italic var(--serif-w) 34px/36px var(--serif); color: var(--ink); white-space: nowrap; }
#s17 .half { position: absolute; left: ${X0 + HALF + 26}px; top: ${Y2 - 4}px; font: var(--display-w) 46px/44px var(--display); color: var(--ink); white-space: nowrap; }
#s17 .tag { position: absolute; z-index: 3; top: ${WHARF.box.top - 54}px; font: var(--display-w) 34px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s17 .sm { left: 1100px; top: 812px; }
#s17 .sm b { font-weight: 600; color: var(--ink); }`,
  html(ctx) {
    return `<div class="figs" id="s17-f1">${ctx.fig(15, "THE TIME: MEASURED BY V8'S TEAM · ITS BLOG, MARCH 2025")}</div>
<div class="figs" id="s17-f2">${ctx.fig(16, "LOCAL RUN · V8 13.6 IN NODE 24.21, WITH ITS NEW COMPILER SWITCHED ON")}</div>
<div class="hd" id="s17-h1">V8 is going back to boxes</div>
<div class="hd" id="s17-h2">The new version keeps your order</div>
<div class="part" id="s17-a">
<div class="stage back">${ctx.plate("wharf")}</div>
${boards("s17")}${row("s17")}
<div class="stage front">${ctx.plate("wharf")}</div>
${WHARF.box.at.map((b, i) => `<div class="tag" id="s17-tag${i + 1}" style="left:${b[0] + 2}px">box ${i + 1}</div>`).join("")}
<div id="s17-b0"><div class="bar0" style="top:${Y1}px"></div><div class="bar0" id="s17-b02" style="top:${Y2}px"></div></div>
<div class="bl" id="s17-l1" style="top:${Y1}px">with a sea of nodes</div><div class="bar" id="s17-b1" style="top:${Y1}px;width:${FULL}px"><svg width="${FULL}" height="${H}"><path d="${waves}"/></svg></div>
<div class="bl" id="s17-l2" style="top:${Y2}px">with boxes</div><div class="bar" id="s17-b2" style="top:${Y2}px;width:${HALF}px"><svg width="${HALF}" height="${H}"><path d="${cells}"/></svg></div>
<div class="half" id="s17-half">compiling takes half as long</div>
</div>
<div class="part" id="s17-b">
${ribbon("s17-rm", "mul", [A.x + A.w, rowY(A, 1)], [B.x, rowY(B, 0)], A.lh - 10)}
${ribbon("s17-rt", "test", [A.x + A.w, rowY(A, 2)], [B.x, rowY(B, 1)], A.lh - 10)}
${codeBox("s17", A)}
${listBox("s17", B, "V8'S NEW VERSION, FOR DECIMALS", NEWER, { right: "TURBOLEV" })}
<div class="sm" id="s17-sm">V8'S DEFAULT SINCE <b>15 DECEMBER 2026</b>, IN NO RELEASE YET</div>
</div>`;
  },
  motion: act((tl, S, T, k, seg, el, h) => {
    const { $, $$, w } = h;
    const pale = 0.3;
    k.counter(S, "THE MULTIPLY IS STEP", 2, 0.3);
    k.rise($("#s17-h1"), S + 0.02, { y: 14, dur: 0.45 });
    k.fade($("#s17-f1"), S, 0.3);
    k.drawPlate($(".back .plate-wharf"), S - 0.5, T, { mainSpread: 0.03, detSpread: 0.05 });
    k.rise(["mul", "test", "add", "ret", "ret0"].map((id) => $("#s17-" + id)), S + 0.05, { y: -26, dur: 0.4, stagger: 0.05 });
    k.fade($$(".bn"), S + 0.3, 0.4);
    // the boxes are back
    const b = w("back") - 0.1;
    [1, 2, 3].forEach((i) => {
      const at = b + (i - 1) * 0.24;
      tl.fromTo($(".front .K-box" + i), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, at);
      k.draw($$(["rect", "path", "circle"].map((s) => ".front .K-box" + i + " " + s).join(", ")), at, 0.45, 0.25, "power2.inOut");
      k.rise($("#s17-tag" + i), at + 0.3, { y: 8, dur: 0.35 });
    });
    // and compiling takes half as long
    const grow = (id, at, dur) => tl.fromTo($(id), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: dur, ease: "power2.inOut" }, at);
    k.fade([$("#s17-b0"), $("#s17-l1"), $("#s17-l2")], S + 0.35, 0.4);
    grow("#s17-b1", w("team") - 0.1, 0.8);
    grow("#s17-b2", w("compiling") - 0.15, 0.6);
    h.to([$("#s17-b02")], w("compiling") - 0.3, 0.4, 0, 0.2);
    k.rise($("#s17-half"), w("compiling") + 0.1, { y: 8, dur: 0.4 });
    // the same two cards as at the start
    const c = w("new") - 0.4;
    h.to([$("#s17-a"), $("#s17-h1"), $("#s17-f1")], c, 1, 0, 0.25);
    k.fade($("#s17-f2"), c + 0.3, 0.3);
    k.rise($("#s17-h2"), c + 0.3, { y: 14, dur: 0.45 });
    k.rise($("#s17-code"), c + 0.25, { y: 18, dur: 0.45 });
    k.rise($("#s17-list"), c + 0.28, { y: 18, dur: 0.45 });
    for (let i = 1; i <= 8; i++) tl.fromTo($(`#s17-v${i} > span`), { opacity: 0 }, { opacity: pale, duration: 0.3, ease: "none" }, c + 0.5 + i * 0.04);
    k.rise($("#s17-sm"), w("version") - 0.1, { y: 8, dur: 0.4 });
    const m = w("multiply") - 0.1;
    h.strip("#s17-cs-mul", m, 0.4);
    h.ribbon("#s17-rm", m + 0.35, 0.5);
    h.strip("#s17-vs-mul", m + 0.75, 0.4);
    h.to([$("#s17-v1 > span")], m + 0.75, pale, 1, 0.3);
    k.rise($("#s17-tg-mul"), w("first") - 0.05, { y: 8, dur: 0.35 });
    k.counter(w("first") - 0.05, "THE MULTIPLY IS STEP", 1, 0.4);
    const t = w("again") - 0.05;
    h.strip("#s17-cs-test", t, 0.35);
    h.ribbon("#s17-rt", t + 0.25, 0.45);
    h.strip("#s17-vs-test", t + 0.6, 0.35);
    h.to([$("#s17-v2 > span")], t + 0.6, pale, 1, 0.3);
    k.rise($("#s17-tg-test"), t + 0.7, { y: 8, dur: 0.35 });
  }),
  sfx: (ctx) => [0, 1, 2].map((i) => ({ name: "tick", at: ctx.word("back") + 0.3 + i * 0.24, vol: 0.2 })).concat([{ name: "page", at: ctx.word("new") - 0.4, vol: 0.2 }, { name: "tick", at: ctx.word("first"), vol: 0.26 }]),
};
