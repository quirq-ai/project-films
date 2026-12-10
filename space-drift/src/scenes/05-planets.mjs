// 05 · Planets. The planets plate: our scratch folder's tree engraves first; the .git tags
// draw on "Git"; the six planets at their true relative radii on "planet" (each radius from
// its bytes on the day, public/bodies.js:12); the curve of that rule, with the six on it and
// the book-to-wiki comparison, on "logarithm". Every number is in FACTS.md.

import { PL } from "./_mount.mjs";
import { KEYED_CSS } from "./_kit.mjs";

export default {
  id: "05",
  css: KEYED_CSS("s05") + `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .plate-svg .K text { fill: var(--ink2); }
#s05 .plate-svg .K-curve text, #s05 .plate-svg .K-git text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(2, "REPOSITORIES BECOME PLANETS")}
<div class="pw" id="s05-pw">${ctx.plate("planets")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.16, detSpread: 0.2 });
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, t + 0.25);
    };
    key("git", k.word(seg, "Git") - 0.12, 0.45, 0.5);
    key("planets", k.word(seg, "planet") - 0.3, 0.8, 0.6);
    key("globes", k.word(seg, "planet") + 0.3, 0.6, 0.5);
    key("curve", k.word(seg, "logarithm") - 0.25, 0.9, 0.5);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("planet") - 0.2, vol: 0.14 }];
  },
};
