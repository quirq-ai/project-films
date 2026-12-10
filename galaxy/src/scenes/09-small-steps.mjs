// 09 · Small steps (night). The step plate: the pull against distance draws first; on
// "finite" the softened peak is marked (12 px); on "frame" the frame splits into four; on
// "four" the stepped orbit draws, step by step; on "velocity" the accent kicks (each step's
// velocity turned toward the core) and on "position" the moves. sim.ts:44, :524, :527 to
// :537.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "09",
  css: KEYED_CSS("s09") + `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .cap { width: 450px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "SMALL STEPS")}
<div class="pw" id="s09-pw">${ctx.plate("step")}</div>
${ctx.cap("s09c", { big: "4", unit: "SUBSTEPS AT MOST", title: "Small steps", line: "every frame, every star" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.025, transformOrigin: "55% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("velocity") - 0.1, accSpread: 0.6, lbl: 1.1, mainSpread: 0.12, detSpread: 0.16 });
    k.capBlock("s09c", S);
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.25);
    };
    key("peak", W("finite") - 0.2, 0.5);
    key("frame", W("frame") - 0.2, 0.6, 0.3);
    key("steps", W("four") - 0.1, 0.5, 1.0);
    key("guides", W("steps") + 0.2, 0.4, 0.4);
    key("vel", W("velocity") + 0.1);
    key("pos", W("position") - 0.15, 0.45);
  },
};
