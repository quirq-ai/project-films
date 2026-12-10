// 09 · Started again (night). The plate `backoff`: the rule from executor.mjs:62 and the
// waits the supervisor really made in LOCAL RUN A (FACTS.md "Local runs"). Each exit (x) and
// each wait draws on the number the narrator says, and the HUD's RESTARTS (run A's /healthz
// count) ticks with the exits: 1 on "dies", then 2, 3 and 4 with the six, twelve and
// twenty-four second waits, 5 to 7 on "thirty", where the 30 s cap draws in the accent.

import { PL } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: var(--ink2); }
#s09 .plate-svg .K text.display { fill: var(--ink); }
#s09 .plate-svg .K-cap { color: var(--link); }
#s09 .plate-svg .K-cap text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(6, "STARTED AGAIN · LOCAL RUN A, 10 DEC 2026, 22:44 TO 22:46 UTC")}
<div class="pw" id="s09-pw">${ctx.plate("backoff")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.6, lblSpan: 0.7, mainSpread: 0.06, detSpread: 0.08 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 60%" }, { scale: 1, duration: T, ease: "none" }, S);
    const draw = (key, at, dur) => {
      const g = svg.querySelector(".K-" + key);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,rect")), at, dur, 0.12, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.06 }, at + 0.15);
    };
    const dies = k.word(seg, "dies") - 0.1;
    const thirty = k.word(seg, "thirty") - 0.15;
    // exit n and the wait that followed it, and the count /healthz reported (restarts n)
    const at = [k.word(seg, "three") - 0.2, k.word(seg, "six") - 0.15, k.word(seg, "twelve") - 0.15, k.word(seg, "twentyfour") - 0.15, thirty, thirty + 0.3, thirty + 0.6];
    for (let n = 1; n <= 7; n++) {
      const xt = n === 1 ? dies : at[n - 1] - 0.1;
      draw("x" + n, xt, 0.3);
      draw(String(n), at[n - 1], n < 5 ? 0.55 : 0.5);
      k.counter(xt, "RESTARTS", n, 0.25);
    }
    draw("cap", thirty + 0.1, 0.9);
  },
  sfx(ctx) {
    const marks = [ctx.word("dies"), ctx.word("three"), ctx.word("six"), ctx.word("twelve"), ctx.word("twenty-four"), ctx.word("thirty")];
    return marks.map((t) => ({ name: "tick", at: t - 0.15, vol: 0.14 }));
  },
};
