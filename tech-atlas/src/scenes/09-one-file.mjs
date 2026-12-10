// 09 · One file. The onefile plate: src/data/technologyGraph.ts (733 lines), its five exports
// bracketed at their real line ranges, and what each holds. The file and its labels draw on
// "TypeScript file"; the build (Vite, into the page's one script, index.js, 420 KB as served on
// 10 Dec 2026) on "compiled"; the 13 domains with their node counts on "thirteen"; the 10 eras
// end to end on "ten"; the six link kinds in use with their counts on "six" (a seventh type,
// depends-on, is declared in types.ts and never used).

import { PL } from "./_kit.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K-page { color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "ONE FILE")}
<div class="pw" id="s09-pw">${ctx.plate("onefile")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "40% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.rise(el.querySelector(".fig"), S + 0.1, { y: 8, dur: 0.5 });
    k.drawPlate(svg, S, T, { acc: false, lbl: W("TypeScript") - S - 0.2, lblSpan: 1.6, mainSpread: 0.12, detSpread: 0.2 });
    const key = (name, t, dur = 0.6, spread = 0.3) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: Math.min(0.05, 0.6 / tx.length) }, t + 0.15);
    };
    key("page", W("compiled") - 0.2, 0.5, 0.5);
    key("dom", W("thirteen") - 0.25, 0.5, 0.5);
    key("era", W("ten") - 0.2, 0.5, 0.4);
    key("kinds", W("six") - 0.2, 0.5, 0.4);
  },
};
