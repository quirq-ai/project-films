// 11 · This browser (night). The browser plate: the window engraves, Esri's tiles come in as
// GETs; the storage key quirq-earth-v1 and its JSON (the value read back live after our
// save, abridged where marked) on "storage"; the settings dialog's own words, "Saved on this
// device. No account needed.", on "account"; the GeoJSON export leaving as a file the page
// builds itself (places-to-go.geojson) on "GeoJSON".

import { PL } from "./_kit.mjs";

export default {
  id: "11",
  css: `
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s11 .plate-svg .K { color: var(--ink); }
#s11 .plate-svg .K text { fill: var(--ink2); }
#s11 .plate-svg .K-key { color: var(--link); }
#s11 .plate-svg .K-key text:first-of-type { fill: var(--link); }
#s11 .plate-svg .K-account text { fill: var(--ink); }
#s11 .plate-svg .K-export { color: var(--link); }
#s11 .plate-svg .K-export text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(8, "IN THIS BROWSER · ONE STORAGE KEY")}
<div class="pw" id="s11-pw">${ctx.plate("browser")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.0, mainSpread: 0.12, detSpread: 0.2 });
    tl.fromTo(el.querySelector("#s11-pw"), { scale: 1.02, transformOrigin: "45% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const show = (key, at, stagger = 0.06) => {
      const g = svg.querySelector(".K-" + key);
      if (!g) return;
      const strokes = Array.from(g.querySelectorAll("path,circle,line,rect"));
      if (strokes.length) k.draw(strokes, at, 0.55, 0.12, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0, y: 5 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger }, at + 0.15);
    };
    show("key", k.word(seg, "storage") - 0.25, 0.07);
    show("account", k.word(seg, "account") - 0.2);
    show("export", k.word(seg, "GeoJSON") - 0.2, 0.1);
  },
};
