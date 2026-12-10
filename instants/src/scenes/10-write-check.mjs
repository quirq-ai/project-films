// 10 · Write, then check (night). The write plate draws on: the material, Claude, the check
// and the empty page. On "writes" the post fills in as JSON (the real Solar Claude record:
// title, topic, kind, seven slides and the sources they cite); on "figure" the check's two
// rules appear; on "deleted" the accent strikes a figure with no valid source; on "Curie" the
// file goes to posts/solar-claude.json, Curie and the site that reads it (FACTS.md,
// research/generate.mjs:343-410, engine.mjs:278-292, README.md:44-48, 92).

import { PL } from "./_mount.mjs";

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K { color: var(--ink); }
#s10 .plate-svg .K text { fill: var(--ink); }
#s10 .plate-svg .K-2 text, #s10 .plate-svg .K-4 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(6, "WRITE, THEN CHECK · research/generate.mjs")}
<div class="pw" id="s10-pw">${ctx.plate("write")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const del = k.word(seg, "deleted");
    k.drawPlate(svg, S, Math.min(T, 3.0), { acc: del - 0.15, lbl: 0.6, mainSpread: 0.1, detSpread: 0.15 });
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = { 1: k.word(seg, "writes") - 0.05, 2: k.word(seg, "figure") - 0.1, 3: k.word(seg, "curie") - 0.3, 4: del + 0.2 };
    for (const n of [1, 2, 3, 4]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,rect,line,circle"));
      if (strokes.length) k.draw(strokes, at[n], 0.5, 0.2, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: n === 1 ? 0.06 : 0.05 }, at[n] + 0.05);
    }
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("writes") - 0.05, vol: 0.1 },
      { name: "seal", at: ctx.word("deleted") - 0.05, vol: 0.16 },
      { name: "whoosh", at: ctx.word("curie") - 0.3, vol: 0.1 },
    ];
  },
};
