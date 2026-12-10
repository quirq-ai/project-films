// 11 · The grid (night). The grid plate: the double slit bench as the code lays it out, 720 by
// 600 cells of 0.0625 nm with a 40 cell absorbing border, source at column 56, wall at 230,
// screen at 678 (double-slit.js:9, :11). On "720" the dimensions; on "grid" one cell and its
// five-point stencil (wave2d.js:36); on "thirty" the staggered leapfrog, real part at whole
// steps and imaginary part at half steps, dt = 0.4 (wave2d.js:5 to :7, :41 to :47); the accent
// hops on "leapfrog". 30 steps a frame (double-slit.js:438).

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "11",
  css: KEYED_CSS("s11") + `
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s11 .cap { width: 450px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE GRID")}
<div class="pw" id="s11-pw">${ctx.plate("grid")}</div>
${ctx.cap("s11c", { big: "30", unit: "steps a frame", title: "The grid", line: "720 by 600 cells, each 0.0625 nm" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s11-pw"), { scale: 1.025, transformOrigin: "45% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("leapfrog") - 0.05, accSpread: 0.7, lbl: 1.0, mainSpread: 0.14, detSpread: 0.16 });
    k.capBlock("s11c", S);
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.25);
    };
    key("dims", W("720") - 0.25, 0.6, 0.3);
    key("cell", W("grid") - 0.3, 0.6, 0.5);
    key("steps", W("thirty") - 0.25, 0.5, 0.4);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.12 }];
  },
};
