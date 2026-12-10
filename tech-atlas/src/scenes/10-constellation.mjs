// 10 · The constellation. The constellation plate, from computePositions in
// src/components/GraphView.tsx (lines 63 to 128): the 13 domain seeds
// on a golden-angle spiral (seed i at angle i × 2.3999632297 - π/2, radius √((i + 1) / 13),
// on the live 1600 x 843 stage), one domain's real seeded starting places (communication,
// 14 nodes), and the forces of the 150 rounds: every pair pushes (1450 / d²), every visible
// link pulls toward 78 px ((d - 78) × 0.006), every node drifts toward its seed and the centre,
// and the forces cool. The seeds draw on "seeds", the angle on "golden-angle", the push on
// "pushes", the pull on "pulls".

import { PL } from "./_kit.mjs";

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K { color: var(--ink); }
#s10 .plate-svg .K-angle { color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE CONSTELLATION LAYOUT")}
<div class="pw" id="s10-pw">${ctx.plate("constellation")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "35% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.rise(el.querySelector(".fig"), S + 0.1, { y: 8, dur: 0.5 });
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, lblSpan: 1.4, mainSpread: 0.2, detSpread: 0.25 });
    const key = (name, t, dur = 0.6, spread = 0.3) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: Math.min(0.05, 0.7 / tx.length) }, t + 0.15);
    };
    key("seed", W("seeds") - 0.2, 0.5, 0.9);
    key("angle", W("golden-angle") - 0.15, 0.6, 0.3);
    key("push", W("pushes") - 0.2, 0.5, 0.3);
    key("pull", W("pulls") - 0.2, 0.6, 0.3);
  },
};
