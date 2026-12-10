// 06 · A visible shape. The height plate: one section as an isometric block at its starting
// height, after a commit that adds lines and after one that removes them. The blocks engrave
// first; the hatched growth draws on "Added", the dashed loss on "removed"; the height
// dimension (the accent) lands on "much"; the note "how much changed, not how good it is"
// arrives as that sentence starts ("shows"), so it stays up long enough to read. The rule
// is the app's guide ("Reading the factory", 02); the heights are drawn, not measured.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "06",
  css: KEYED_CSS("s06") + `
#s06 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s06 .plate-svg .K-add, #s06 .plate-svg .K-rem { color: var(--link); }
#s06 .plate-svg .K-add text, #s06 .plate-svg .K-rem text { fill: var(--link); }
#s06 .plate-svg .K-not text { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(5, "A VISIBLE SHAPE")}
<div class="pw" id="s06-pw">${ctx.plate("height")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const SH = "path,line,circle,rect,ellipse,polyline";
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: k.word(seg, "much") - 0.1, lbl: 1.0, mainSpread: 0.16, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s06-pw"), { scale: 1.02, transformOrigin: "50% 55%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = { add: k.word(seg, "Added") - 0.1, rem: k.word(seg, "removed") - 0.1, not: k.word(seg, "shows") - 0.1 };
    for (const key of ["add", "rem", "not"]) {
      const g = svg.querySelector(".K-" + key);
      k.draw(Array.from(g.querySelectorAll(SH)), at[key], 0.7, 0.2, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.08 }, at[key] + 0.3);
    }
  },
};
