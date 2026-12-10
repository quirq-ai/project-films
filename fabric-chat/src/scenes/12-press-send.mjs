// 12 · Press Send (night). The send plate: what Send sets off, in the four steps the app's
// "Under the hood" panel names (README.md:58,79). The construction engraves; the message card
// draws on "Press", then each step is drawn as the narrator names it: signed with the author's
// own key, endorsed by more than half the companies' peers (Aster Labs and Cedar Works, as for
// block 10), ordered into a block by the Raft orderers, and checked and committed by every peer
// (in the accent). Under them, on the last "peer", the hook's own receipt, timed.

import { PL } from "./_mount.mjs";

export default {
  id: "12",
  css: `
#s12 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s12 .plate-svg .K { color: var(--ink); }
#s12 .plate-svg .K text { fill: var(--ink2); }
#s12 .plate-svg .K-4 { color: var(--link); }
#s12 .plate-svg .K-4 text { fill: var(--link); }
#s12 .plate-svg .K-t { color: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(7, "PRESSING SEND")}
<div class="pw" id="s12-pw">${ctx.plate("send")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.6, mainSpread: 0.1, detSpread: 0.1 });
    tl.fromTo(el.querySelector("#s12-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const keys = [["msg", "Press", -0.1], ["1", "signed", -0.15], ["2", "endorsed", -0.1], ["3", "ordered", -0.1], ["4", "checked", -0.1], ["t", "peer", 0.05, 0]];
    for (const [g0, w, off, nth] of keys) {
      const g = svg.querySelector(".K-" + g0);
      if (!g) continue;
      const t = k.word(seg, w, nth) + off;
      k.draw(Array.from(g.querySelectorAll("path,line,rect,circle,polyline")), t, 0.55, 0.3, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.05 }, t + 0.15);
    }
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("Press") - 0.05, vol: 0.18 },
      { name: "seal", at: ctx.word("checked") + 0.1, vol: 0.2 },
    ];
  },
};
