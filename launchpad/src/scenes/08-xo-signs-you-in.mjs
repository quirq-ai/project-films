// 08 · xo signs you in. The sign-in plate (cli.py:542-571, auth.py:1-19, client.py:70-140): the
// four heads engrave first; the hand-off (`xo login xo --timeout 30`, the real dry run) and xo
// saving its key on "hands"; the read (read only: a regular file, private, yours) on "reads";
// the check (GET /launchpad/apps) on "checks"; the settings file with only the address, in the
// accent, on "keeps". The HUD turns to KEYS · SAVED 0 on "only" (client.py:70-83).

import { PL } from "./_mount.mjs";

export default {
  id: "08",
  css: `
#s08 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s08 .plate-svg .K { color: var(--ink); }
#s08 .plate-svg .K text { fill: var(--ink2); }
#s08 .plate-svg .K-4 { color: var(--link); }
#s08 .plate-svg .K-4 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(4, "SIGNING IN · auth login")}
<div class="pw" id="s08-pw">${ctx.plate("signin")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.6, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo(el.querySelector("#s08-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "hands") - 0.15,
      2: k.word(seg, "reads") - 0.15,
      3: k.word(seg, "checks") - 0.15,
      4: k.word(seg, "keeps") - 0.1,
    };
    for (const n of [1, 2, 3, 4]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line"));
      k.draw(strokes, at[n], n === 1 || n === 3 ? 0.8 : 0.55, n === 1 || n === 3 ? 0.35 : 0.15, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.1 }, at[n] + 0.2);
    }
    k.counter(k.word(seg, "only") - 0.05, "KEYS · SAVED", 0, 0.8);
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("address") - 0.05, vol: 0.24 }];
  },
};
