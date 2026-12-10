// 06 · Kept on the server. The volumes plate: the server's eleven Docker volumes and the
// template's folder (README.md:196-210). The keys land in the five volumes that hold them on
// "kept" (README.md:15); on "settings" the folder's note arrives with the crossed key and the
// one exception the README names, a backup locked with a passphrase.

import { PL } from "./_mount.mjs";

export default {
  id: "06",
  css: `
#s06 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s06 .plate-svg .K { color: var(--link); }
#s06 .plate-svg .K-none { color: var(--ink); }
#s06 .plate-svg .K-none text { fill: var(--ink2); }
#s06 .plate-svg .K-none text:nth-of-type(1) { fill: var(--ink); }
#s06 .plate-svg .K .acc { color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(3, "WHERE EVERY KEY IS KEPT")}
<div class="pw" id="s06-pw">${ctx.plate("volumes")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.0, mainSpread: 0.3, detSpread: 0.3, lblSpan: 1.5 });
    tl.fromTo(el.querySelector("#s06-pw"), { scale: 1.02, transformOrigin: "40% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const keys = svg.querySelector(".K-keys");
    if (keys) {
      const groups = Array.from(keys.querySelectorAll(".kk"));
      const at = k.word(seg, "kept") - 0.25;
      groups.forEach((g, i) => k.draw(Array.from(g.querySelectorAll("path,circle")), at + i * 0.16, 0.5, 0.1, "power2.out"));
    }
    const none = svg.querySelector(".K-none");
    if (none) {
      const at = k.word(seg, "settings") - 0.25;
      tl.fromTo(Array.from(none.querySelectorAll("text")), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", stagger: 0.35 }, at);
      k.draw(Array.from(none.querySelectorAll(".acc path,.acc circle")), k.word(seg, "nothing") - 0.1, 0.5, 0.15, "power2.inOut");
    }
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("kept") + 0.2, vol: 0.18 }];
  },
};
