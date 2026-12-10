// 11 · The wicket (night). The wicket to scale, seen from the bowler: three stumps of 0.65 kg and
// two bails of 0.012 kg, each its own RigidBody3D (wicket.gd:8, :9, :31 to :57). On "shifts" a
// 3x detail moves one bail 3 cm; on "breaks" the rule (a bail moves more than 0.03 m or turns
// about 20 deg, or a stump leans about 10 deg, wicket.gd:124 to :135), and the verdict.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "11",
  css: KEYED_CSS("s11") + `
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s11 .cap { width: 560px; }
#s11 .cap-unit { white-space: nowrap; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE WICKET · RIGID BODIES")}
<div class="pw" id="s11-pw">${ctx.plate("wicket")}</div>
${ctx.cap("s11c", { big: "5", unit: "RIGID BODIES", title: "Three stumps, two bails", line: "each with its own mass: 0.65 kg and 0.012 kg" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s11-pw"), { scale: 1.03, transformOrigin: "45% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.14, detSpread: 0.2 });
    k.capBlock("s11c", S + 0.6);
    const key = (name, t, dur = 0.6) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, 0.2, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, t + 0.25);
    };
    key("stumps", W("Stumps") + 0.35);
    key("bails", W("bails") + 0.25);
    key("shift", W("shifts") - 0.15);
    key("rule", W("breaks") - 0.2);
    key("verdict", W("wicket") - 0.05, 0.5);
  },
};
