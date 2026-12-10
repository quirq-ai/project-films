// 04 · One folder. The folder plate: llm-serving/ engraves first with its package.json;
// then each part draws on as the narrator names it: the template and the script that
// copies it on "template", GOAL.md with its ticked formats on "goal", AGENTS.md on
// "guide", README.md and its finding format on "findings", and output/ in the accent on
// "outputs" (repo paths in assets/plates/src/folder.mjs and FACTS.md).

import { PL } from "./_mount.mjs";

export default {
  id: "04",
  css: `
#s04 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s04 .plate-svg .K { color: var(--ink); }
#s04 .plate-svg .K text { fill: var(--ink2); }
#s04 .plate-svg .K text.mono[font-weight] { fill: var(--ink); }
#s04 .plate-svg .K-5 { color: var(--link); }
#s04 .plate-svg .K-5 text, #s04 .plate-svg .K-5 text.mono[font-weight] { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(1, "ONE FOLDER PER TOPIC · FROM THE REPO")}
<div class="pw" id="s04-pw">${ctx.plate("folder")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.08, detSpread: 0.1 });
    tl.fromTo(el.querySelector("#s04-pw"), { scale: 1.025, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "template") - 0.25,
      2: k.word(seg, "goal") - 0.15,
      3: k.word(seg, "guide") - 0.15,
      4: k.word(seg, "findings") - 0.15,
      5: k.word(seg, "outputs") - 0.15,
    };
    for (const n of [1, 2, 3, 4, 5]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse"));
      k.draw(strokes, at[n], 0.6, 0.2, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.04 }, at[n] + 0.15);
    }
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("template") - 0.25, vol: 0.2 },
      { name: "pencil", at: ctx.word("goal") - 0.15, vol: 0.14 },
      { name: "pencil", at: ctx.word("guide") - 0.15, vol: 0.14 },
      { name: "pencil", at: ctx.word("findings") - 0.15, vol: 0.14 },
      { name: "seal", at: ctx.word("outputs") - 0.05, vol: 0.2 },
    ];
  },
};
