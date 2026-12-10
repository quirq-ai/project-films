// 09 · One preview, one run (plate). From Review to the process (src/lib/boundary.ts,
// src/lib/runner.ts). The stations and the limits engrave first; loopback draws on
// "machine" (the HUD badge glows with it), the used-once stamp on "once", the confirmed
// arrow and the argument list on "program", and the accent, no shell, on "shell".

import { PL } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: var(--ink2); }
#s09 .plate-svg .K-2, #s09 .plate-svg .K-4 { color: var(--link); }
#s09 .plate-svg .K-2 text, #s09 .plate-svg .K-4 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(5, "ONE PREVIEW, ONE RUN")}
<div class="pw" id="s09-pw">${ctx.plate("run")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S - 0.45, T + 0.45, { // starts under the cut, so the sheet is never blank
       acc: false, lbl: 0.9, mainSpread: 0.1, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "machine") - 0.3,
      2: k.word(seg, "once") - 0.15,
      3: k.word(seg, "program") - 0.15,
      4: k.word(seg, "shell") - 0.2,
    };
    for (const n of [1, 2, 3, 4]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect"));
      k.draw(strokes, at[n], 0.6, 0.15, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at[n] + 0.2);
    }
    k.pulseMeter(k.word(seg, "machine") - 0.1, 2.4);
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("once") - 0.05, vol: 0.24 },
      { name: "seal", at: ctx.word("shell") - 0.1, vol: 0.2 },
    ];
  },
};
