// 10 · Finding the repositories (night). The discovery plate: one request to the GitHub REST
// API for every repository of the organization (type=all, not the search API, which leaves out
// forks), a funnel that drops the private ones, the archived ones and the wiki itself, and the
// 57 that are left, each cloned one commit deep. Keyed on "every", "keeps", "clones" and
// "one commit deep".

import { PL } from "./_mount.mjs";
import { NOLIG } from "./_wiki.mjs";

export default {
  id: "10",
  css: `
${NOLIG}
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K { color: var(--link); }
#s10 .plate-svg .K text { fill: var(--ink); }
#s10 .plate-svg .K-2 .serif-i { fill: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(6, "FINDING THE REPOSITORIES")}
<div class="pw" id="s10-pw">${ctx.plate("discover")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.8, mainSpread: 0.12, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "every") - 0.12,
      2: k.word(seg, "keeps") - 0.12,
      3: k.word(seg, "clones") - 0.12,
      4: k.word(seg, "one") - 0.1,
    };
    const spread = { 1: 0.15, 2: 0.5, 3: 1.1, 4: 0.3 };
    for (const n of [1, 2, 3, 4]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect")), at[n], n === 3 ? 0.35 : 0.55, spread[n], "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.1 }, at[n] + 0.25);
    }
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("keeps") + 0.3, vol: 0.16 }];
  },
};
