// 10 · Checked, then heard (night). Two of the steps check the words. Step 3 lights on "facts":
// a line of the script traces to a row of FACTS.md (SKILL.md:98-100, 155). Step 5 lights on
// "take": the take is transcribed back by stt-check.mjs, the word it heard wrong is struck on
// "back", the SAY respelling and the re-take come on "cannot listen", and "all clean" lands on
// "read" (SKILL.md:108-116; the example is the Innernet film's, references/craft.md:65-68).

import { ch2Css, ch2Html } from "./_ch2.mjs";

export default {
  id: "10",
  css: ch2Css("10", { done: [1, 2, 4, 6, 7, 8], lit: [3, 5], hide: [9, 10] }),
  html(ctx) {
    return ch2Html(ctx, "10", "heard", 6, "CHECKED, THEN HEARD · STEPS 3 AND 5");
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const all = (g, s) => Array.from(g.querySelectorAll(s));
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const steps = $("#s10-steps .plate-svg"), heard = $("#s10-pw .plate-svg");
    const drawK = (svg, key, at, dur = 0.75) => {
      const g = svg.querySelector(".K-" + key);
      if (!g) return;
      const strokes = all(g, SH);
      k.draw(strokes, at, dur, Math.min(0.4, strokes.length * 0.02), "power2.inOut");
      const texts = all(g, "text");
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: Math.min(0.05, 0.4 / texts.length) }, at + 0.15);
    };
    k.drawPlate(heard, S, T, { acc: false, lbl: 0.15, lblSpan: 0.5 });
    const w = (x) => k.word(seg, x);
    drawK(heard, "t1", w("line") - 0.2, 0.7);
    drawK(heard, "t2", w("trace") - 0.15, 0.8);
    drawK(heard, "t3", w("facts") - 0.1, 0.6);
    drawK(steps, "l3", w("facts") - 0.1, 0.5);
    drawK(heard, "h1", w("take") - 0.15, 0.7);
    drawK(steps, "l5", w("take") - 0.15, 0.5);
    drawK(heard, "h2", w("transcribed") - 0.1, 0.7);
    drawK(heard, "h3", w("back") - 0.05, 0.45);
    drawK(heard, "h4", w("cannot") - 0.2, 0.8);
    drawK(heard, "h5", w("read") - 0.15, 0.6);
    tl.fromTo([$("#s10-steps"), $("#s10-pw")], { scale: 1.012, transformOrigin: "50% 35%" }, { scale: 1, duration: T, ease: "none" }, S);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("back"), vol: 0.18 }, { name: "seal", at: ctx.word("read") + 0.05, vol: 0.24 }];
  },
};
