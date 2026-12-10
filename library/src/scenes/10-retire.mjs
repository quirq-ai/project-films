// 10 · Retire (FIG. 6, night). The attic plate (library:631-652; README.md:40): the made-up
// acme/tool branch with its history draws first; on "squashes" a bracket gathers it and
// drops to attic; on "commit", in the accent, the one new commit on attic, "Retire
// acme/tool", whose parent is the attic tip before it; on "deletes" the branch tag is struck
// through and the whole branch fades. The index on main lists it under Retired.

import { plateAt, plateCss } from "./_term.mjs";

const PL = plateAt(60);

export default {
  id: "10",
  css: `${plateCss("#s10", PL)}
#s10 .plate-svg .K-commit { color: var(--link); }
#s10 .plate-svg .K-commit text { fill: var(--link); }
#s10 .plate-svg .K-deleted { color: var(--link); }
#s10 .plate-svg .K-deleted text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(6, "RETIRE")}
<div class="pw" id="s10-pw">${ctx.plate("attic")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.4, mainSpread: 0.2, detSpread: 0.25, lblSpan: 1.0 });
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "45% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const key = (name, at, dur = 0.6, spread = 0.3) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return null;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line"));
      if (strokes.length) k.draw(strokes, at, dur, spread, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.07 }, at + 0.25);
      return g;
    };
    const branch = key("branch", S + 0.15, 0.7, 0.9);
    key("squash", k.word(seg, "squashes") - 0.15);
    key("commit", k.word(seg, "commit") - 0.2, 0.6, 0.2);
    const del = k.word(seg, "deletes");
    key("deleted", del - 0.1, 0.4, 0.1);
    if (branch) tl.fromTo(branch, { opacity: 1 }, { opacity: 0.22, duration: 0.6, ease: "power2.inOut", immediateRender: false }, del + 0.1);
  },
};
