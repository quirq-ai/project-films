// 10 · One source (night). FIG. 6: the guides folder (content/docs, 136 MDX files) goes in
// through one loader (src/lib/source.ts) and comes out four ways, each drawn on the word that
// names it: the pages, the Search box (it indexes this folder only), the markdown (.mdx, the
// Accept header, llms.txt and llms-full.txt) and the pages Ask AI searches. The way in, in
// the accent, draws on "makes".

import { PL } from "./_kit.mjs";

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K { color: var(--ink); }
#s10 .plate-svg .K text { fill: var(--ink2); }
#s10 .plate-svg .K .mono { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(6, "ONE FOLDER, ONE LOADER, FOUR WAYS OUT")}
<div class="pw" id="s10-pw">${ctx.plate("source")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: k.word(seg, "makes") - 0.1, lbl: k.word(seg, "folder") - S, lblSpan: 0.8, mainSpread: 0.12, detSpread: 0.15 });
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "45% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = { 1: k.word(seg, "pages"), 2: k.word(seg, "search"), 3: k.word(seg, "markdown"), 4: k.word(seg, "Ask") };
    for (const n of [1, 2, 3, 4]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,line,circle,rect"));
      k.draw(strokes, at[n] - 0.25, 0.55, 0.3, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at[n] + 0.05);
    }
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("makes") - 0.05, vol: 0.18 }];
  },
};
