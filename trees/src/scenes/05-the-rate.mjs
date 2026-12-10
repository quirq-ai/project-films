// 05 · The rate. The rate plate: the leaf's photosynthesis rate as the page computes it
// (index.html:586 to :594), A = P(I) × f(CO₂) × f(T) × w. The light curve draws first and its
// ceiling (14) is the accent on "levels"; then each scaling factor on its word: CO₂,
// temperature, water. The GPP row (A × leaf area into grams of carbon) settles with the labels.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "05",
  css: KEYED_CSS("s05") + `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }

`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE RATE")}
<div class="pw" id="s05-pw">${ctx.plate("rate")}</div>
${ctx.cap("s05c", { big: "14", unit: "AT MOST", title: "The rate", line: "micromoles of CO₂ a second per m² of leaf: the light curve's ceiling" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.025, transformOrigin: "55% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("levels") - 0.2, accSpread: 0.5, lbl: 0.9, mainSpread: 0.14, detSpread: 0.2 });
    k.capBlock("s05c", S);
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.25);
    };
    key("co2", W("CO₂") - 0.2);
    key("temp", W("temperature") - 0.2);
    key("water", W("water") - 0.2);
  },
};
