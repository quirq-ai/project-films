// 11 · The biro. One real line of the board taken through the app's four steps (doodle.js:31-88,
// app.js:116-119): its points, nudged on "nudged", joined on "true", drawn twice on "twice";
// beside it the knight as data in its 100 box, drawn with piece 26's own seed; on "seed" that
// seed and its first nudges (computed with the app's doodle.js); on "same" two frames of the
// same piece, identical, with the accent's equals sign between them.

import { plateCss } from "./_nc.mjs";

export default {
  id: "11",
  css: plateCss("11"),
  html(ctx) {
    return `${ctx.fig(7, "HOW THE BIRO LOOK IS MADE · doodle.js")}
<div class="pw" id="s11-pw">${ctx.plate("biro")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const same = k.word(seg, "same") - 0.05;
    k.drawPlate(svg, S, T, { acc: same + 0.25, lbl: 0.5, mainSpread: 0.12, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s11-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      nudge: k.word(seg, "nudged") - 0.15,
      curve: k.word(seg, "true") - 0.1,
      twice: k.word(seg, "twice") - 0.2,
      seed: k.word(seg, "seed") - 0.15,
      same: same - 0.15,
    };
    for (const key of Object.keys(at)) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle"));
      if (strokes.length) k.draw(strokes, at[key], 0.6, 0.35, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.12 }, at[key] + (strokes.length ? 0.3 : 0));
    }
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("twice") - 0.15, vol: 0.12 }];
  },
};
