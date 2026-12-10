// 11 · One of ten topics (night). The topics plate draws on: ten drawers, the fixed list in the
// prompt. On "one" the solar-claude folder goes into Simulation & Science; on "rules" the
// bracketed tie-breaks appear, quoted from the guide; on "sandboxes" (the accent) a sandbox or
// VM goes into Infrastructure (research/generate.mjs:7-10, 120-131, 518; FACTS.md).

import { PL } from "./_mount.mjs";

export default {
  id: "11",
  css: `
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s11 .plate-svg .K { color: var(--ink); }
#s11 .plate-svg .K text { fill: var(--ink2); }
#s11 .plate-svg .K-3 { color: var(--link); }
#s11 .plate-svg .K-3 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(7, "HOW A TOPIC IS PICKED · research/generate.mjs")}
<div class="pw" id="s11-pw">${ctx.plate("topics")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, Math.min(T, 3.0), { acc: false, lbl: 0.5, mainSpread: 0.12, detSpread: 0.15 });
    tl.fromTo(el.querySelector("#s11-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = { 1: k.word(seg, "one") - 0.1, 2: k.word(seg, "rules") - 0.15, 3: k.word(seg, "sandboxes") - 0.15 };
    for (const n of [1, 2, 3]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,rect,line,circle"));
      if (strokes.length) k.draw(strokes, at[n], 0.55, 0.2, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, at[n] + 0.15);
    }
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("one") - 0.05, vol: 0.12 }, { name: "seal", at: ctx.word("sandboxes"), vol: 0.14 }];
  },
};
