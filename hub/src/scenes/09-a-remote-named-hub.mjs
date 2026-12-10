// 09 · A remote named hub (FIG. 5, night). The remote plate: a working copy, plain git and the
// hub engrave first; then, keyed on the words: git-remote-hub and the sizes it moves objects in
// (K-2, "helper"), the remote named hub from the copy through git and the helper to the hub
// (K-5, the accent, "hub") and origin left for GitHub (K-3, "origin").

import { PL } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: var(--ink2); }
#s09 .plate-svg .K-5 { color: var(--link); }
#s09 .plate-svg .K-5 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(5, "A REMOTE NAMED HUB")}
<div class="pw" id="s09-pw">${ctx.plate("remote")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.12, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      2: k.word(seg, "helper") - 0.15,
      5: k.word(seg, "hub") - 0.2,
      3: k.word(seg, "origin") - 0.1,
    };
    for (const n of [2, 5, 3]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse,polyline"));
      k.draw(strokes, at[n], n === 5 ? 0.8 : 0.6, n === 5 ? 0.35 : 0.15, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at[n] + 0.2);
    }
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("hub") + 0.2, vol: 0.2 }];
  },
};
