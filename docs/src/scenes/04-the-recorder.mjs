// 04 · The recorder. The recorder plate (scripts/videos/recorder.py and its specs, FACTS.md
// "The recorder"): the three stations engrave first, then the parts arrive as the narrator names
// them: the spec's steps on "recorded", the real terminal on "real", the throwaway home and the
// dropped variables on "throwaway", the recording's events on "keeping", and every dt with its
// time line on "timing".

import { KEYED_CSS, plateBox } from "./_kit.mjs";

const PL = plateBox(120);

export default {
  id: "04",
  css: `${KEYED_CSS("s04")}
#s04 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(1, "RECORDING A RUN · recorder.py")}
<div class="pw" id="s04-pw">${ctx.plate("recorder")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const acc = k.word(seg, "timing") - 0.1;
    k.drawPlate(svg, S, T, { acc, lbl: 0.5, mainSpread: 0.14, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s04-pw"), { scale: 1.025, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "recorded") - 0.15,
      2: k.word(seg, "real") - 0.15,
      3: k.word(seg, "throwaway") - 0.15,
      4: k.word(seg, "keeping") - 0.1,
      acc,
    };
    for (const key of ["1", "2", "3", "4", "acc"]) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,line,circle,rect"));
      k.draw(strokes, at[key], 0.6, key === "4" ? 0.6 : 0.3, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: key === "4" || key === "acc" ? 0.1 : 0.05 }, at[key] + 0.15);
    }
  },
};
