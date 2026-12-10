// 06 · Reuse first. The reuse plate (CONTRIBUTING.md:112-117): a staircase read top to
// bottom, the order to try before opening anything. Each step draws on as the narrator names
// it; after the line, two accent pins mark where the followed channel sits on it: the tanker
// channel was a new deliverable (step 4) and its build a sub-channel (step 3).

import { PL } from "./_mount.mjs";

export default {
  id: "06",
  css: `
#s06 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s06 .plate-svg .K { color: var(--ink); }
#s06 .plate-svg .K text { fill: var(--ink2); }
#s06 .plate-svg .K-t { color: var(--link); }
#s06 .plate-svg .K-t text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(3, "REUSE FIRST · CONTRIBUTING.md")}
<div class="pw" id="s06-pw">${ctx.plate("reuse")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, Math.min(T, 3.0), { acc: false, lbl: 0.6, mainSpread: 0.12, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s06-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "reply") - 0.15,
      2: k.word(seg, "extend") - 0.15,
      3: k.word(seg, "sub-channel") - 0.15,
      4: k.word(seg, "new") - 0.15,
      t: seg.voStart + seg.vo.duration + 0.25,
    };
    for (const n of Object.keys(at)) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect")), at[n], 0.6, 0.2, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at[n] + 0.2);
    }
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.seg.voStart + ctx.seg.vo.duration + 0.3, vol: 0.18 }];
  },
};
