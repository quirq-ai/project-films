// 05 · The doctor. The doctor plate (xo_app.py:236-269, SKILL.md:17-41): the doctor engraves
// first, on "doctor"; the four checks draw in order on their words (the Launchpad CLI on
// "Launchpad", the sign-in on "sign-in", Docker on "Docker", buildx on "buildx"), each the
// HUD's next CHECKS; the bracket under all four, in the accent, on "nothing": it reads only.

import { PL } from "./_mount.mjs";

export default {
  id: "05",
  css: `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .plate-svg .K { color: var(--ink); }
#s05 .plate-svg .K text { fill: var(--ink2); }
#s05 .plate-svg .K-5 { color: var(--link); }
#s05 .plate-svg .K-5 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(2, "THE DOCTOR · FOUR CHECKS, ONE CALL")}
<div class="pw" id="s05-pw">${ctx.plate("doctor")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: k.word(seg, "doctor") - S - 0.3, mainSpread: 0.05, detSpread: 0.05 });
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.02, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "Launchpad") - 0.15,
      2: k.word(seg, "sign-in") - 0.15,
      3: k.word(seg, "Docker") - 0.15,
      4: k.word(seg, "buildx") - 0.1,
      5: k.word(seg, "nothing") - 0.2,
    };
    for (const n of [1, 2, 3, 4, 5]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,line")), at[n], 0.5, 0.15, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.07 }, at[n] + 0.2);
      if (n < 5) k.counter(at[n] + 0.2, "CHECKS", n, 0.3);
    }
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("Launchpad") + 0.05, vol: 0.14 },
      { name: "tick", at: ctx.word("sign-in") + 0.05, vol: 0.14 },
      { name: "tick", at: ctx.word("Docker") + 0.05, vol: 0.14 },
      { name: "tick", at: ctx.word("buildx") + 0.1, vol: 0.14 },
    ];
  },
};
