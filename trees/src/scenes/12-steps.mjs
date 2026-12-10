// 12 · Steps. The steps plate: how the page moves time (index.html:687 to :703). One day as a
// ruler; on "Watching" the half-hour steps it takes while you watch (at most 0.02 day); the
// year buttons' coarser steps draw with the plate; on "thousand-year" the 0.3-day steps (the
// accent) and on "million" the count, 1,216,667. Underneath, each step reads its date.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "12",
  css: KEYED_CSS("s12") + `
#s12 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }

`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "STEPPING THE YEARS")}
<div class="pw" id="s12-pw">${ctx.plate("steps")}</div>
${ctx.cap("s12c", { big: "7.2", unit: "HOURS A STEP", title: "A thousand years", line: "steps of 0.3 day; while you watch, half an hour" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s12-pw"), { scale: 1.025, transformOrigin: "55% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("thousand-year") - 0.2, accSpread: 0.5, lbl: 0.7, lblSpan: 1.4, mainSpread: 0.2, detSpread: 0.3 });
    k.capBlock("s12c", S);
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.2);
    };
    key("watch", W("Watching") + 0.05, 0.8);
    key("count", W("1.2") - 0.15, 0.4);
  },
};
