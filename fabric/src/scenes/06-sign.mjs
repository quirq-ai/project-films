// 06 · Two check it, two sign. Each company has the same small program read its own ledger: is
// container 7 the grower's? Yes, twice, so each signs its copy of the bill. The signatures are
// the lab's (lab/out.txt, step 1); the two ledgers still say what they said before.

import { box, PL, plateCss, pos } from "./_mount.mjs";

export default {
  id: "06",
  css: `${plateCss("#s06", { hl: "same sg sr" })}
#s06 .pw { position: absolute; ${box(PL)}; }
#s06 .q { position: absolute; left: 560px; width: 800px; top: 484px; text-align: center; font: italic var(--serif-w) 37px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s06 .yes { position: absolute; font: var(--display-w) 64px/1 var(--display); color: var(--link); }
#s06 .not { position: absolute; width: 360px; margin-left: -180px; text-align: center; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s06 .same { position: absolute; left: 860px; width: 200px; top: 252px; text-align: center; font: 500 19px/1.4 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(5, "LOCAL RUN · FABRIC'S ARITHMETIC ON MADE-UP DATA")}
<div class="pw" id="s06-pw">${ctx.plate("desk")}</div>
<div class="same" id="s06-same">THE SAME<br>PROGRAM</div>
<div class="q" id="s06-q">is 7 the grower's to sell?</div>
<div class="yes" id="s06-y1" style="left:654px;top:466px">yes</div><div class="yes" id="s06-y2" style="left:1192px;top:466px">yes</div>
<div class="not" id="s06-n1" style="left:395px;top:494px">nothing written yet</div><div class="not" id="s06-n2" style="left:1525px;top:494px">nothing written yet</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    const K = (key) => svg.querySelector(".K-" + key);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.group(svg, "bgd bg brd br", S, { dur: 0.5, spread: 0.2 });
    k.group(svg, "tg tr", S + 0.15, { dur: 0.4, spread: 0.2 });
    k.group(svg, "og or", S + 0.35, { txt: 0, each: 0.1 });
    k.group(svg, "pgd pg prd pr", S + 0.2, { dur: 0.55, spread: 0.15 });
    k.group(svg, "cg cr", S + 0.55, { txt: 0, each: 0.12 });
    // the same program, twice
    k.group(svg, "mgd mg mrd mr", w("runs") - 0.2, { dur: 0.5, spread: 0.3 });
    k.group(svg, "gg0 gg1 gr0 gr1", w("runs") + 0.1, { dur: 0.45, spread: 0.1 });
    k.group(svg, "same", w("same") - 0.05, { dur: 0.25, spread: 0.1 });
    k.fade($("#s06-same"), w("same"), 0.35);
    // it reads each company's own copy, and turns the question over
    k.group(svg, "ing", w("own") - 0.15, { dur: 0.4, spread: 0 });
    k.group(svg, "inr", w("own") + 0.05, { dur: 0.4, spread: 0 });
    const t0 = w("copy"), t1 = w("It") + 0.1;
    [["gg0", 566 - 33.6, 275, 210], ["gg1", 566 + 42.6, 263.8, -315], ["gr0", 1034 - 33.6, 275, 210], ["gr1", 1034 + 42.6, 263.8, -315]].forEach(([g, x, y, turn]) =>
      tl.fromTo(K(g), { rotation: 0, svgOrigin: `${x} ${y}` }, { rotation: turn, duration: t1 - t0, ease: "power1.inOut" }, t0));
    k.rise($("#s06-q"), w("is") - 0.05, { y: 12, dur: 0.5 });
    tl.fromTo($("#s06-q"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, t1 - 0.1);
    k.group(svg, "outg outr", w("It") - 0.2, { dur: 0.35, spread: 0 });
    k.pop([$("#s06-y1"), $("#s06-y2")], w("is", 1) - 0.1, { dur: 0.4, stagger: 0.1 });
    // each signs its own bill
    k.group(svg, "sg", w("each", 1) - 0.15, { dur: 0.8, ease: "power1.inOut" });
    k.group(svg, "hg", w("each", 1) + 0.25, { dur: 0.4, txt: 0.1 });
    k.counter(w("each", 1) + 0.35, "SIGNATURES", 1, 0.2);
    k.group(svg, "sr", w("signs") - 0.1, { dur: 0.8, ease: "power1.inOut" });
    k.group(svg, "hr", w("signs") + 0.3, { dur: 0.4, txt: 0.1 });
    k.counter(S, "SIGNATURES", 0, 0.1);
    k.counter(w("signs") + 0.4, "SIGNATURES", 2, 0.2);
    k.rise([$("#s06-n1"), $("#s06-n2")], w("Nothing") - 0.1, { y: 12, dur: 0.5, stagger: 0.12 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.12 },
      { name: "keys", at: ctx.word("copy"), vol: 0.14 },
      { name: "pencil", at: ctx.word("each", 1), vol: 0.26 },
      { name: "pencil", at: ctx.word("signs"), vol: 0.26 },
    ];
  },
};
