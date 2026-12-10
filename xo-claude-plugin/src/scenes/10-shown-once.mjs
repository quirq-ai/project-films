// 10 · Shown once. The password plate, from the helper's code (xo_app.py:46-63, 86-155, 288-302,
// FACTS.md "F10"): Launchpad and its one-time push password on "Launchpad" (SHOWN · TIMES 1 on
// "once"); the helper on "helper"; the file it writes on "writes"; the lock and the modes, in the
// accent, on "own" (the HUD padlock shuts); Docker reading the login from that folder, and the
// docker login path it does not take, on "config"; the conversation and what reaches it on
// "never"; THE PASSWORD: NEVER PRINTED, in the accent, on "printing".

import { PL } from "./_mount.mjs";

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K { color: var(--ink); }
#s10 .plate-svg .K text { fill: var(--ink2); }
#s10 .plate-svg .K-4, #s10 .plate-svg .K-7 { color: var(--link); }
#s10 .plate-svg .K-4 text, #s10 .plate-svg .K-7 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(6, "THE PUSH PASSWORD · FROM LAUNCHPAD TO DOCKER")}
<div class="pw" id="s10-pw">${ctx.plate("password")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.4 });
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "Launchpad") - 0.1,
      2: k.word(seg, "helper") - 0.15,
      3: k.word(seg, "writes") - 0.15,
      4: k.word(seg, "own") - 0.1,
      5: k.word(seg, "config") - 0.2,
      6: k.word(seg, "never") - 0.2,
      7: k.word(seg, "printing") - 0.05,
    };
    for (const n of [1, 2, 3, 4, 5, 6, 7]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line"));
      if (strokes.length) k.draw(strokes, at[n], n === 3 || n === 5 ? 0.6 : 0.45, n === 3 || n === 5 ? 0.3 : 0.1, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: n === 3 || n === 5 ? 0.05 : 0.08 }, at[n] + 0.15);
    }
    k.counter(k.word(seg, "once") - 0.05, "SHOWN · TIMES", 1, 0.5);
    k.lockHud(at[4] + 0.2);
    k.pulseMeter(at[7], 1.4);
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("own") + 0.1, vol: 0.26 }, { name: "seal", at: ctx.word("printing"), vol: 0.18 }];
  },
};
