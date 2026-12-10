// 10 · By hand (night). The figure plate: the house figure pattern as a diagram. The frame,
// the title and the body (a schematic in the three line weights, control, data and state)
// engrave first; the label draws on "label", the status pill in the accent on "status", and
// the caption, the takeaway rather than a label, on "caption".

import { PL } from "./_mount.mjs";

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K { color: var(--ink); }
#s10 .plate-svg .K text { fill: var(--ink2); }
#s10 .plate-svg .K-2 { color: var(--link); }
#s10 .plate-svg .K-2 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(6, "A FIGURE, BY HAND")}
<div class="pw" id="s10-pw">${ctx.plate("figure")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.2, mainSpread: 0.2, detSpread: 0.2 });
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "45% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "label") - 0.2,
      2: k.word(seg, "status") - 0.15,
      3: k.word(seg, "caption") - 0.15,
    };
    for (const n of [1, 2, 3]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,line")), at[n], 0.6, 0.15, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at[n] + 0.3);
    }
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("status") + 0.1, vol: 0.2 }];
  },
};
