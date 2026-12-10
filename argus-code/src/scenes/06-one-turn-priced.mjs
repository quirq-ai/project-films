// 06 · One turn, priced. The price plate, exactly as pricing/compute.py prices a turn, with
// claude-opus-5-5's rates from the bundled table dated 2026-10-04 and the counts of turn 5 of
// the made-up session. The header and columns engrave first; each row draws on its word
// (fresh input, output, cache reads, cache writes); the formula lands on "rates"; the sum,
// $0.042, the accent, on "million".

import { PL } from "./_mount.mjs";

export default {
  id: "06",
  css: `
#s06 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s06 .plate-svg .K { color: var(--ink); }
#s06 .plate-svg .K text { fill: var(--ink); }
#s06 .plate-svg .K-f text { fill: var(--ink2); }
#s06 .plate-svg .K-5 { color: var(--link); }
#s06 .plate-svg .K-5 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(5, "ONE TURN, PRICED · RATES OF 2026-10-04")}
<div class="pw" id="s06-pw">${ctx.plate("price")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.3, mainSpread: 0.05, detSpread: 0.1, lblSpan: 0.9 });
    tl.fromTo(el.querySelector("#s06-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const at = {
      1: k.word(seg, "fresh") - 0.12,
      2: k.word(seg, "output") - 0.12,
      3: k.word(seg, "cache") - 0.05,
      4: k.word(seg, "writes") - 0.12,
      f: k.word(seg, "rates") - 0.3,
      5: k.word(seg, "million") + 0.1,
    };
    for (const n of [1, 2, 3, 4, "f", 5]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll(SH)), at[n], 0.55, n === 5 ? 0.5 : 0.2, "power2.out");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", stagger: 0.06 }, at[n] + 0.05);
    }
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("fresh") - 0.05, vol: 0.16 },
      { name: "tick", at: ctx.word("output") - 0.05, vol: 0.16 },
      { name: "tick", at: ctx.word("cache"), vol: 0.16 },
      { name: "tick", at: ctx.word("writes") - 0.05, vol: 0.16 },
      { name: "bell", at: ctx.word("million") + 0.2, vol: 0.14 },
    ];
  },
};
