// 10 · Generated (night). The build plate (assets/plates/src/built.mjs): the two installed
// Astryx packages, the generator script and what it writes engrave first; then the four
// hand-written items on "four" (HAND-WRITTEN counts to 4), the script ringed in the accent on
// "script", its reads on "reads", its writes on "generates", and the build into public/r/,
// served at the homepage, on "rest".

import { PL } from "./_mount.mjs";

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K { color: var(--ink); }
#s10 .plate-svg .K text { fill: var(--ink2); }
#s10 .plate-svg .K-2 { color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(6, "HOW THE REGISTRY IS MADE")}
<div class="pw" id="s10-pw">${ctx.plate("built")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.8, mainSpread: 0.1, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "four") - 0.1,
      2: k.word(seg, "script") - 0.1,
      3: k.word(seg, "reads") - 0.1,
      4: k.word(seg, "generates") - 0.1,
      5: k.word(seg, "rest") - 0.15,
    };
    for (const n of [1, 2, 3, 4, 5]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse"));
      if (strokes.length) k.draw(strokes, at[n], 0.6, n === 4 ? 0.3 : 0.15, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, at[n] + 0.2);
    }
    k.counter(S, "HAND-WRITTEN", 0, 0.01);
    k.counter(at[1] + 0.2, "HAND-WRITTEN", 4, 0.9);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("four") + 0.3, vol: 0.18 },
      { name: "seal", at: ctx.word("script") - 0.05, vol: 0.22 },
    ];
  },
};
