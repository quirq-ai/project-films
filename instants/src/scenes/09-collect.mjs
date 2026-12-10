// 09 · Collect (night). The collect plate draws on: the solar-claude folder, the read order and
// the empty source list. On "README" the first tier rings and s1 is written; on "docs" s2 to
// s8; on "data" s9 to s12; on "code" the accent marks where the files stop on the budget
// (38,000 of 45,000 characters); on "git" the git row and its weekly commits (FACTS.md,
// research/collect.mjs).

import { PL } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: var(--ink); }
#s09 .plate-svg .K-1 rect, #s09 .plate-svg .K-2 rect, #s09 .plate-svg .K-3 rect, #s09 .plate-svg .K-1 path, #s09 .plate-svg .K-2 path, #s09 .plate-svg .K-3 path { color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(5, "WHERE A POST COMES FROM · research/collect.mjs")}
<div class="pw" id="s09-pw">${ctx.plate("collect")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const code = k.word(seg, "code");
    k.drawPlate(svg, S, Math.min(T, 3.2), { acc: code - 0.1, lbl: 0.6, mainSpread: 0.1, detSpread: 0.15 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = { 1: k.word(seg, "readme") - 0.15, 2: k.word(seg, "docs") - 0.15, 3: k.word(seg, "data") - 0.15, 4: k.word(seg, "git") - 0.2 };
    for (const n of [1, 2, 3, 4]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,rect,line,circle"));
      if (strokes.length) k.draw(strokes, at[n], 0.5, 0.2, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.04 }, at[n] + 0.1);
    }
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("readme"), vol: 0.14 },
      { name: "page", at: ctx.word("docs") - 0.1, vol: 0.12 },
      { name: "tick", at: ctx.word("code"), vol: 0.16 },
    ];
  },
};
