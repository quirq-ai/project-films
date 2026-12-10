// 05 · One ledger. The ledgers plate: the sandbox's two workspaces (network.json:46-57) as rows
// and its three companies' peers as columns. The grid, the peers and the row names engrave
// first ("A workspace is one ledger"); the Commons copies, one per peer with the same 11 blocks
// and newest hash as the Network tab shows (docs/screens/network.png), draw in the accent on
// "Every"; the Deal room copies on "full"; Cedar's empty slot on "left" and its NOTHING on
// "nothing" (README.md:96).

import { PL } from "./_mount.mjs";

export default {
  id: "05",
  css: `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .plate-svg .K { color: var(--ink); }
#s05 .plate-svg .K text { fill: var(--ink2); }
#s05 .plate-svg .K-com { color: var(--link); }
#s05 .plate-svg .K-com text { fill: var(--link); }
#s05 .plate-svg .K-none text { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(2, "ONE LEDGER PER WORKSPACE")}
<div class="pw" id="s05-pw">${ctx.plate("ledgers")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, lblSpan: 1.0, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const keys = [["com", "Every", -0.1, 0.7], ["deal", "full", -0.1, 0.4], ["off", "left", -0.1, 0.1], ["none", "nothing", -0.1, 0.1]];
    for (const [g0, w, off, spread] of keys) {
      const g = svg.querySelector(".K-" + g0);
      if (!g) continue;
      const t = k.word(seg, w) + off;
      k.draw(Array.from(g.querySelectorAll("path,line,rect,circle")), t, 0.6, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.05 }, t + 0.2);
    }
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("nothing") - 0.05, vol: 0.22 }];
  },
};
