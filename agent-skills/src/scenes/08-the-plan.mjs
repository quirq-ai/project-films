// 08 · Steps 1 to 4 (night). The run as SKILL.md numbers it (SKILL.md:87-107). The prompt
// node engraves at once; the line of ten steps grows from it, landing as the narrator says
// "ten steps"; then each station draws and its step lights on the word that names it:
// read the product, the brief, the facts, the storyboard. The HUD counts STEP 1 to 4.

import { ch2Css, ch2Html } from "./_ch2.mjs";

export default {
  id: "08",
  css: ch2Css("08", { lit: [1, 2, 3, 4], hide: [5, 6, 7, 8, 9, 10] }),
  html(ctx) {
    return ch2Html(ctx, "08", "plan", 4, "THE RUN · STEPS 1 TO 4 · SKILL.md");
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const all = (g, s) => Array.from(g.querySelectorAll(s));
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const steps = $("#s08-steps .plate-svg"), plan = $("#s08-pw .plate-svg");
    const drawK = (svg, key, at, dur = 0.75) => {
      const g = svg.querySelector(".K-" + key);
      if (!g) return;
      const strokes = all(g, SH);
      k.draw(strokes, at, dur, Math.min(0.4, strokes.length * 0.02), "power2.inOut");
      const texts = all(g, "text");
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: Math.min(0.05, 0.4 / texts.length) }, at + 0.15);
    };
    // the stepper: the prompt node now, then the line grows step by step, landing on "steps"
    const base = steps.querySelector(".K-base");
    const strokes = all(base, SH);
    k.draw(strokes.slice(0, 4), S + 0.08, 0.5, 0.25);
    const run = S + 0.35, span = Math.max(1.2, k.word(seg, "steps") - run - 0.3);
    k.draw(strokes.slice(4), run, 0.35, span, "power1.inOut");
    const texts = all(base, "text");
    tl.fromTo(texts[0], { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.3);
    tl.fromTo(texts.slice(1), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: span / (texts.length - 1) }, run + 0.15);
    // the stations' rules and arrows, then each station on its word
    k.drawPlate(plan, S + 0.5, 2.4, { acc: false });
    const beats = [["reads", 1], ["brief", 2], ["facts", 3], ["storyboard", 4]];
    for (const [w, n] of beats) {
      const t = k.word(seg, w) - 0.15;
      drawK(plan, String(n), t, 0.8);
      drawK(steps, "l" + n, t, 0.5);
      k.counter(t + 0.1, "STEP", n, 0.5);
    }
    // a slow settle on both sheets, ending square so the cut into 09 matches
    tl.fromTo([$("#s08-steps"), $("#s08-pw")], { scale: 1.015, transformOrigin: "50% 30%" }, { scale: 1, duration: T - 0.3, ease: "power1.out" }, S);
  },
  sfx(ctx) {
    return ["reads", "brief", "facts", "storyboard"].map((w) => ({ name: "tick", at: ctx.word(w) - 0.05, vol: 0.16 }));
  },
};
