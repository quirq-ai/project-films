// 05 · One release. The release plate (cli.py:452-476, wait_release at cli.py:344-357): the two
// heads engrave first; the deploy POST and the release id it returns on "releases"; the loop,
// every 2 s, on "wait" (the HUD turns to WAIT · SECONDS 600, cli.py:195); the four ends one per
// word: READY in the accent on "ready", FAILED on "failed", REPLACED on "replaced", TIMED OUT
// on "timed".

import { PL } from "./_mount.mjs";

export default {
  id: "05",
  css: `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .plate-svg .K { color: var(--ink); }
#s05 .plate-svg .K text { fill: var(--ink2); }
#s05 .plate-svg .K-3 { color: var(--link); }
#s05 .plate-svg .K-3 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(2, "ONE RELEASE · app deploy --wait")}
<div class="pw" id="s05-pw">${ctx.plate("release")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.6, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "releases") - 0.15,
      2: k.word(seg, "wait") - 0.1,
      3: k.word(seg, "ready") - 0.15,
      4: k.word(seg, "failed") - 0.15,
      5: k.word(seg, "replaced") - 0.15,
      6: k.word(seg, "timed") - 0.15,
    };
    for (const n of [1, 2, 3, 4, 5, 6]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line"));
      k.draw(strokes, at[n], n <= 2 ? 0.7 : 0.45, n <= 2 ? 0.3 : 0.1, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: n <= 2 ? 0.08 : 0.05 }, at[n] + 0.2);
    }
    k.counter(k.word(seg, "wait"), "WAIT · SECONDS", 600, 0.8);
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("ready") - 0.05, vol: 0.22 }];
  },
};
