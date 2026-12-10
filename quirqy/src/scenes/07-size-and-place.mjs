// 07 · Size and place. The layout plate engraves what decides an enclosure's size and place,
// on a worked example computed with the clone's own molecule-layout.js (a folder with four
// files and a three-file sub-folder): children packed onto balanced shelves on "shelves", the
// drop to the next tier on "tier", the tightest round shell on "shell" (the accent), and the
// sibling spacing on "around". Every number is in FACTS.md.

import { PL, KEYED_CSS } from "./_kit.mjs";

// the plate sits 14 px higher than the shared placement so its lowest circle clears y 880
const Y0 = PL.y - 14;

export default {
  id: "07",
  css: KEYED_CSS("s07") + `
#s07 .pw { position: absolute; left: ${PL.x}px; top: ${Y0}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "WHAT DECIDES AN ENCLOSURE'S SIZE AND PLACE")}
<div class="pw" id="s07-pw">${ctx.plate("layout")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s07-pw"), { scale: 1.03, transformOrigin: "40% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.25, detSpread: 0.3 });
    const key = (name, t, dur = 0.6) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, 0.2, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, t + 0.25);
    };
    key("shelf", W("shelves") - 0.2, 0.7);
    key("tier", W("tier") - 0.1);
    key("shell", W("shell") - 0.15, 0.8);
    key("sib", W("around") - 0.3, 0.6);
  },
};
