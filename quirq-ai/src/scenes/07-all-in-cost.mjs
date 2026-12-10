// 07 · All-in cost. The whitepaper's worked ticket priced all-in (lib/whitepaper.ts:121-127),
// drawn as a plate and labelled illustrative. The six cost terms engrave as the narrator names
// them (tokens, compute, calls, storage, environment, human time); the sum C = $0.128 lands
// after "time"; Q = 4.00 (budget $4.00, every check passed) on "Divide"; and cost per quirq,
// 0.128 / 4.00 = 0.032, in the accent on "cost per quirq".

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "07",
  css: KEYED_CSS("s07", ["cpq"]) + `
#s07 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(5, "ALL-IN COST")}
<div class="pw" id="s07-pw">${ctx.plate("cost")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, mainSpread: 0.1, detSpread: 0.12, lblSpan: 0.5 });
    tl.fromTo(el.querySelector("#s07-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "tokens") - 0.12,
      2: k.word(seg, "compute") - 0.12,
      3: k.word(seg, "calls") - 0.12,
      4: k.word(seg, "storage") - 0.12,
      5: k.word(seg, "environment") - 0.12,
      6: k.word(seg, "human") - 0.12,
      sum: k.word(seg, "time") + 0.3,
      q: k.word(seg, "Divide") - 0.1,
      cpq: k.word(seg, "cost", 1) - 0.1,
    };
    for (const key of Object.keys(at)) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,line,circle,ellipse,rect,polyline,polygon"));
      if (strokes.length) k.draw(strokes, at[key], 0.5, 0.25, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.06 }, at[key] + 0.15);
    }
  },
};
