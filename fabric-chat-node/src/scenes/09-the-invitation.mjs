// 09 · The invitation (night). Two made-up companies, Aster Labs and Example Co, and the
// steps of README.md:78-99 in the order the narrator names them: the cards cross on "swap",
// the fingerprints on "fingerprints", the invitation on "invited", the invited node works out
// the first block on "first", the match lands in the accent on "matches", and it joins on
// the last "cards".

import { PL } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: var(--ink2); }
#s09 .plate-svg .K text.mono { fill: var(--ink); }
#s09 .plate-svg .K .acc { color: var(--link); }
#s09 .plate-svg .K .acc text, #s09 .plate-svg .K .acc text.mono { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(5, "SHARING A WORKSPACE · MADE-UP COMPANIES")}
<div class="pw" id="s09-pw">${ctx.plate("invite")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, mainSpread: 0.1, detSpread: 0.12, lblSpan: 1.0 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const reveal = (key, at, dur = 0.6) => {
      const g = svg.querySelector(".K-" + key);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,rect")), at, dur, 0.3, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.1 }, at + 0.15);
    };
    reveal("1", k.word(seg, "swap") - 0.2);
    reveal("2", k.word(seg, "fingerprints") - 0.35);
    reveal("3", k.word(seg, "invited") - 0.3);
    reveal("4", k.word(seg, "first") - 0.3);
    reveal("eq", k.word(seg, "matches") - 0.1, 0.4);
    reveal("5", k.word(seg, "cards", 1) - 0.05, 0.7);
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("swap") - 0.1, vol: 0.18 }, { name: "seal", at: ctx.word("matches") + 0.05, vol: 0.26 }];
  },
};
