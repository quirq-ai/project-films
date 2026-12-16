// 11 · Plato's cave. At first the camera is where the prisoners are: a lit wall, and on it two
// shadows, which are the film's own two inputs, the picture and the word. On "one real thing" it
// draws back to the mouth of the cave, where the violin itself stands in daylight.

import { caveCss, caveStage } from "./_cave.mjs";

export default {
  id: "11",
  css: caveCss("#s11"),
  html(ctx) {
    return `${ctx.fig(7, "PLATO, THE REPUBLIC, BOOK VII · THE CAVE, CUT OPEN")}${caveStage(ctx, "s11")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const shapes = (s) => $$(s).filter((e) => !e.closest("g[transform]"));
    // (low enough that the rock under the floor stays out of the window)
    const near = { scale: 1.19, x: 0, y: -122 }, drift = { scale: 1.215, x: 0, y: -131 };
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the cave, its wall lit and empty
    k.draw(shapes(".L-main path"), S + 0.02, 1.2, 0.5);
    k.draw(shapes(".L-det path"), S + 0.6, 0.8, 1.0, "power1.out");
    tl.fromTo($(".K-lit"), { opacity: 0 }, { opacity: 1, duration: 1.1, ease: "sine.inOut" }, S + 0.35);
    tl.fromTo($("#s11-stage"), near, { ...drift, duration: w("two") - 0.3 - S, ease: "none" }, S);
    // prisoners, with their backs to the light
    $$(".L-main g[transform], .L-det g[transform]").forEach((g, i) => {
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, w("prisoners") - 0.3 + (i % 3) * 0.16);
      k.draw([...g.querySelectorAll("path")], w("prisoners") - 0.3 + (i % 3) * 0.16, 0.7, 0.3);
    });
    // shadows on the wall: the picture, the words
    tl.fromTo($(".K-pic"), { opacity: 0, x: 26 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, w("shadows") - 0.2);
    tl.fromTo($("#s11-word"), { opacity: 0, x: 26 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, w("shadows") + 0.1);
    k.fade($("#s11-l1"), w("picture") - 0.05, 0.35);
    k.fade($("#s11-l2"), w("sentence") - 0.05, 0.35);
    // two shadows of one real thing
    const pull = w("two") - 0.3;
    tl.fromTo($("#s11-stage"), drift, { scale: 1, x: 0, y: 0, duration: 1.75, ease: "power2.inOut", immediateRender: false }, pull);
    tl.fromTo($(".K-mouth"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, pull + 0.1);
    // the light, followed back from the wall
    for (const p of $$(".K-light path, .K-lightw path")) tl.fromTo(p, { strokeDasharray: "100 110", strokeDashoffset: -100 }, { strokeDashoffset: 0, duration: 1.3, ease: "power1.inOut" }, pull + 0.2);
    k.fade($("#s11-l3"), w("real") - 0.05, 0.35);
    tl.fromTo($$(".K-back, .K-backmore, .K-more1, .K-more2, .K-more3, .K-more4, .K-more5"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("prisoners") - 0.2, vol: 0.14 },
      { name: "seal", at: ctx.word("shadows"), vol: 0.16 },
      { name: "bell", at: ctx.word("real"), vol: 0.2 },
    ];
  },
};
