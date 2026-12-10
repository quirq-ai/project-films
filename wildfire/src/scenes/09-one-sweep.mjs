// 09 · One sweep (night). The sweep plate: the landscape the model solves and a magnified
// patch around the ignition. The width lands on "264" (264 cells, 7.92 km) while the HUD
// counts the cells up to 47,520; the height on "180"; one 30 m cell on "thirty metres"; the
// ignition and its zoom on "One"; the 16-neighbour stencil on "Dijkstra"; then the real
// arrival minutes (read off the live app's readout) settle in the order the sweep settles
// them, earliest first, from "sweep" to "reach". src/field.js:4-6, src/fire.js:11-22, :24-68.

import { PL } from "./_kit.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x - 40}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K-w, #s09 .plate-svg .K-h, #s09 .plate-svg .K-cell { color: var(--ink2); }
#s09 .plate-svg .K-ig { color: var(--link); }
#s09 .plate-svg .K-st { color: var(--ink2); }
#s09 .plate-svg .K-b0 { color: var(--link); }
#s09 .plate-svg .K-b1, #s09 .plate-svg .K-b2, #s09 .plate-svg .K-b3, #s09 .plate-svg .K-b4, #s09 .plate-svg .K-b5 { color: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "ONE SWEEP · THE ARRIVAL MINUTES AROUND THE IGNITION, READ OFF THE LIVE APP")}
<div class="pw" id="s09-pw">${ctx.plate("sweep")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, mainSpread: 0.06, detSpread: 0.1 });
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      const st = Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
      if (st.length) k.draw(st, t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: Math.min(0.05, 0.5 / tx.length) }, t + 0.15);
    };
    key("w", W("264") - 0.15, 0.7);
    key("h", W("180") - 0.15, 0.7);
    key("cell", W("thirty") - 0.15, 0.5);
    key("ig", W("One") - 0.2, 0.7, 0.4);
    key("st", W("Dijkstra") - 0.15, 0.6, 0.6);
    key("b0", W("sweep") - 0.1, 0.4);
    key("b1", W("gives") - 0.05, 0.4);
    key("b2", W("each") + 0.05, 0.4);
    key("b3", W("earliest") - 0.05, 0.4);
    key("b4", W("minute") + 0.05, 0.4);
    key("b5", W("reach") - 0.1, 0.4);
    // the HUD counts the cells as the width and height are named
    k.counter(S + 0.02, "CELLS", 0, 0.1);
    k.counter(W("264") - 0.1, "CELLS", 47520, W("cells") - W("264") + 0.3);
  },
};
