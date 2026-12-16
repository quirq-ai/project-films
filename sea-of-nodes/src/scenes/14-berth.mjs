// 14 · A step that can fail. Above, to one scale: the berth V8 gives the answer (32 bits) and
// the answer of 50,000 x 50,000, a barge too long for it. Below, V8's real lines: the fast code
// asks "does it fit?", leaves, and the slower code goes on at the same step, the multiply. So
// here the multiply hangs on the thick chain, between the start and the test.

import { BERTH, act, between, cask, chain, layer, pl, road, worldCss } from "./_world.mjs";
import { SLOWER, WHOLE, card, codeCss, listBox, rowY } from "./_code.mjs";

const F = card({ x: 110, y: 594, w: 500, f: 22, lh: 37, py: 10, px: 22, bar: 38 }), G = card({ ...F, x: 808, w: 430 });
const fast = [WHOLE[0], [WHOLE[1][0], "does it fit?", "fit"], [WHOLE[2][0], "no: leave", "go"], ["..."]];
const slow = [...SLOWER.slice(0, 5).map(([at, l]) => (at === "2" ? [`${at}  ${l}`, "goes on here", "mul"] : [`${at}  ${l}`])), ["..."]];
const a = [F.x + F.w + 10, rowY(F, 2)], b = [G.x - 8, rowY(G, 1)], Y = 712;
const START = [1330, Y, 20], MUL = [1506, Y, 58], TEST = [1734, Y, 58], [xa, xe, xb] = [BERTH.x0, BERTH.edge, BERTH.end];
const num = (v) => v.toLocaleString("en-US");

