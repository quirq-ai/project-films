// 10 · The whole hub (FIG. 6, night). The folder plate: the hub, one connection and the folder
// acme/ with docs, euler and site engrave first; then, keyed on the words: notes, made on the
// hub, cloned into the folder by itself (K-5, the accent, "arrive"), docs paused by a conflict
// (K-2, "conflict") and the other loops carrying on (K-3, "only").

import { PL } from "./_mount.mjs";

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K { color: var(--ink); }
#s10 .plate-svg .K text { fill: var(--ink2); }
#s10 .plate-svg .K-5 { color: var(--link); }
#s10 .plate-svg .K-5 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(6, "THE WHOLE HUB, ONE FOLDER")}
<div class="pw" id="s10-pw">${ctx.plate("folder")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.0, mainSpread: 0.16, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      5: k.word(seg, "arrive") - 0.25,
      2: k.word(seg, "conflict") - 0.15,
      3: k.word(seg, "only") - 0.1,
    };
    for (const n of [5, 2, 3]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse,polyline"));
      k.draw(strokes, at[n], n === 5 ? 0.9 : 0.6, n === 5 ? 0.3 : 0.15, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at[n] + 0.25);
    }
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("arrive") + 0.3, vol: 0.2 },
      { name: "seal", at: ctx.word("conflict") + 0.05, vol: 0.18 },
    ];
  },
};
