// 09 · The build (night). The build plate: a pull request and its CI steps draw on "pull",
// the check's rules on "check", present turning the topic into pages on "pages",
// build-hub's index and map on "index", the README read in the accent on "README", and
// Vercel serving the site last. The three output lines are from a local run of the cloned
// commit (FACTS.md), so the FIG line says so.

import { PL } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: var(--ink2); }
#s09 .plate-svg .K text.mono[font-weight] { fill: var(--ink); }
#s09 .plate-svg .K-5 { color: var(--link); }
#s09 .plate-svg .K-5 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(5, "CHECK, BUILD, READ · OUTPUT LINES FROM A LOCAL RUN")}
<div class="pw" id="s09-pw">${ctx.plate("build")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.6, mainSpread: 0.08, detSpread: 0.1 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const readme = k.word(seg, "README");
    const at = {
      1: k.word(seg, "pull") - 0.25,
      2: k.word(seg, "check") - 0.15,
      3: k.word(seg, "pages") - 0.35,
      4: k.word(seg, "index") - 0.2,
      5: readme - 0.2,
      6: readme + 0.45,
    };
    for (const n of [1, 2, 3, 4, 5, 6]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse"));
      k.draw(strokes, at[n], n === 5 ? 0.8 : 0.6, n === 5 ? 0 : 0.2, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.04 }, at[n] + 0.15);
    }
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("pull") - 0.2, vol: 0.2 },
      { name: "tick", at: ctx.word("check") - 0.1, vol: 0.2 },
      { name: "page", at: ctx.word("pages") - 0.35, vol: 0.2 },
      { name: "pencil", at: ctx.word("index") - 0.2, vol: 0.14 },
      { name: "seal", at: ctx.word("README") - 0.1, vol: 0.22 },
    ];
  },
};
