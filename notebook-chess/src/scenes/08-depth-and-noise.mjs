// 08 · Depth and noise. The search plate: four columns, one per opponent. Each tree draws on
// as the narrator counts "one to four", the HUD's POSITIONS taking the live readouts of 04;
// the readouts settle under them on "deep"; the noise bands on "noise"; and on "blunder" the
// accent spans the doodler's 180 points (engine.js:600-616, FACTS.md).

import { plateCss } from "./_nc.mjs";

export default {
  id: "08",
  css: plateCss("08"),
  html(ctx) {
    return `${ctx.fig(4, "HOW EACH OPPONENT CHOOSES · engine.js")}
<div class="pw" id="s08-pw">${ctx.plate("search")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const blunder = k.word(seg, "blunder") - 0.1;
    k.drawPlate(svg, S, T, { acc: blunder, lbl: 0.45, mainSpread: 0.06, detSpread: 0.08 });
    tl.fromTo(el.querySelector("#s08-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const one = k.word(seg, "one"), four = k.word(seg, "four");
    const at = { t1: one - 0.2, t2: one + 0.12, t3: four - 0.12, t4: four + 0.2, pos: k.word(seg, "deep") + 0.05, noise: k.word(seg, "noise") - 0.15, 180: blunder + 0.3 };
    const counts = { t1: 30, t2: 651, t3: 4216, t4: 40579 };
    for (const key of Object.keys(at)) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle"));
      if (strokes.length) k.draw(strokes, at[key], 0.55, 0.35, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at[key] + (strokes.length ? 0.3 : 0));
      if (counts[key]) k.counter(at[key] + 0.2, "POSITIONS", counts[key], 0.35);
    }
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("four") + 0.25, vol: 0.14 }, { name: "pencil", at: ctx.word("noise") - 0.1, vol: 0.1 }];
  },
};
