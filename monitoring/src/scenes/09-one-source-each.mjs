// 09 · One source each (night). The plate: README:120-133, "Nothing is restated here". The three
// columns fill as the narrator names them (state branches, config on main, the GitHub API);
// then every read comes back as one Signal (lib/signal.ts:14-32), drawn in the accent.

import { PL } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: var(--ink2); }
#s09 .plate-svg .K-sig { color: var(--link); }
#s09 .plate-svg .K-sig text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(5, "ONE SOURCE EACH")}
<div class="pw" id="s09-pw">${ctx.plate("sources")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.4, lblSpan: 1.0, mainSpread: 0.12, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "state") - 0.15,
      2: k.word(seg, "file") - 0.15,
      3: k.word(seg, "GitHub") - 0.15,
      sig: k.word(seg, "API.") + 0.45,
    };
    for (const key of Object.keys(at)) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,rect,circle")), at[key], 0.6, 0.2, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.05 }, at[key] + 0.15);
    }
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("API.") + 0.55, vol: 0.22 }];
  },
};
