// 08 · Only the cores (night). The pull plate: the trio's three cores and a field of stars
// draw first; on "cores" one star's three pulls land (the accent); on "never" the star to
// star link is drawn and crossed out; on "fourteen" one square lights, 14,100 star and core
// pairs a step; on "eleven" the grid of every star pair draws round it, 783 squares of it.
// Numbers: sim.ts:226 to :230 and :508 to :531, arithmetic in FACTS.md.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "08",
  css: KEYED_CSS("s08") + `
#s08 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s08 .cap { width: 450px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "ONLY THE CORES PULL")}
<div class="pw" id="s08-pw">${ctx.plate("pull")}</div>
${ctx.cap("s08c", { big: "3", unit: "PULLS ON EACH STAR", title: "Only the cores", line: "the trio: 4,700 stars, 3 cores" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s08-pw"), { scale: 1.025, transformOrigin: "40% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("cores") - 0.1, lbl: 1.0, mainSpread: 0.16, detSpread: 0.22 });
    k.capBlock("s08c", S);
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.25);
    };
    key("never", W("never") - 0.15);
    key("one", W("fourteen") - 0.15, 0.45);
    key("gridbox", W("eleven") - 0.2, 0.7);
    key("grid", W("eleven") - 0.05, 0.9, 0.3);
  },
};
