// 04 · Addresses. The plate of galileo's one port (docs/ARCHITECTURE.md, src/sources.mjs
// routeForHost): a browser tab with telescope's bar and a frame, galileo on 127.0.0.1:4100
// reading each request's Host, and the four answers. It engraves first; the sources' own
// addresses (acme.localhost:4100, notes.localhost:4100) write on in the accent on
// "address"; the proxy to the app draws on "passed", the read of the folder on "only".

import { PL } from "./_mount.mjs";

export default {
  id: "04",
  css: `
#s04 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s04 .plate-svg .K { color: var(--ink); }
#s04 .plate-svg .K text { fill: var(--ink); }
#s04 .plate-svg .K-a { color: var(--link); }
#s04 .plate-svg .K-a text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(2, "ONE PORT, ONE ADDRESS PER SOURCE")}
<div class="pw" id="s04-pw">${ctx.plate("addresses")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.12, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s04-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = { a: k.word(seg, "address") - 0.1, p: k.word(seg, "passed") - 0.1, r: k.word(seg, "only") - 0.1 };
    for (const key of ["a", "p", "r"]) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,line,circle"));
      if (strokes.length) k.draw(strokes, at[key] + (key === "a" ? 0.3 : 0), 0.6, 0.1, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.12 }, at[key] + (key === "a" ? 0 : 0.25));
    }
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("address") - 0.1, vol: 0.18 },
      { name: "tick", at: ctx.word("passed") - 0.05, vol: 0.2 },
      { name: "tick", at: ctx.word("only") - 0.05, vol: 0.2 },
    ];
  },
};
