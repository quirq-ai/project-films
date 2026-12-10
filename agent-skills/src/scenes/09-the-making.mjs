// 09 · Steps 5 to 8 (night). A pan across the same sheet: the stepper holds still with steps
// 1 to 4 done, while the next stations slide in from the right (SKILL.md:108-132). Each draws
// and its step lights on its word: voices the script, engraves the plates, builds each scene,
// scores the bed; the swells into the two cards go to the accent on "swells". STEP 5 to 8.

import { ch2Css, ch2Html } from "./_ch2.mjs";

export default {
  id: "09",
  css: ch2Css("09", { done: [1, 2, 3, 4], lit: [5, 6, 7, 8], hide: [9, 10] }),
  html(ctx) {
    return ch2Html(ctx, "09", "make", 5, "THE RUN · STEPS 5 TO 8 · SKILL.md");
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const all = (g, s) => Array.from(g.querySelectorAll(s));
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const steps = $("#s09-steps .plate-svg"), make = $("#s09-pw .plate-svg");
    const drawK = (svg, key, at, dur = 0.75) => {
      const g = svg.querySelector(".K-" + key);
      if (!g) return;
      const strokes = all(g, SH);
      k.draw(strokes, at, dur, Math.min(0.4, strokes.length * 0.02), "power2.inOut");
      const texts = all(g, "text");
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: Math.min(0.05, 0.4 / texts.length) }, at + 0.15);
    };
    // the pan: the stations' sheet arrives from the right; the stepper does not move
    tl.fromTo($("#s09-pw"), { x: 340, opacity: 0.2 }, { x: 0, opacity: 1, duration: 1.1, ease: "expo.out" }, S);
    k.drawPlate(make, S, T, { acc: false });
    const beats = [["voices", 5], ["engraves", 6], ["builds", 7], ["scores", 8]];
    for (const [w, n] of beats) {
      const t = k.word(seg, w) - 0.15;
      drawK(make, String(n), t, 0.8);
      drawK(steps, "l" + n, t, 0.5);
      k.counter(t + 0.1, "STEP", n, 0.5);
    }
    drawK(make, "8s", k.word(seg, "swells") - 0.1, 0.9);
    tl.fromTo($("#s09-pw"), { scale: 1 }, { scale: 1.012, duration: T - 1.1, ease: "none", immediateRender: false, transformOrigin: "50% 40%" }, S + 1.1);
  },
  sfx(ctx) {
    return ["voices", "engraves", "builds", "scores"].map((w) => ({ name: "tick", at: ctx.word(w) - 0.05, vol: 0.16 }));
  },
};
