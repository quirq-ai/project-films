// 04 · From a list to icons. The catalog plate: the frames, the snapshot and the build engrave
// first; the live list from GitHub draws on "live" (58 repos, 10 Dec 2026); the mapping's
// icon line and the tile's glyph on "glyph"; the color line and the tile's tint on "colour";
// the launchUrl, the isDesktopApp filter and the other 41 on "website"; the seventeen icons
// and the accent arrow into the desktop on "icons", where the HUD turns back to ICONS.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "04",
  css: KEYED_CSS("s04") + `
#s04 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s04 .plate-svg .K-5 { color: var(--link); }
#s04 .plate-svg .K-5 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(3, "FROM A LIST TO ICONS")}
<div class="pw" id="s04-pw">${ctx.plate("catalog")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const icons = k.word(seg, "icons");
    k.drawPlate(svg, S, T, { acc: icons - 0.2, lbl: 0.8, mainSpread: 0.12, detSpread: 0.12 });
    tl.fromTo(el.querySelector("#s04-pw"), { scale: 1.015, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "live") - 0.1,
      2: k.word(seg, "glyph") - 0.12,
      3: k.word(seg, "colour") - 0.12,
      4: k.word(seg, "website") - 0.15,
      5: icons - 0.1,
    };
    for (const n of [1, 2, 3, 4, 5]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,line")), at[n], 0.55, n === 5 ? 0.5 : 0.18, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at[n] + 0.15);
    }
    k.counter(icons - 0.12, "ICONS", 0, 0.01);
    k.counter(icons - 0.1, "ICONS", 17, 0.9);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("icons") - 0.1, vol: 0.16 }];
  },
};
