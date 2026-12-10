// 11 · One list (night). The index plate: posts.json, the page it renders (a search box,
// topic chips that write ?q=, ?topic= and ?kind=, the featured lead, rows newest first)
// engrave first; the one fetch of posts.json draws on "fetch". On "search" the search index
// draws (search-index.json, a word list per post, and its own fetch into the search box); on
// "first" the note that it loads only on first use draws, in the accent.

import { PL } from "./_mount.mjs";

export default {
  id: "11",
  css: `
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s11 .plate-svg .K { color: var(--ink); }
#s11 .plate-svg .K text { fill: var(--ink2); }
#s11 .plate-svg .K-3 { color: var(--link); }
#s11 .plate-svg .K-3 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(7, "ONE LIST")}
<div class="pw" id="s11-pw">${ctx.plate("index")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.14, detSpread: 0.18 });
    tl.fromTo(el.querySelector("#s11-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "fetch") - 0.15,
      2: k.word(seg, "search") - 0.15,
      3: k.word(seg, "first") - 0.3,
    };
    for (const n of [1, 2, 3]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,line")), at[n], 0.6, 0.1, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.07 }, at[n] + 0.2);
    }
  },
};
