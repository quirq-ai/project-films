// 07 · A disk in balance (night). The disk plate engraves itself while the narrator names a
// galaxy's parts: the disk and core first, the arms on "arms", the circular speed curve on
// "fast", and the accent (one star's circle, its velocity and its point on the curve) on
// "circle". Every number on the plate is in FACTS.md (sim.ts:192 to :209).

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "07",
  css: KEYED_CSS("s07") + `
#s07 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s07 .cap { width: 560px; }
#s07 .cap-unit { white-space: nowrap; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "A DISK IN BALANCE")}
<div class="pw" id="s07-pw">${ctx.plate("disk")}</div>
${ctx.cap("s07c", { big: "±6%", unit: "OF CIRCULAR SPEED", title: "A disk in balance", line: "each star set in orbit round its core" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s07-pw"), { scale: 1.03, transformOrigin: "45% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("circle") - 0.12, lbl: 1.2, mainSpread: 0.22, detSpread: 0.3 });
    k.capBlock("s07c", S);
    const key = (name, t, dur = 0.6) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, 0.2, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, t + 0.25);
    };
    key("arms", W("arms") - 0.15);
    key("graph", W("fast") - 0.2, 0.7);
    key("bands", W("fast") + 0.25, 0.5);
    key("v", W("circle") + 0.35);
  },
};
