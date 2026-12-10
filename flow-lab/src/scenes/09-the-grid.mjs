// 09 · The grid (night). The grid plate: the 1.9 by 1 box with all 152 by 80 cells (fluid.ts:14
// to :15), the cylinder as its staircase of 220 whole cells (fluid.ts:155 to :159), and one
// cell lifted into an inset (h = 1/80). The column count draws on "152", the row count on
// "80", the centre dots (p) on "pressure", the face arrows (u, v) on "velocity": a staggered
// grid (fluid.ts:7). No camera drift here: the cell pitch sits on whole screen pixels.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "09",
  css: KEYED_CSS("s09") + `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .cap { width: 600px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE GRID")}
<div class="pw" id="s09-pw">${ctx.plate("grid")}</div>
${ctx.cap("s09c", { big: "152 × 80", unit: "CELLS", title: "The grid", line: "pressure in the middle, velocity on the faces" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    k.drawPlate(svg, S, T, { acc: W("velocity"), lbl: 1.2, mainSpread: 0.14, detSpread: 0.2 });
    k.capBlock("s09c", S);
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.25);
    };
    key("cols", W("152") - 0.2, 0.7);
    key("rows", W("80") - 0.2, 0.6);
    key("pc", W("pressure") - 0.15, 0.45, 0.2);
    key("faces", W("velocity") - 0.1, 0.5, 0.35);
  },
};
