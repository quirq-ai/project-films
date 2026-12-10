// 08 · Closed, then open (night). The ports plate: one company's server with the template's
// example names. As it comes, NODE PORTS reads 0 and a wall stands between the node and
// every other server (README.md:37). The three names arrive on "names" (README.md:105), the
// one setting on "setting" (README.md:37, 110), and on "opens" the wall falls back, the three
// ports draw in the accent (README.md:122-124) and NODE PORTS counts to 3.

import { PL } from "./_mount.mjs";

export default {
  id: "08",
  css: `
#s08 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s08 .plate-svg .K { color: var(--ink); }
#s08 .plate-svg .K text { fill: var(--ink2); }
#s08 .plate-svg .K-names text.mono { fill: var(--ink); }
#s08 .plate-svg .K-set text { fill: var(--ink); }
#s08 .plate-svg .K-set text:first-of-type { fill: var(--muted); }
#s08 .plate-svg .K-wall { color: var(--ink2); }
#s08 .plate-svg .K-wall text { fill: var(--ink); }
#s08 .plate-svg .K-open { color: var(--link); }
#s08 .plate-svg .K-open text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(4, "THE NODE'S PORTS · CLOSED AS IT COMES")}
<div class="pw" id="s08-pw">${ctx.plate("ports")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.22, detSpread: 0.26, lblSpan: 1.3 });
    tl.fromTo(el.querySelector("#s08-pw"), { scale: 1.02, transformOrigin: "55% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const G = (key) => svg.querySelector(".K-" + key);
    const reveal = (key, at, dur = 0.55) => {
      const g = G(key);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,rect")), at, dur, 0.25, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, at + 0.15);
    };
    k.counter(S + 0.2, "NODE PORTS", 0, 0.4);
    reveal("wall", S + 0.9, 0.9);
    const wallText = G("wall")?.querySelector("text");
    if (wallText) tl.fromTo(wallText, { scale: 1 }, { scale: 1.12, duration: 0.25, yoyo: true, repeat: 1, ease: "power1.inOut", transformOrigin: "50% 50%", immediateRender: false }, k.word(seg, "closed") - 0.05);
    reveal("names", k.word(seg, "names") - 0.45);
    reveal("set", k.word(seg, "setting") - 0.25);
    const op = k.word(seg, "opens");
    if (G("wall")) tl.fromTo(G("wall"), { opacity: 1 }, { opacity: 0.14, duration: 0.6, ease: "power2.inOut", immediateRender: false }, op - 0.1);
    reveal("open", op - 0.05, 0.6);
    k.counter(op + 0.1, "NODE PORTS", 3, 1.0);
  },
  sfx(ctx) {
    const op = ctx.word("opens");
    return [
      { name: "tick", at: op + 0.2, vol: 0.16 },
      { name: "tick", at: op + 0.5, vol: 0.16 },
      { name: "tick", at: op + 0.85, vol: 0.18 },
    ];
  },
};
