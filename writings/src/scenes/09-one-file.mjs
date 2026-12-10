// 09 · One file (night). The onefile plate: the live what-is-quirq/index.html as one tall
// page (822,400 bytes, 29 figures) and the browser it opens in engrave first; the inline
// <style> draws on "style" and the two inline <script>s on "script"; then what the house rule
// leaves out is struck through, in the accent, on "fonts", "libraries" and "build".

import { PL } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: var(--ink2); }
#s09 .plate-svg .K .strike { color: var(--link); stroke-width: 3.4; }
`,
  html(ctx) {
    return `${ctx.fig(5, "ONE FILE")}
<div class="pw" id="s09-pw">${ctx.plate("onefile")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.0, mainSpread: 0.12, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "style") - 0.15,
      2: k.word(seg, "script") - 0.15,
      3: k.word(seg, "fonts") - 0.3,
      4: k.word(seg, "libraries") - 0.2,
      5: k.word(seg, "build") - 0.15,
    };
    for (const n of [1, 2, 3, 4, 5]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strike = Array.from(g.querySelectorAll(".strike"));
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line")).filter((x) => !x.classList.contains("strike"));
      k.draw(strokes, at[n], 0.6, 0.12, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at[n] + 0.2);
      if (strike.length) k.draw(strike, at[n] + 0.45, 0.35, 0, "power3.out");
    }
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("fonts") + 0.1, vol: 0.16 },
      { name: "pencil", at: ctx.word("libraries") + 0.2, vol: 0.16 },
      { name: "pencil", at: ctx.word("build") + 0.25, vol: 0.18 },
    ];
  },
};
