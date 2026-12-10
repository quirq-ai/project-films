// 13 · Served (night). The served plate: the repo as it is (index.html, posts.json, a post's
// index.html, vercel.json) and the local server engrave first; Vercel's box draws on
// "Vercel", its empty build command in the accent on "nothing", and the live copy, as its
// headers say (server: Caddy, cache-control: no-cache), on "Caddy".

import { PL } from "./_mount.mjs";

export default {
  id: "13",
  css: `
#s13 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s13 .plate-svg .K { color: var(--ink); }
#s13 .plate-svg .K text { fill: var(--ink2); }
#s13 .plate-svg .K-2 { color: var(--link); }
#s13 .plate-svg .K-2 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(9, "SERVED AS FILES")}
<div class="pw" id="s13-pw">${ctx.plate("served")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.8, mainSpread: 0.14, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s13-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "Vercel") - 0.2,
      2: k.word(seg, "nothing") - 0.1,
      3: k.word(seg, "Caddy") - 0.5,
    };
    for (const n of [1, 2, 3]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,line")), at[n], 0.6, 0.15, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.07 }, at[n] + 0.2);
    }
  },
};
