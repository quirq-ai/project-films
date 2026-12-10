// 09 · Against the best. The score plate: every run's speed for one user (10 Dec 2026) on a
// tok/s scale, and under it the same runs on the score scale. On "measured against" the worked
// ratio appears for Qwen3.6-35B-A3B; on "best run" the best run's line and rings draw in the
// accent (= 100); on "a better run lowers everyone else" the arrow and its note.

import { plateBox } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .cam { position: absolute; inset: 0; transform-origin: 1100px 420px; }
#s09 .pw { ${plateBox(160, 70)} }
#s09 .plate-svg .X-ex { color: var(--ink); }
#s09 .plate-svg .X-best { color: var(--link); }
#s09 .plate-svg .X-shift { color: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(7, "AGAINST THE BEST · 10 DEC 2026")}
<div class="cam" id="s09-cam"><div class="pw" id="s09-pw">${ctx.plate("score")}</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const svg = $(".plate-svg");
    const part = (name, at, dur, spread) => {
      const g = svg.querySelector(".X-" + name);
      if (!g) return;
      const sh = Array.from(g.querySelectorAll(SH));
      if (sh.length) k.draw(sh, at, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", stagger: 0.25 }, at + (sh.length ? 0.3 : 0));
    };
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, mainSpread: 0.25, detSpread: 0.3 });
    part("ex", k.word(seg, "measured") - 0.1, 0.5, 0);
    part("best", k.word(seg, "best") - 0.25, 0.6, 0.35);
    part("shift", k.word(seg, "better") - 0.2, 0.5, 0.2);
    tl.fromTo($("#s09-cam"), { scale: 0.99 }, { scale: 1.015, duration: T, ease: "none" }, S);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("hundred") + 0.05, vol: 0.2 }];
  },
};
