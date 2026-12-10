// 04 · Files to sections. The sections plate: the table engraves, the underline under
// SUGGESTS lands on "suggest", then each row (a real xo-space path, the kind its name
// suggests, the section it becomes, its file count on main) draws on as the narrator names
// the kind. The HUD counts the sections as they arrive, 1 to 8.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "04",
  css: KEYED_CSS("s04") + `
#s04 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s04 .plate-svg .K .serif-i { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(3, "FILES TO SECTIONS")}
<div class="pw" id="s04-pw">${ctx.plate("sections")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const KINDS = ["interface", "API", "core", "data", "tests", "infrastructure", "docs", "assets"];
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: k.word(seg, "suggest") - 0.1, lbl: 0.9, mainSpread: 0.1, detSpread: 0.1 });
    tl.fromTo(el.querySelector("#s04-pw"), { scale: 1.015, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    KINDS.forEach((w, i) => {
      const g = svg.querySelector(".K-" + (i + 1));
      const t = k.word(seg, w) - 0.12;
      k.draw(Array.from(g.querySelectorAll("path")), t, 0.45, 0.06, "power2.out");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0, x: -6 }, { opacity: 1, x: 0, duration: 0.35, ease: "power2.out", stagger: 0.05 }, t);
      k.counter(t + 0.1, "SECTIONS", i + 1, 0.25);
    });
  },
};
