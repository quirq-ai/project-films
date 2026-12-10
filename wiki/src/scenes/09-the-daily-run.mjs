// 09 · The daily run (night). The workflow plate, .github/workflows/wiki-sync.yml: its three
// triggers on the left, the one job and its six steps on the right. The schedule is outlined on
// "scheduled", with the record of its runs (67 from 3 Oct to 9 Dec 2026, all started by the
// schedule); the test step rings on "tests", the generate step on "runs", and the commit to main
// after "organization".

import { PL } from "./_mount.mjs";
import { NOLIG } from "./_wiki.mjs";

export default {
  id: "09",
  css: `
${NOLIG}
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--link); }
#s09 .plate-svg .K text { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(5, "THE DAILY RUN")}
<div class="pw" id="s09-pw">${ctx.plate("daily")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.8, mainSpread: 0.12, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "scheduled") - 0.15,
      2: k.word(seg, "tests") - 0.12,
      3: k.word(seg, "runs") - 0.12,
      4: k.word(seg, "organization") + 0.55,
    };
    for (const n of [1, 2, 3, 4]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect")), at[n], 0.6, 0.15, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.12 }, at[n] + 0.25);
    }
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("scheduled") + 0.1, vol: 0.16 }];
  },
};
