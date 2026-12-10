// 10 · Sugar to wood. The sugar plate: where the fixed carbon goes in the page's step
// (index.html:603 to :665). The reserve (starch) and the sugar coming in draw first; breathing
// on "Breathing", new leaves on "leaves", the surplus (the accent) on "surplus", the tree it
// builds on "wood" and its split (stem 42 %, branches 28 %, roots 30 %) on "roots".

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "10",
  css: KEYED_CSS("s10") + `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }

`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "SUGAR TO WOOD")}
<div class="pw" id="s10-pw">${ctx.plate("sugar")}</div>
${ctx.cap("s10c", { big: "70", unit: "% TO STEM AND BRANCHES", title: "Sugar to wood", line: "of all the surplus builds; the other 30 % is roots" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.025, transformOrigin: "55% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("surplus") - 0.15, accSpread: 0.5, lbl: 0.6, lblSpan: 1.0, mainSpread: 0.1, detSpread: 0.14 });
    k.capBlock("s10c", S);
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.2);
    };
    key("breath", W("Breathing") - 0.2, 0.5);
    key("leaves", W("leaves") - 0.2, 0.5);
    key("surp", W("surplus") - 0.1, 0.3);
    key("tree", W("wood") - 0.35, 0.7, 0.6);
    key("split", W("roots") - 0.2, 0.4, 0.3);
  },
};
