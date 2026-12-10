// 10 · Five minutes (night). The cache plate: one refresh of 22 requests (10 Dec 2026) on
// "Twenty-two", the cache on "cached", the five-minute sweep in the accent on "five", and the
// refresh behind the next visit on "refreshes". The minute browsers may reuse their copy and
// the idle hour are the plate's own details (cacheLife, src/lib/github.ts:360).

import { PL } from "./_mount.mjs";

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K { color: var(--ink); }
#s10 .plate-svg .K text { fill: var(--ink2); }
#s10 .plate-svg .K-5, #s10 .plate-svg .K-bg { color: var(--link); }
#s10 .plate-svg .K-5 text, #s10 .plate-svg .K-bg text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(6, "FIVE MINUTES · CACHELIFE")}
<div class="pw" id="s10-pw">${ctx.plate("cache")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.2, mainSpread: 0.1, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "60% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      22: k.word(seg, "Twenty-two") - 0.05,
      cache: k.word(seg, "cached") - 0.15,
      5: k.word(seg, "five") - 0.1,
      bg: k.word(seg, "refreshes") - 0.1,
    };
    const dur = { 22: 0.9, cache: 0.7, 5: 1.1, bg: 0.9 };
    for (const key of ["22", "cache", "5", "bg"]) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,ellipse,line"));
      if (strokes.length) k.draw(strokes, at[key], dur[key], key === "22" ? 0.5 : 0.15, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at[key] + 0.25);
    }
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("five") + 0.2, vol: 0.18 },
      { name: "tick", at: ctx.word("five") + 0.75, vol: 0.16 },
    ];
  },
};
