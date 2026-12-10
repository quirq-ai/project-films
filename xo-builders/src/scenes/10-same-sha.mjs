// 10 · Same SHA. The sha plate: xo-space's three first-parent paths from the saved replay,
// lined up commit for commit. The rows engrave; the rings on the heads (the accent) land on
// "snapshot"; the SAME SHA bracket joining main and lkgr (both at 577850b) draws on
// "matches"; canary's missing last step (it points at 3bb8687, main's 11th) on "stops".

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "10",
  css: KEYED_CSS("s10") + `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K-same { color: var(--link); }
#s10 .plate-svg .K-same text { fill: var(--link); }
#s10 .plate-svg .K-short text { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(8, "SAME SHA, SAME SNAPSHOT")}
<div class="pw" id="s10-pw">${ctx.plate("sha")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const SH = "path,line,circle,rect,ellipse,polyline";
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: k.word(seg, "snapshot") - 0.2, lbl: 0.8, mainSpread: 0.14, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "60% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = { same: k.word(seg, "matches") - 0.15, short: k.word(seg, "stops") - 0.1 };
    for (const key of ["same", "short"]) {
      const g = svg.querySelector(".K-" + key);
      k.draw(Array.from(g.querySelectorAll(SH)), at[key], 0.6, 0.15, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.08 }, at[key] + 0.25);
    }
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("matches") - 0.05, vol: 0.2 }];
  },
};
