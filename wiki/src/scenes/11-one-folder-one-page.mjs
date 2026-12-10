// 11 · One folder, one page (night). The page plate, galileo as the example: every folder of the
// clone becomes one markdown page (a folder's path joined with "__"), skipping 24 names such as
// .git and node_modules; the page for src lists its four files, each with a short description and
// a link line; on the right, the fixed rules for each kind of file, with the snapshot's counts
// (7,202 files). Keyed on "becomes", "page", "every file", "fixed rules" and, last, the stamp on
// "not a language model".

import { PL } from "./_mount.mjs";
import { NOLIG } from "./_wiki.mjs";

export default {
  id: "11",
  css: `
${NOLIG}
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s11 .plate-svg .K { color: var(--link); }
#s11 .plate-svg .K text { fill: var(--ink); }
#s11 .plate-svg .K-5 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(7, "ONE FOLDER, ONE PAGE")}
<div class="pw" id="s11-pw">${ctx.plate("pages")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.8, mainSpread: 0.12, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s11-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "becomes") - 0.12,
      2: k.word(seg, "page") - 0.1,
      3: k.word(seg, "every") - 0.1,
      4: k.word(seg, "fixed") - 0.12,
      5: k.word(seg, "not") - 0.1,
    };
    const spread = { 1: 0.5, 2: 0.15, 3: 0.6, 4: 0.3, 5: 0.15 };
    for (const n of [1, 2, 3, 4, 5]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect")), at[n], 0.55, spread[n], "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.08 }, at[n] + 0.2);
    }
    const stamp = svg.querySelector(".K-5");
    if (stamp) tl.fromTo(stamp, { scale: 1.08, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.5, ease: "back.out(2)" }, at[5] + 0.1);
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("not") + 0.15, vol: 0.24 }];
  },
};
