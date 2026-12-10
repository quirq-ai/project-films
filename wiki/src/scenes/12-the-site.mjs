// 12 · The site (night). The build plate: the bot's snapshot commit on main, the Vercel build
// (npm ci, then npm run build, which is astro build && pagefind --site dist), and dist served as
// files at wiki.quirq.dev. Keyed on "commit", "static", "search", "no database", and last the
// timing of the newest commit: committed 21:45:48 UTC, live 49 seconds later.

import { PL } from "./_mount.mjs";
import { NOLIG } from "./_wiki.mjs";

export default {
  id: "12",
  css: `
${NOLIG}
#s12 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s12 .plate-svg .K { color: var(--link); }
#s12 .plate-svg .K text { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(8, "THE SITE")}
<div class="pw" id="s12-pw">${ctx.plate("build")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.8, mainSpread: 0.12, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s12-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "commit") - 0.12,
      2: k.word(seg, "static") - 0.12,
      3: k.word(seg, "search") - 0.12,
      4: k.word(seg, "no") - 0.1,
      5: k.word(seg, "database") + 0.65,
    };
    const spread = { 1: 0.25, 2: 0.15, 3: 0.15, 4: 0.5, 5: 0.15 };
    for (const n of [1, 2, 3, 4, 5]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,ellipse")), at[n], 0.55, spread[n], "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.15 }, at[n] + 0.2);
    }
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("database") + 0.85, vol: 0.16 }];
  },
};
