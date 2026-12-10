// 09 · Update (FIG. 5, night). The update plate (library:574-625; README.md:12-13, 16): one
// made-up project, acme/tool, whose upstream moved while the branch carries a commit of your
// own. The plate's lanes, S1 and your commit engrave first, with the two "unchanged" rows of
// the status list. On "moved": u2 and the "updated" row. On "child": the new snapshot S2, a
// child of S1, holding u2's tree. On "merged", in the accent: the merge into your commits,
// merge base S1, and the note that a clash stops only this project.

import { plateAt, plateCss } from "./_term.mjs";

const PL = plateAt(96);

export default {
  id: "09",
  css: `${plateCss("#s09", PL)}
#s09 .plate-svg .K-merged { color: var(--link); }
#s09 .plate-svg .K-merged text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(5, "UPDATE")}
<div class="pw" id="s09-pw">${ctx.plate("update")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.6, mainSpread: 0.16, detSpread: 0.2, lblSpan: 1.2 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "40% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    const key = (name, at, dur = 0.6) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line"));
      if (strokes.length) k.draw(strokes, at, dur, 0.3, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.07 }, at + 0.25);
    };
    key("moved", k.word(seg, "moved") - 0.2);
    key("child", k.word(seg, "child") - 0.25);
    key("merged", k.word(seg, "merged") - 0.25, 0.7);
  },
};