export default {
  id: "14",
  css: `${worldCss("#s14")}${codeCss("#s14")}
#s14 .load { position: absolute; left: 310px; width: ${xe - 310}px; top: 362px; text-align: center; font: var(--display-w) 56px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s14 .load b { font-weight: var(--display-w); color: var(--link); }
#s14 .room { position: absolute; left: ${xa}px; width: ${xe - xa}px; top: 526px; text-align: center; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s14 .over { position: absolute; right: 110px; top: 526px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s14 .st-go { background: color-mix(in oklab, var(--ink) 15%, transparent); }
#s14 .post { fill: var(--bg); }`,
  html(ctx) {
    return `${ctx.fig(12, "LOCAL RUN · f(50000, 50000) IN V8 13.6, NODE 24.21 · DRAWN TO SCALE")}
<div class="hd" id="s14-hd">An answer that might not fit</div>
<div class="stage">${ctx.plate("berth")}</div>
<div class="load" id="s14-load">50,000 <b>×</b> 50,000 = ${num(BERTH.load)}</div>
${layer(`<path id="s14-dim" d="M${xa} 512H${xe}M${xa} 503V521M${xe} 503V521" stroke-width="2"/><path id="s14-ext" d="M${xe} 512H${xb.toFixed(1)}M${xb.toFixed(1)} 503V521" stroke-width="5"/>`)}
<div class="room" id="s14-room">32 bits: up to ${num(BERTH.room)}</div>
<div class="over" id="s14-over">${num(BERTH.over)} too long</div>
${listBox("s14F", F, "V8'S FAST CODE", fast)}
${listBox("s14G", G, "V8'S SLOWER CODE", slow)}
${layer(road("s14-rd", [a, [a[0] + 86, a[1]], [b[0] - 96, b[1]], b]) + chain("s14-k1", between(START, MUL, { gap: 5 })) + chain("s14-k2", between(MUL, TEST, { gap: 5 })))}
<div class="b" id="s14-st" style="left:${START[0]}px;top:${START[1]}px"><svg>${pl(`<circle class="post" r="20" stroke-width="2.8"/><circle r="10" stroke-width="1.6"/>`)}</svg><span class="nm" style="left:0;top:34px;transform:translateX(-50%);font-size:32px">start</span></div>
${cask("s14-mul", "mul", MUL[0], MUL[1], { water: true, side: "below" })}
${cask("s14-test", "test", TEST[0], TEST[1], { water: true, side: "below" })}
<div class="nt" id="s14-keep" style="left:${MUL[0] + 34}px;top:598px;transform:translateX(-50%)">it must keep its place</div>`;
  },
  motion: act((tl, S, T, k, seg, el, h) => {
    const { $, $$, w } = h;
    const pale = 0.3, row = (p, i) => $(`#${p}-v${i} > span`);
    k.drawPlate($(".plate-berth"), S - 0.3, T, { mainSpread: 0.04, detSpread: 0.06 });
    k.rise($("#s14-hd"), S + 0.02, { y: 14, dur: 0.45 });
    h.bob(["#s14-mul", "#s14-test"], 4);
    // the barge comes in, and is too long
    const barge = $(".K-barge"), shapes = $$(".K-barge path, .K-barge circle"), x0 = 136;
    k.draw(shapes, S + 0.02, 0.5, 0.15, "power2.inOut");
    k.fade([barge, $("#s14-load")], S + 0.02, 0.3);
    const go = w("might") - 0.35, hit = w("fit") - 0.02;
    tl.fromTo(barge, { x: x0 / 1.0625 }, { x: 0, duration: hit - go, ease: "power2.in", force3D: false }, go);
    tl.fromTo($("#s14-load"), { x: x0 }, { x: 0, duration: hit - go, ease: "power2.in", force3D: false }, go);
    tl.fromTo(barge, { x: 0 }, { x: 9, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false, force3D: false }, hit);
    tl.fromTo($("#s14-load"), { x: 0 }, { x: 9 * 1.0625, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false, force3D: false }, hit);
    k.draw([$("#s14-dim")], w("small") - 0.1, 0.6, 0);
    k.rise($("#s14-room"), w("small") + 0.1, { y: 8, dur: 0.4 });
    k.draw([$("#s14-ext")], w("gives") - 0.1, 0.4, 0);
    k.rise($("#s14-over"), w("gives"), { y: 8, dur: 0.4 });
    // the two codes
    k.rise([$("#s14F-list"), $("#s14G-list")], S + 0.3, { y: 16, dur: 0.5, stagger: 0.12 });
    for (let i = 1; i <= 4; i++) tl.fromTo(row("s14F", i), { opacity: 0 }, { opacity: pale, duration: 0.3, ease: "none" }, S + 0.55 + i * 0.05);
    for (let i = 1; i <= 6; i++) tl.fromTo(row("s14G", i), { opacity: 0 }, { opacity: pale, duration: 0.3, ease: "none" }, S + 0.7 + i * 0.05);
    const light = (p, i, key, at, strip) => { h.to([row(p, i)], at, pale, 1, 0.3); if (strip) h.strip(`#${p}-vs-${key}`, at, 0.35); k.rise($(`#${p}-tg-${key}`), at + 0.1, { y: 8, dur: 0.35 }); };
    light("s14F", 1, "mul", w("answer") + 0.95, true);
    light("s14F", 2, "fit", w("small") + 0.55, false);
    light("s14F", 3, "go", w("then") - 0.1, true);
    h.way("#s14-rd", w("falls") - 0.1, 0.75);
    light("s14G", 2, "mul", w("exact") - 0.15, true);
    // so it keeps its place
    k.rise([$("#s14-st"), $("#s14-mul"), $("#s14-test")], S + 0.6, { y: 14, dur: 0.5, stagger: 0.1 });
    h.nudge([$("#s14-mul")], w("step", 1) - 0.1, 1.12, 0.9);
    h.links("#s14-k1", w("must") - 0.1, 0.4);
    h.links("#s14-k2", w("must") + 0.3, 0.4);
    k.rise($("#s14-keep"), w("must") - 0.1, { y: 10, dur: 0.4 });
  }),
  sfx: (ctx) => [{ name: "tick", at: ctx.word("fit"), vol: 0.3 }, { name: "whoosh", at: ctx.word("falls") - 0.1, vol: 0.14 }, { name: "seal", at: ctx.word("must") + 0.3, vol: 0.22 }],
};
