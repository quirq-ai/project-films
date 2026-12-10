// 05 · The snapshot decides. The whitepaper's worked ticket (lib/whitepaper.ts:116-119),
// drawn as a plate and labelled illustrative: the agent works between two snapshots, S0 on
// "Snapshots" and S1 on "bracket"; the definition of done is read from S1 on "checks"; the
// agent's own "I am done" is struck on "never"; the weights land on "weights" and V = 0.8 on
// "completion" (0.5 + 0.3 + 0 over 1.0: two checks pass, the article link fails).

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "05",
  css: KEYED_CSS("s05", ["report", "v"]) + `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(3, "THE SNAPSHOT DECIDES")}
<div class="pw" id="s05-pw">${ctx.plate("snapshot")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.7, mainSpread: 0.12, detSpread: 0.14, lblSpan: 0.6 });
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      s0: k.word(seg, "Snapshots") - 0.05,
      s1: k.word(seg, "bracket") - 0.1,
      checks: k.word(seg, "checks") - 0.15,
      report: k.word(seg, "never") - 0.1,
      w: k.word(seg, "weights") - 0.1,
      v: k.word(seg, "completion") - 0.2,
    };
    const spread = { s0: 0.3, s1: 0.3, checks: 0.9, report: 0, w: 0.2, v: 0.2 };
    for (const key of Object.keys(at)) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,line,circle,ellipse,rect,polyline,polygon"));
      if (strokes.length) k.draw(strokes, at[key], key === "checks" ? 0.5 : 0.6, spread[key], "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: Math.min(0.08, 1.0 / texts.length) }, at[key] + 0.2);
    }
  },
};
