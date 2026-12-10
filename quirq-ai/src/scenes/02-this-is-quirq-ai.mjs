// 02 · This is quirq_ai. The problem beat from 01 sinks to a ghost; the repository's name draws
// its outline on "quirq_ai" and fills; the README's own first line (README.md:8) rises on
// "cinematic"; the two-meter plate (after the whitepaper's Figure 1, lib/whitepaper.ts:57-63)
// engraves its token half on "site", and the quirq half, in the accent, on "second".

import { still, KEYED_CSS } from "./_kit.mjs";

const CROP = { x: 220, y: 170, w: 1380, h: 760 };
const M = { x: 330, y: 212, w: 1180 };

export default {
  id: "02",
  css: KEYED_CSS("s02", ["out"]) + `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s02 .ghost .mount::before, #s02 .ghost .mount::after { display: none; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 136px; height: 230px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 196px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 372px; text-align: center; font: italic var(--serif-w) 38px/1.25 var(--serif); color: var(--ink2); }
#s02 .pw { position: absolute; left: 240px; top: 38px; width: 1440px; height: 900px; }
`,
  html(ctx) {
    const m = still(ctx, "what-problem@2x.png", CROP, M, { id: "s02-g" });
    return `<div class="ghost" id="s02-ghost">${m.html}</div>
<div class="pw" id="s02-pw">${ctx.plate("meters")}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 230"><text x="960" y="178" text-anchor="middle">quirq_ai</text></svg></div>
<div class="dek" id="s02-dek">A cinematic, data-driven Next.js site for the unit of verified agent work.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the problem beat arrives as 01 left it and sinks to a faint ghost under the name, then
    // clears before the dek rises, so the dek never sits on the ghost's headline
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1.025, transformOrigin: "50% 50%" }, { opacity: 0.06, scale: 1.08, duration: 1.3, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { opacity: 0.06 }, { opacity: 0, duration: 0.75, ease: "none", immediateRender: false }, k.word(seg, "cinematic") - 0.95);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "quirq_ai");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.35);
    k.rise($("#s02-dek"), k.word(seg, "cinematic") - 0.15, { y: 14, dur: 0.8 });
    // the plate: the token half engraves on "site"
    const svg = el.querySelector(".plate-svg");
    const p0 = k.word(seg, "site") - 0.3;
    k.drawPlate(svg, p0, 2.6, { acc: false, lbl: 0.7, mainSpread: 0.28, detSpread: 0.3, lblSpan: 0.8 });
    // the quirq half, in the accent, on "second"
    const g = svg.querySelector(".K-out");
    if (g) {
      const at = k.word(seg, "second") - 0.15;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,ellipse,rect,polyline,polygon")), at, 0.7, 0.5, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.12 }, at + 0.45);
    }
  },
};
