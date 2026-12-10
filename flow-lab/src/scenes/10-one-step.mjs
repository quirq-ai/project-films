// 10 · One step (night). The step plate: the app's own equation on top, its terms bracketed
// to three panels in the order the code runs them (fluid.ts:127 to :146): carry
// (semi-Lagrangian: look back by dt u, blend the 4 nearest, :114 to :126), smooth (explicit
// diffusion, a = ν dt / h² at most 0.22, :96 to :113), correct (the pressure projection,
// next plate); the dt rule under them (:129). Panels land on "carries", "smooth" and
// "corrects"; the balanced out-arrows (the accent) on "volume". Cap: 2 steps a 60 Hz frame
// at the defaults (measured, FACTS.md).

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "10",
  css: KEYED_CSS("s10") + `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .cap { width: 430px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "ONE STEP")}
<div class="pw" id="s10-pw">${ctx.plate("step")}</div>
${ctx.cap("s10c", { big: "2", unit: "STEPS A FRAME", title: "One step", line: "carry, smooth, correct" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "55% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("volume") - 0.15, accSpread: 0.3, lbl: 0.9, mainSpread: 0.12, detSpread: 0.16 });
    k.capBlock("s10c", S);
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.25);
    };
    key("u1", W("carries") - 0.2, 0.4);
    key("carry", W("carries") - 0.05, 0.7, 0.5);
    key("u2", W("viscosity") - 0.1, 0.4);
    key("smooth", W("smooth") - 0.2, 0.6, 0.4);
    key("u3", W("corrects") - 0.25, 0.4, 0.2);
    key("correct", W("corrects") - 0.1, 0.55, 0.2);
  },
};
