// 14 · Forty-two. The peak. Two small computers that are the same in everything but their memory, and the same
// 2 sent to both. Nothing else is on the screen, and nothing moves after the two answers.

import { PAIR as Q, WIDE, B, mountCss, plateCss, at, rectAt } from "./_mount.mjs";
import { slip, codeLines, arrow, inMemory } from "./_parts.mjs";

const y = Q.line, one = (p, b, v, mem) => {
  const [x0, y0, w, h] = rectAt(b, B.SCR), s = b.s, [mx] = at(b, B.MON[0], 0);
  return `${codeLines(`${p}-code`, [x0 + 12 * s, y0 + 8 * s, 92 * s, 46 * s])}
  <text class="mo tl" id="${p}-lab" x="${x0 + 14 * s}" y="${y0 + h - 14 * s}" font-size="${17 * s}">total</text>
  <text class="num ans" id="${p}-ans" x="${x0 + w - 14 * s}" y="${y0 + h - 16 * s}" text-anchor="end" font-size="${122 * s}">${v}</text>
  ${arrow(`${p}-ar`, b.x - 78, mx - 6, y)}
  ${slip(`${p}-s`, 2, b.x - 116, y, { w: 62 })}
  ${inMemory(b, `${p}-cell`, mem)}`;
};

export default {
  id: "14",
  css: `${plateCss("#s14")}
${mountCss("#s14 .pw", WIDE)}
#s14 .tl { fill: var(--ink); }
#s14 .ans { fill: var(--ink); }
#s14 #s14b-ans { fill: var(--link); }
#s14 #s14a-cell rect { stroke: var(--ink); }
#s14 #s14a-cell text { fill: var(--ink); }
#s14 .sum { position: absolute; top: 804px; width: 636px; text-align: center; font: var(--display-w) 74px/1 var(--display); color: var(--ink2); white-space: nowrap; }
#s14 .sum b { font-weight: var(--display-w); color: var(--link); }
#s14 .sum i { font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink2); padding-left: 22px; }
`,
  html(ctx) {
    const c = (b) => Math.round(WIDE.x + b.x * WIDE.s);
    return `${ctx.fig(12, "LOCAL RUN · TWO SMALL VIRTUAL COMPUTERS ON A MAC, NOT SPACE")}
<div class="pw" id="s14-pw">${ctx.plate("pair")}</div>
<div class="pw"><svg class="ov" viewBox="0 0 1600 1000">${one("s14a", Q.a, 2, 0)}${one("s14b", Q.b, 42, 40)}</svg></div>
<div class="sum" id="s14-sa" style="left:${c(Q.a)}px">0 + 2</div>
<div class="sum" id="s14-sb" style="left:${c(Q.b)}px"><b>40</b> + 2</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg");
    const sh = (n) => Array.from(n.querySelectorAll("path,rect,circle,line"));
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.05);
    k.drawPlate(svg, S - 0.1, T, { lbl: 0.5, lblSpan: 0.6, mainSpread: 0.08, detSpread: 0.1 });
    // the same program in both; the memory is what differs
    k.draw(sh($("#s14b-code")), w("starts") - 0.2, 0.4, 0.3);
    k.draw(sh($("#s14a-code")), w("starts"), 0.4, 0.3);
    for (const [p, t] of [["b", w("old") - 0.1], ["a", w("old") + 0.15]]) {
      k.fade($(`#s14${p}-cell`), t, 0.25);
      k.draw([$(`#s14${p}-cell rect`)], t, 0.5, 0);
    }
    // the same two, to both
    const go = w("sent") - 0.1;
    k.pop([$("#s14a-s"), $("#s14b-s")], w("two") - 0.25, { from: 0.5 });
    k.draw([$("#s14a-ar")], w("two"), 0.45, 0);
    k.draw([$("#s14b-ar")], w("two"), 0.45, 0);
    k.rise([$("#s14-sa"), $("#s14-sb")], w("again") - 0.2, { y: 14, dur: 0.5 });
    tl.fromTo([$("#s14a-s"), $("#s14b-s")], { x: 0 }, { x: 150, duration: 0.6, ease: "power2.in", immediateRender: false }, go + 0.35);
    tl.fromTo([$("#s14a-s"), $("#s14b-s")], { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, go + 0.9);
    // two answers
    k.fade([$("#s14a-lab"), $("#s14b-lab")], go + 0.95, 0.25);
    k.pop($("#s14a-ans"), w("two", 1) - 0.05, { from: 0.7, dur: 0.5 });
    k.pop($("#s14b-ans"), w("forty-two") - 0.05, { from: 0.7, dur: 0.6 });
    k.counter(w("forty-two") - 0.05, "TOTAL", 42, 0.4);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("old"), vol: 0.2 },
      { name: "tick", at: ctx.word("sent") + 0.8, vol: 0.2 },
      { name: "tick", at: ctx.word("two", 1), vol: 0.24 },
      { name: "seal", at: ctx.word("forty-two"), vol: 0.34 },
    ];
  },
};
