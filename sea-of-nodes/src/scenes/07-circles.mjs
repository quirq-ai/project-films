// 07 · The list goes. The wharf drops away and the horizon rises; the five barrels slide into
// open water. "Circle": a ring around each. "Node": its name. Then a thin line from every step to
// each thing it needs, named the first time: needs. The counter: with no list, none of the five
// steps has a place.

import { SEA, WHARF, act, afloat, boards, layer, pl, threads, worldCss } from "./_world.mjs";

const IDS = ["mul", "test", "add", "ret", "ret0"];

export default {
  id: "07",
  css: `${worldCss("#s07")}
#s07 .view { position: absolute; left: 0; right: 0; top: 190px; height: 696px; overflow: hidden; }
#s07 .view .stage { top: -180px; }
#s07 .sink { position: absolute; inset: 0; clip-path: inset(0 0 194px 0); }
#s07 .wharf { position: absolute; inset: 0; }
#s07 .wharf .L-con, #s07 .wharf .K { display: none; }
#s07 .ring { fill: none; stroke: var(--ink); stroke-width: 7; stroke-dasharray: 100 110; }
#s07 .b-mul .ring { stroke: var(--link); }
#s07 .b .nm { opacity: 0; }
#s07 .lead path { stroke-width: 2.2; }`,
  html(ctx) {
    const rings = (html) => IDS.reduce((h, id) => h.replace(new RegExp(`(id="s07-${id}"[^>]*>)`), `$1<svg class="rs">${pl(`<circle class="ring" r="58"/>`)}</svg>`), html);
    return `${ctx.fig(5, "EXAMPLE · THE FOUR LINES AS A GRAPH · 0 AND 1 LEFT OUT")}
<div class="hd" id="s07-hd">So the paper throws the list away</div>
<div class="view" data-layout-allow-overflow><div class="stage" id="s07-sea" data-layout-allow-overflow>${ctx.plate("sea")}</div></div>
<div class="sink"><div class="wharf" id="s07-wharf"><div class="stage">${ctx.plate("wharf")}</div>${boards("s07")}</div></div>
${layer(threads("s07"))}
${rings(afloat("s07", { chock: true }))}
${layer(`<path d="M1264 533Q1288 500 1322 494"/>`, "s07-lead", "lead")}
<div class="nt" id="s07-node" style="left:1332px;top:472px">a node</div>
<div class="nt" id="s07-needs" style="left:1034px;top:528px;transform:translateX(-50%)">needs</div>
<div class="nt" id="s07-given" style="left:1114px;top:372px">x and y are given</div>`;
  },
  motion: act((tl, S, T, k, seg, el, h) => {
    const { $, $$, w } = h;
    const IDS = ["mul", "test", "add", "ret", "ret0"], at = [300, 630, 960, 1290, 1620];
    const G = { test: [380, 522], mul: [850, 574], add: [1216, 588], ret: [1545, 690], ret0: [470, 768] };
    k.rise($("#s07-hd"), S + 0.02, { y: 14, dur: 0.5 });
    h.drift();
    const go = w("throws") + 0.05;
    // the list goes
    tl.fromTo($("#s07-wharf"), { y: 16 }, { y: 0, duration: 0.6, ease: "power2.out" }, S);
    tl.fromTo($("#s07-wharf"), { y: 0 }, { y: 320, duration: 0.95, ease: "power2.in", immediateRender: false }, go);
    h.to([$("#s07-wharf")], go + 0.35, 1, 0, 0.55);
    k.counter(S, "STEPS WITH NO PLACE", 0, 0.1);
    k.counter(go + 0.3, "STEPS WITH NO PLACE", 5, 0.9);
    tl.fromTo($("#s07-sea"), { y: 220 }, { y: 0, duration: 1.5, ease: "power2.inOut" }, go);
    // the steps stay, and float: each on a bow of its own, so that they pass and never touch
    const BOW = { mul: -120, test: 40, add: 0, ret: -120, ret0: 70 };
    const run = (u) => (u < 0.5 ? 4 * u * u * u : 1 - 4 * (1 - u) * (1 - u) * (1 - u));
    IDS.forEach((id, i) => {
      const b = $("#s07-" + id), from = [at[i] - G[id][0], 642 - G[id][1]], t = go + 0.2 + i * 0.07;
      tl.fromTo(b, { x: from[0], scale: 70 / 58 }, { x: 0, scale: 1, duration: 1.35, ease: run, force3D: false }, t);
      tl.fromTo(b, { y: from[1] }, { y: 0, duration: 1.35, ease: (u) => run(u) - (BOW[id] / from[1]) * Math.sin(Math.PI * run(u)), force3D: false }, t);
      tl.fromTo(b.querySelector(".chk"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none" }, t);
      tl.fromTo(b.querySelector(".lap"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, t + 0.75);
      tl.fromTo(b.querySelector(".nm"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, t + 1.15);
      // a circle, called a node
      k.draw([b.querySelector(".ring")], w("circle") - 0.15 + i * 0.09, 0.55, 0, "power2.inOut");
      h.to([b.querySelector(".rs")], w("line") - 0.25, 1, 0, 0.4);
    });
    h.bob(IDS.map((id) => "#s07-" + id).concat(["#s07-x", "#s07-y"]), 4);
    k.fade([$("#s07-x"), $("#s07-y")], go + 1.35, 0.5);
    k.rise($("#s07-given"), go + 1.7, { y: 10, dur: 0.4 });
    k.draw($$("#s07-lead path"), w("called") - 0.05, 0.4, 0, "power2.out");
    k.rise($("#s07-node"), w("node") - 0.15, { y: 10, dur: 0.4 });
    // a line to each thing it needs
    h.thread("#s07-t1", w("line") - 0.12, 0.6);
    k.rise($("#s07-needs"), w("line") + 0.3, { y: 10, dur: 0.4 });
    h.thread("#s07-t2", w("each") - 0.1, 0.5);
    h.thread("#s07-t3", w("each") + 0.08, 0.5);
    h.thread("#s07-t4", w("each") + 0.26, 0.5);
    h.thread("#s07-t5", w("each") + 0.44, 0.5);
  }),
  sfx: (ctx) => [{ name: "page", at: ctx.word("throws"), vol: 0.24 }, { name: "pencil", at: ctx.word("circle") - 0.1, vol: 0.16 }, { name: "pencil", at: ctx.word("line") - 0.05, vol: 0.18 }],
};
