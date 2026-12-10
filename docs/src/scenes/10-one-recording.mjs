// 10 · One recording. The journey plate (journey.tsx, try-first-build.mdx, first-build.json;
// FACTS.md "Journeys"): the three columns engrave first, then the five steps point into the one
// recording on "point", the 1.5 s cap crosses the test step's waits on "wait", and on
// "forty-one" each wait is drawn as replayed with the totals, 41.4 s recorded and 6.0 s
// replayed. The HUD shows TEST · SECONDS 41 on "forty-one" and counts down to 6 on "six".

import { KEYED_CSS, plateBox } from "./_kit.mjs";

const PL = plateBox(120);

export default {
  id: "10",
  css: `${KEYED_CSS("s10")}
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(6, "ONE RECORDING · journey.tsx")}
<div class="pw" id="s10-pw">${ctx.plate("journey")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const f41 = k.word(seg, "forty-one");
    k.drawPlate(svg, S, T, { acc: f41 + 0.4, lbl: 0.5, mainSpread: 0.14, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.025, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = { 1: k.word(seg, "point") - 0.15, 2: k.word(seg, "wait") - 0.15, acc: f41 - 0.1 };
    for (const key of ["1", "2", "acc"]) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,line,circle,rect"));
      k.draw(strokes, at[key], 0.5, key === "1" ? 0.5 : 0.35, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.25 }, at[key] + 0.15);
    }
    k.counter(f41, "TEST · SECONDS", 41, 0.01);
    k.counter(k.word(seg, "six"), "TEST · SECONDS", 6, 0.9);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("six"), vol: 0.2 }];
  },
};
