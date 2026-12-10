// 05 · Read, never start (plate). How a console's text is collected (src/lib/catalog.ts:45-73).
// The PATH column and the stations engrave first; the familiar route draws on "asked", its
// help reaches the console on "help", the other route on "Anything", the manual on "manual",
// and the accent, never started, on "never".

import { PL } from "./_mount.mjs";

export default {
  id: "05",
  css: `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .plate-svg .K { color: var(--ink); }
#s05 .plate-svg .K text { fill: var(--ink2); }
#s05 .plate-svg .K-5 { color: var(--link); }
#s05 .plate-svg .K-5 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(2, "READ, NEVER START")}
<div class="pw" id="s05-pw">${ctx.plate("read")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S - 0.45, T + 0.45, { // starts under the cut, so the sheet is never blank
       acc: false, lbl: 0.9, mainSpread: 0.1, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "asked") - 0.2,
      2: k.word(seg, "help") + 0.05,
      3: k.word(seg, "Anything") - 0.1,
      4: k.word(seg, "manual") - 0.1,
      5: k.word(seg, "never") - 0.15,
    };
    for (const n of [1, 2, 3, 4, 5]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect"));
      k.draw(strokes, at[n], 0.6, 0.15, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at[n] + 0.2);
    }
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("never") - 0.05, vol: 0.26 }];
  },
};
