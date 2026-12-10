// 12 · Status as markup (night). The status plate: three columns, on a figure, on a
// paragraph, at the end. The figure head, the paragraphs and the page engrave first; the
// pills from the claim ledger draw on "pills", the sourced and reconstruction badges on
// "badges", the footnote's first rows on "footnote", and its last row, what was not
// verified, in the accent, on "verified".

import { PL } from "./_mount.mjs";

export default {
  id: "12",
  css: `
#s12 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s12 .plate-svg .K { color: var(--ink); }
#s12 .plate-svg .K text { fill: var(--ink2); }
#s12 .plate-svg .K-4 { color: var(--link); }
#s12 .plate-svg .K-4 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(8, "STATUS IN THE MARKUP")}
<div class="pw" id="s12-pw">${ctx.plate("status")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.14, detSpread: 0.2 });
    tl.fromTo(el.querySelector("#s12-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "pills") - 0.2,
      2: k.word(seg, "badges") - 0.2,
      3: k.word(seg, "footnote") - 0.2,
      4: k.word(seg, "verified") - 0.2,
    };
    for (const n of [1, 2, 3, 4]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,line")), at[n], 0.6, 0.2, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, at[n] + 0.2);
    }
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("verified") + 0.05, vol: 0.22 }];
  },
};
