// 12 · Small (night, the predawn build). The architecture plate engraves: one Node process
// with its six files, the data volume, the container. Each part is named on its word:
// process, dependencies, build step, JSON, and on "atomically" the rename arrow lands in
// the accent; on "Docker" the container's tag draws on.

import { PL } from "./_mount.mjs";

export default {
  id: "12",
  css: `
#s12 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s12 .plate-svg .K { color: var(--ink); }
#s12 .plate-svg .K text { fill: var(--ink); }
#s12 .plate-svg .K-atomic text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(8, "THE WHOLE THING")}
<div class="pw" id="s12-pw">${ctx.plate("small")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const atom = k.word(seg, "atomically");
    k.drawPlate(svg, S, T, { acc: atom - 0.05, lbl: 1.0, mainSpread: 0.16, detSpread: 0.2 });
    tl.fromTo(el.querySelector("#s12-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const keys = [["process", "process", -0.1], ["deps", "dependencies", -0.1], ["build", "build", -0.1], ["json", "JSON", -0.1], ["atomic", "atomically", 0.15], ["docker", "Docker", -0.15]];
    for (const [g0, w, off] of keys) {
      const g = svg.querySelector(".K-" + g0);
      if (!g) continue;
      const t = k.word(seg, w) + off;
      k.draw(Array.from(g.querySelectorAll("path,rect")), t, 0.6, 0.2, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.08 }, t + 0.1);
    }
  },
};
