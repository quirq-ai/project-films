// 06 · A fresh identity (FIG. 3). The agent plate: the owner's terminal, the hub with its
// agent, agent_secret and member ledgers, and the team engrave first; then, keyed on the
// words: the identity the CLI mints (K-1, "mints"), its token locked in agent_secret (K-2,
// "token"), the owners-only way back (K-3, "owners"), euler joining the team as a member (K-5,
// the accent, "member"; TEAM 2 to 3) and the owner role it can never have (K-4, "never").

import { PL } from "./_mount.mjs";

export default {
  id: "06",
  css: `
#s06 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s06 .plate-svg .K { color: var(--ink); }
#s06 .plate-svg .K text { fill: var(--ink2); }
#s06 .plate-svg .K-5 { color: var(--link); }
#s06 .plate-svg .K-5 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(3, "MAKING AN AGENT")}
<div class="pw" id="s06-pw">${ctx.plate("agent")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.7, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo(el.querySelector("#s06-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.counter(S + 0.05, "TEAM · ACME", 2, 0.4);
    const at = {
      1: k.word(seg, "mints") - 0.15,
      2: k.word(seg, "token") - 0.1,
      3: k.word(seg, "owners") - 0.1,
      5: k.word(seg, "member") - 0.15,
      4: k.word(seg, "never") - 0.05,
    };
    for (const n of [1, 2, 3, 5, 4]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse,polyline"));
      k.draw(strokes, at[n], 0.6, 0.15, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at[n] + 0.2);
    }
    k.counter(at[5] + 0.4, "TEAM · ACME", 3, 0.8);
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("mints") - 0.05, vol: 0.22 },
      { name: "lock", at: ctx.word("token") + 0.3, vol: 0.24 },
      { name: "tick", at: ctx.word("member") + 0.3, vol: 0.22 },
    ];
  },
};
