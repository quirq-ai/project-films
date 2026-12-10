// 07 · Matching. The match plate (home-terminal.tsx, FACTS.md "Matching"): the three columns
// engrave first, then norm()'s rule and result arrive on "trimmed", the accepts Map's real rows
// and its count on "sixty" (the HUD turns to ACCEPTED · FORMS 60), the not-found branch on
// "miss", run(id) struck on "nothing", and the suggestion and how it is picked on "suggests".

import { KEYED_CSS, plateBox } from "./_kit.mjs";

const PL = plateBox(150);

export default {
  id: "07",
  css: `${KEYED_CSS("s07")}
#s07 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(4, "MATCHING · home-terminal.tsx")}
<div class="pw" id="s07-pw">${ctx.plate("match")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const acc = k.word(seg, "suggests") - 0.1;
    k.drawPlate(svg, S, T, { acc, lbl: 0.5, mainSpread: 0.14, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s07-pw"), { scale: 1.025, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const sixty = k.word(seg, "sixty");
    const at = {
      1: k.word(seg, "trimmed") - 0.15,
      2: sixty - 0.3,
      "2a": sixty + 0.25,
      3: k.word(seg, "miss") - 0.15,
      4: k.word(seg, "nothing") - 0.1,
      acc,
    };
    for (const key of ["1", "2", "2a", "3", "4", "acc"]) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,line,circle,rect"));
      k.draw(strokes, at[key], key === "2a" ? 0.5 : 0.55, key === "2" ? 0.5 : 0.25, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: key === "2" ? 0.04 : 0.08 }, at[key] + 0.12);
    }
    k.counter(sixty - 0.02, "ACCEPTED · FORMS", 0, 0.01);
    k.counter(sixty, "ACCEPTED · FORMS", 60, 0.8);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("sixty"), vol: 0.2 }];
  },
};
