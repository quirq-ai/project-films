// 10 · The catalog (night). The catalog plate (assets/plates/src/catalog.mjs): how the site's
// list of films is built from the series' own files (FACTS.md). The catalog and what it feeds
// draw with the plate; the series' folder lands on "series", each project's entry on "entry",
// the film's brief (its message, the description) on "brief", and the chapters read from the
// film's frames and cards on "chapters", where the HUD counts the catalog's chapters.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "10",
  css: KEYED_CSS("s10") + `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE CATALOG · READ FROM THE SERIES")}
<div class="pw" id="s10-pw">${ctx.plate("catalog")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.6, lblSpan: 1.5, mainSpread: 0.16, detSpread: 0.2 });
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      const strokes = Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
      if (strokes.length) k.draw(strokes, t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.25);
    };
    key("series", W("series") - 0.25, 0.7, 0.1);
    key("entry", W("entry") - 0.25, 0.5, 0.3);
    key("brief", W("brief") - 0.25, 0.5, 0.3);
    key("chapters", W("chapters") - 0.25, 0.5, 0.3);
    const n = (seg.counter && seg.counter[1]) || 0;
    k.counter(S + 0.05, "CHAPTERS", 0, 0.01);
    k.counter(W("chapters") - 0.1, "CHAPTERS", n, 1.0);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("chapters") + 0.9, vol: 0.18 }];
  },
};
