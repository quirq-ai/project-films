// 08 · Molecules (night). The molecule plate, a diagram of the packing rule rather than a
// real folder: the folder and its cage engrave first; the right column's atom and its radius
// rule on "files"; the atoms and a child molecule on "atoms"; the rings on "rings"; the
// largest-first arrow on "largest"; the bonds (the app's own rule replayed on the diagram's
// positions, at most 3 per atom) on "bonded"; the seven kinds with the app's colours on
// "coloured". Sources: public/bodies.js, universe-core.js, constants.js, light.js (FACTS.md).

import { PL } from "./_mount.mjs";
import { KEYED_CSS } from "./_kit.mjs";

export default {
  id: "08",
  css: KEYED_CSS("s08") + `
#s08 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s08 .plate-svg .K text { fill: var(--ink2); }
#s08 .plate-svg .K-largest text { fill: var(--link); }
#s08 .plate-svg .K-kind .sw { stroke: none; }
`,
  html(ctx) {
    return `${ctx.fig(4, "FOLDERS ARE MOLECULES")}
<div class="pw" id="s08-pw">${ctx.plate("molecule")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.0, mainSpread: 0.1, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s08-pw"), { scale: 1.02, transformOrigin: "35% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    const key = (name, t, dur = 0.6, spread = 0.3) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll(":scope > path, :scope > line, :scope > circle, :scope > ellipse, :scope > rect, :scope > polyline")), t, dur, spread, "power2.inOut");
      const lbl = g.querySelector(".K-lbl");
      const tx = lbl ? Array.from(lbl.children) : [];
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: Math.min(0.06, 0.8 / tx.length) }, t + 0.25);
    };
    key("atom", k.word(seg, "files") - 0.15, 0.6, 0.2);
    key("atoms", k.word(seg, "atoms") - 0.2, 0.6, 0.9);
    key("rings", k.word(seg, "rings") - 0.2, 0.7, 0.3);
    key("largest", k.word(seg, "largest") - 0.15, 0.6, 0.3);
    key("bonds", k.word(seg, "bonded") - 0.2, 0.5, 0.9);
    key("kind", k.word(seg, "coloured") - 0.3, 0.5, 0.6);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("coloured") - 0.25, vol: 0.14 }];
  },
};
