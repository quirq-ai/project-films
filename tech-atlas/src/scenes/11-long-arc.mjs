// 11 · The long arc. The longarc plate: the timeline's order (TimelineView.tsx:39, year then
// impact; same domain and year stack 7 px apart, higher impact first; one lane per domain;
// the replay steps through 128 distinct years, one every 320 ms) on "orders"; the bent scale
// of src/lib/time.ts (yearPosition: nine segments, the first logarithmic, each segment's
// share of the width) on "bends"; the accent brackets 3,290,000 years of deep time (0.12 of
// the width) on "three" and the 50 years from 1950 to 2000 (also 0.12) on "1950". The axis,
// the ten eras laid on it and their counts draw first.

import { PL } from "./_kit.mjs";

export default {
  id: "11",
  css: `
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s11 .plate-svg .K { color: var(--ink); }
#s11 .plate-svg .K-deep, #s11 .plate-svg .K-late { color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE LONG ARC: ORDER AND SCALE")}
<div class="pw" id="s11-pw">${ctx.plate("longarc")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s11-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.rise(el.querySelector(".fig"), S + 0.1, { y: 8, dur: 0.5 });
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, lblSpan: 1.4, mainSpread: 0.1, detSpread: 0.15 });
    const key = (name, t, dur = 0.6, spread = 0.3) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: Math.min(0.05, 0.7 / tx.length) }, t + 0.15);
    };
    key("order", W("orders") - 0.2, 0.6, 0.8);
    key("bend", W("bends:") - 0.3, 0.5, 0.6);
    key("deep", W("three") - 0.2, 0.5, 0.2);
    key("late", W("1950") - 0.2, 0.6, 0.3);
  },
};
