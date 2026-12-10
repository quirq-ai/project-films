// 11 · Lit. The light plate: how a commit lights a file. The route (root, folder chain, file;
// molecule-activity.js) draws on "changes" with the file's touch count going up by one; the
// row of atoms that each touch makes brighter (molecule-scene.js) on "brighter"; and the one
// fixed curve, level = 1 - e^(-n/4), as the accent on "curve" (molecule-activity.js).

import { PL, KEYED_CSS } from "./_kit.mjs";

// the plate sits 16 px lower than the shared placement so its headings clear the fig line

export default {
  id: "11",
  css: KEYED_CSS("s11") + `
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y + 16}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "HOW A COMMIT IS LIT")}
<div class="pw" id="s11-pw">${ctx.plate("light")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s11-pw"), { scale: 1.03, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.25, detSpread: 0.3 });
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, t + 0.25);
    };
    key("route", W("changes") - 0.2, 0.7, 0.25);
    key("glow", W("glow") - 0.15, 0.6, 0.3);
    key("curve", W("curve") - 0.35, 0.75, 0.15);
  },
};
