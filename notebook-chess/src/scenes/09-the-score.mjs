// 09 · The score. The values as bars over the app's own pieces, the knight's table beside them
// (engine.js:451-471, 521-541). The pawn's 100 and the queen's 900 are underlined on their
// words; the table's numbers write in on "table"; on "good squares" the accent rings the four
// centre squares (+20) and a corner (-50).

import { plateCss } from "./_nc.mjs";

export default {
  id: "09",
  css: plateCss("09"),
  html(ctx) {
    return `${ctx.fig(5, "HOW IT SCORES A POSITION · engine.js")}
<div class="pw" id="s09-pw">${ctx.plate("score")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: k.word(seg, "good") - 0.1, lbl: 0.9, mainSpread: 0.16, detSpread: 0.18 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = { p: k.word(seg, "pawn") - 0.05, q: k.word(seg, "queen") - 0.05, t: k.word(seg, "table") - 0.15 };
    for (const key of Object.keys(at)) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle"));
      if (strokes.length) k.draw(strokes, at[key], 0.45, 0.15, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.012 }, at[key]);
    }
  },
};
