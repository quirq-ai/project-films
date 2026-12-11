// 04 · Three folders. FIG. 1: the three MDX folders (source.config.ts) and the four tabs they
// make, one sheet per page from the live sitemap (11 Dec 2026). The folders and four empty
// shelves engrave first; the total (K-5) draws on "tabs"; the guides folder's two arrows on
// "fill"; each shelf fills with its pages on the word that names it.

import { PL } from "./_kit.mjs";

export default {
  id: "04",
  css: `
#s04 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s04 .plate-svg .K { color: var(--ink); }
#s04 .plate-svg .K text { fill: var(--ink2); }
#s04 .plate-svg .K .mono { fill: var(--ink); }
#s04 .plate-svg .K-5 { color: var(--link); }
#s04 .plate-svg .K-5 text, #s04 .plate-svg .K-5 .mono { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(1, "THREE FOLDERS, FOUR TABS · SITEMAP, 11 DEC 2026")}
<div class="pw" id="s04-pw">${ctx.plate("folders")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: k.word(seg, "folders") - S, lblSpan: 0.8, mainSpread: 0.13, detSpread: 0.15 });
    tl.fromTo(el.querySelector("#s04-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const G = (n) => svg.querySelector(".K-" + n);
    const texts = (g) => Array.from(g.querySelectorAll("text"));
    const show = (g, at) => tl.fromTo(texts(g), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at);
    // the total, on "tabs"
    const tabs = k.word(seg, "tabs") - 0.05;
    k.draw(Array.from(G(5).querySelectorAll("path")), tabs, 0.7, 0, "power2.inOut");
    show(G(5), tabs + 0.3);
    // the guides folder's two arrows, on "fill"
    const fill = k.word(seg, "fill") - 0.15;
    k.draw([G(1).querySelector("path"), G(2).querySelector("path")], fill, 0.6, 0.25, "power2.inOut");
    // each shelf fills on its name
    const shelf = (n, at, spread) => {
      k.draw(Array.from(G(n).querySelectorAll("rect")), at, 0.3, spread, "power1.out");
      show(G(n), at + 0.1);
    };
    shelf(1, k.word(seg, "Guides", 1) - 0.2, 0.9);
    shelf(2, k.word(seg, "Launchpad") - 0.15, 0.45);
    const api = k.word(seg, "Space") - 0.1;
    k.draw([G(3).querySelector("path")], api, 0.5, 0, "power2.inOut");
    shelf(3, api + 0.25, 0.35);
    const res = k.word(seg, "research") - 0.15;
    k.draw([G(4).querySelector("path")], res, 0.5, 0, "power2.inOut");
    shelf(4, res + 0.25, 0.45);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("tabs"), vol: 0.18 },
      { name: "page", at: ctx.word("Guides", 1) - 0.1, vol: 0.14 },
    ];
  },
};
