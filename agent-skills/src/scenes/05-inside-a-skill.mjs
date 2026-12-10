// 05 · Inside a skill. The anatomy plate: the folder skills/explainer-film/ engraves first;
// SKILL.md draws on "Inside" with its own first lines legible; the three brackets the README
// names (README.md:4) land on "does", "when" and "steps"; then what sits beside it (README.md:
// 4-5): template/ on "Beside", references/ on "whatever", ASSETS.md on "needs". FILES counts
// the folder's files as they appear: 1, 42, 64, 65 (git ls-tree on main, FACTS.md).

import { PL } from "./_mount.mjs";

export default {
  id: "05",
  css: `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .plate-svg text { font-variant-ligatures: none; }
#s05 .plate-svg .K { color: var(--ink); }
#s05 .plate-svg .K text { fill: var(--ink2); }
#s05 .plate-svg .K .acc { color: var(--link); }
#s05 .plate-svg .K .acc text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(2, "INSIDE A SKILL · skills/explainer-film")}
<div class="pw" id="s05-pw">${ctx.plate("anatomy")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const all = (g, s) => Array.from(g.querySelectorAll(s));
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const svg = $("#s05-pw .plate-svg");
    const drawK = (key, at, dur = 0.75, ease = "power2.inOut") => {
      const g = svg.querySelector(".K-" + key);
      if (!g) return;
      const strokes = all(g, SH);
      k.draw(strokes, at, dur, Math.min(0.4, strokes.length * 0.02), ease);
      const texts = all(g, "text");
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: Math.min(0.04, 0.5 / texts.length) }, at + 0.15);
    };
    const w = (x) => k.word(seg, x);
    k.drawPlate(svg, S - 0.1, T, { acc: false, lbl: 0.4, lblSpan: 0.4 });
    drawK("page", S + 0.05, 1.1, "power3.out");
    k.counter(w("SKILL.md") - 0.1, "FILES", 1, 0.4);
    drawK("what", w("does") - 0.15, 0.5);
    drawK("when", w("when") - 0.1, 0.5);
    drawK("steps", w("steps") - 0.15, 0.55);
    const beside = w("Beside") - 0.15;
    drawK("tpl", beside, 0.7);
    drawK("beside", beside + 0.3, 0.5);
    k.counter(beside + 0.2, "FILES", 42, 0.8);
    drawK("ref", w("whatever") - 0.15, 0.6);
    k.counter(w("whatever"), "FILES", 64, 0.6);
    drawK("assets", w("needs") - 0.2, 0.55);
    k.counter(w("needs") - 0.05, "FILES", 65, 0.4);
    tl.fromTo($("#s05-pw"), { scale: 1.015, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("SKILL.md") - 0.1, vol: 0.16 },
      { name: "tick", at: ctx.word("Beside") + 0.05, vol: 0.14 },
      { name: "tick", at: ctx.word("needs") - 0.05, vol: 0.14 },
    ];
  },
};
