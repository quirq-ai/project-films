// 06 · A note becomes a place (paper, plate "place"). The A string to scale, nut to bridge,
// from Rosin's own code: the B from the chart, 11% of the way, is marked as the plate opens;
// a stop for every half step at 1 - 2^(-steps/12) on "half step", the 6% on "six percent";
// the seven first-position fingers on "seven"; third position's three on "three"; fifth to
// seventh just after. The string, the rule and the table of string costs engrave first.

import { KEYED_CSS, PL } from "./_kit.mjs";

export default {
  id: "06",
  css: KEYED_CSS("s06") + `
#s06 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s06 .plate-svg .K { color: var(--ink); }
#s06 .plate-svg .K text { fill: var(--ink2); }
#s06 .plate-svg .K-b { color: var(--link); }
#s06 .plate-svg .K-b text { fill: var(--link); }
#s06 .plate-svg .K-high { color: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "A NOTE BECOMES A PLACE")}
<div class="pw" id="s06-pw">${ctx.plate("place")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s06-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.fade(el.querySelector(".fig"), S + 0.2, 0.5);
    k.drawPlate(svg, S, 2.0, { acc: false, lbl: 0.2, lblSpan: 0.8, mainSpread: 0.2, detSpread: 0.3 });
    const strokes = (g) => Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
    const key = (name, t, dur = 0.7) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(strokes(g), t, dur, 0.3, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: Math.min(0.06, 0.6 / tx.length) }, t + 0.15);
    };
    key("b", S + 0.7, 0.6);
    key("step", W("half") - 0.2, 1.1);
    key("first", W("seven") - 0.2, 0.8);
    key("third", W("three") - 0.2, 0.6);
    key("high", W("third") + 0.45, 0.6);
  },
};
