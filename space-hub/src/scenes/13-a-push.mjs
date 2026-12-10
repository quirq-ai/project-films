// 13 · A push (night). The push plate: your machine and the hub engrave, with the branch as
// it was. On "uploads" the batches travel; on "re-hashes" each object is checked against its
// id; on "moves" the branch moves to the new commit; on "nobody" the compare-and-swap ring
// (the accent) closes round the old head; on "between" a push built on an older main is
// refused.

import { PL } from "./_mount.mjs";

export default {
  id: "13",
  css: `
#s13 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s13 .plate-svg .K { color: var(--ink); }
#s13 .plate-svg .K text { fill: var(--ink2); }
#s13 .plate-svg .K-4 { color: var(--link); }
#s13 .plate-svg .K-4 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(8, "A PUSH")}
<div class="pw" id="s13-pw">${ctx.plate("push")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, Math.min(T, 4.0), { acc: false, lbl: 0.8, mainSpread: 0.12, detSpread: 0.2 });
    tl.fromTo(el.querySelector("#s13-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "uploads") - 0.2,
      2: k.word(seg, "re-hashes") - 0.15,
      3: k.word(seg, "moves") - 0.15,
      4: k.word(seg, "nobody") - 0.15,
      5: k.word(seg, "between") - 0.25,
    };
    for (const n of [1, 2, 3, 4, 5]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,rect,line,circle")), at[n], 0.6, n === 2 ? 0.45 : 0.25, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at[n] + 0.2);
    }
  },
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("uploads") - 0.15, vol: 0.12 },
      { name: "tick", at: ctx.word("re-hashes") + 0.1, vol: 0.18 },
      { name: "lock", at: ctx.word("nobody") - 0.05, vol: 0.2 },
    ];
  },
};
