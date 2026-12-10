// 09 · Where it lands (night). The delivery plate (assets/plates/src/lands.mjs): your
// terminal, the registry's /r/ folder and your app engrave first; then the steps draw on as
// the narrator names them: the fetch on "CLI", the followed link on "follows", the three npm
// packages on "installs" (NPM PACKAGES counts to 3), the docs' "the first time you add
// anything" on "first", the write into components/ui/button.tsx, in the accent, on "writes",
// and the file type of each kind on "kind".

import { PL } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: var(--ink2); }
#s09 .plate-svg .K-4 text { fill: var(--link); }
#s09 .plate-svg .K-5 { color: var(--link); }
#s09 .plate-svg .K-5 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(5, "WHERE AN ADD LANDS")}
<div class="pw" id="s09-pw">${ctx.plate("lands")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.8, mainSpread: 0.1, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "CLI") - 0.05,
      2: k.word(seg, "follows") - 0.1,
      3: k.word(seg, "installs") - 0.1,
      4: k.word(seg, "first") - 0.1,
      5: k.word(seg, "writes") - 0.1,
      6: k.word(seg, "kind") - 0.1,
    };
    for (const n of [1, 2, 3, 4, 5, 6]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse"));
      if (strokes.length) k.draw(strokes, at[n], 0.6, 0.15, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, at[n] + 0.2);
    }
    k.counter(S, "NPM PACKAGES", 0, 0.01);
    k.counter(at[3] + 0.3, "NPM PACKAGES", 3, 0.9);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("installs") + 0.4, vol: 0.18 },
      { name: "seal", at: ctx.word("writes") + 0.05, vol: 0.26 },
    ];
  },
};
