// 11 · Steps 9 and 10 (night). Step 9 lights on "gate": `npm run check` draws with its four
// checks, ticked as the narrator names layout, motion and contrast, and the 0 ERRORS stamp
// seals it (SKILL.md:133-138). Step 10 lights on "render": renders/master.mp4, then
// deliver.mjs's three outputs on their words, the web copy, the captions, the poster
// (SKILL.md:139-142; template/scripts/deliver.mjs). STEP 9, then 10: every step lit.

import { ch2Css, ch2Html } from "./_ch2.mjs";

export default {
  id: "11",
  css: ch2Css("11", { done: [1, 2, 3, 4, 5, 6, 7, 8], lit: [9, 10] }),
  html(ctx) {
    return ch2Html(ctx, "11", "ship", 7, "THE RUN · STEPS 9 AND 10 · SKILL.md");
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const all = (g, s) => Array.from(g.querySelectorAll(s));
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const steps = $("#s11-steps .plate-svg"), ship = $("#s11-pw .plate-svg");
    const drawK = (svg, key, at, dur = 0.75) => {
      const g = svg.querySelector(".K-" + key);
      if (!g) return;
      const strokes = all(g, SH);
      k.draw(strokes, at, dur, Math.min(0.4, strokes.length * 0.02), "power2.inOut");
      const texts = all(g, "text");
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: Math.min(0.05, 0.4 / texts.length) }, at + 0.15);
    };
    const w = (x) => k.word(seg, x);
    k.drawPlate(ship, S, T, { acc: false });
    const gate = w("gate") - 0.15;
    drawK(ship, "g0", gate, 0.8);
    drawK(steps, "l9", gate, 0.5);
    k.counter(gate + 0.1, "STEP", 9, 0.5);
    drawK(ship, "g1", gate + 0.75, 0.3);
    drawK(ship, "g2", w("layout"), 0.3);
    drawK(ship, "g3", w("motion"), 0.3);
    drawK(ship, "g4", w("contrast"), 0.3);
    const seal = w("contrast") + 0.55;
    drawK(ship, "g5", seal, 0.5);
    tl.fromTo(ship.querySelector(".K-g5 .acc"), { scale: 1.25, svgOrigin: "424 452" }, { scale: 1, svgOrigin: "424 452", duration: 0.45, ease: "back.out(2)" }, seal);
    const render = w("render") - 0.15;
    drawK(ship, "r1", render, 0.9);
    drawK(steps, "l10", render, 0.5);
    k.counter(render + 0.1, "STEP", 10, 0.5);
    drawK(ship, "d1", w("web") - 0.15, 0.6);
    drawK(ship, "d2", w("captions") - 0.15, 0.6);
    drawK(ship, "d3", w("poster") - 0.15, 0.6);
    tl.fromTo([$("#s11-steps"), $("#s11-pw")], { scale: 1.012, transformOrigin: "50% 35%" }, { scale: 1, duration: T, ease: "none" }, S);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("layout"), vol: 0.14 },
      { name: "tick", at: ctx.word("motion"), vol: 0.14 },
      { name: "tick", at: ctx.word("contrast"), vol: 0.14 },
      { name: "seal", at: ctx.word("contrast") + 0.55, vol: 0.3 },
      { name: "tick", at: ctx.word("render") - 0.05, vol: 0.16 },
    ];
  },
};
