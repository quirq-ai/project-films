// 11 · Writers on time (night). The plate: the nine scheduled writers with how often they run
// and their windows (config/freshness.ts:22-103), and the rule Health judges each by
// (lib/model/freshness.ts:8-39). The newest finished run lights on "newest"; green on
// "success", red on "failure", and stale, in the accent, on "silence".

import { PL } from "./_mount.mjs";

export default {
  id: "11",
  css: `
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s11 .plate-svg .K { color: var(--ink); }
#s11 .plate-svg .K text { fill: var(--ink2); }
#s11 .plate-svg .K-stale { color: var(--link); }
#s11 .plate-svg .K-stale text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(7, "WRITERS ON TIME")}
<div class="pw" id="s11-pw">${ctx.plate("fresh")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, lblSpan: 1.4, mainSpread: 0.14, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s11-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      run: k.word(seg, "newest") - 0.1,
      green: k.word(seg, "success") - 0.05,
      red: k.word(seg, "failure") - 0.1,
      stale: k.word(seg, "silence") - 0.1,
    };
    for (const key of Object.keys(at)) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,rect,circle")), at[key], 0.55, 0.12, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.05 }, at[key] + 0.2);
    }
  },
};
