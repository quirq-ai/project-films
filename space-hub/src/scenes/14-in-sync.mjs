// 14 · In sync (night). The sync plate: the hub and four machines (two laptops, a sandbox,
// an agent). On "following" each one's subscription line draws up to the hub; on "push" the
// first laptop's push goes up; on "commits" the hub's check and the arrows down to the other
// three (the accent) land at once; on "autosync" the agent's commit, rebase, push loop; on
// "rebases" the small rebase sketch beside the hub. The HUD ticks from 11,659 to 11,660 on
// "commits": the hub's real count before and after a push made that morning.

import { PL } from "./_mount.mjs";

export default {
  id: "14",
  css: `
#s14 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s14 .plate-svg .K { color: var(--ink); }
#s14 .plate-svg .K text { fill: var(--ink2); }
#s14 .plate-svg .K-3 { color: var(--link); }
#s14 .plate-svg .K-3 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(9, "IN SYNC")}
<div class="pw" id="s14-pw">${ctx.plate("sync")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, Math.min(T, 3.0), { acc: false, lbl: 0.7, mainSpread: 0.1, detSpread: 0.15 });
    tl.fromTo(el.querySelector("#s14-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "following") - 0.2,
      2: k.word(seg, "push") - 0.25,
      3: k.word(seg, "commits") - 0.15,
      4: k.word(seg, "autosync") - 0.15,
      5: k.word(seg, "rebases") - 0.1,
    };
    // the hub's count really moved by one push while the film was made (11,659 at 03:03 UTC,
    // 11,660 from 03:29:47 UTC, 10 Dec 2026); the tick lands on "commits"
    k.counter(at[3] + 0.15, "ACTIVITY · HUB", 11660, 0.5);
    for (const n of [1, 2, 3, 4, 5]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,rect,line,circle")), at[n], n === 1 ? 0.8 : 0.6, n === 3 ? 0.15 : 0.3, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at[n] + 0.2);
    }
  },
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("push") - 0.2, vol: 0.1 },
      { name: "bell", at: ctx.word("commits") - 0.05, vol: 0.16 },
    ];
  },
};
