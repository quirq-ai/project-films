// 02 · This is galileo. The Sources page from 01 sinks to a ghost; the name draws its outline
// on "galileo" and fills; package.json's own description sits under it. Then the two kinds
// open, one at a time, under the same bar (LOCAL RUN captures): Acme Notes, the sample app on
// its port, on "app", and plan.md from the notes folder on "file". The bar is ringed on
// "bar" and named: telescope.

import { mount, ring, SOURCES } from "./_mount.mjs";

const CROP = { x: 0, y: 0, w: 1440, h: 290 };
const M = { x: 260, y: 540, w: 1400 };

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s02 .ghost .mount::before, #s02 .ghost .mount::after { display: none; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 140px; height: 260px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 200px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 392px; text-align: center; font: italic var(--serif-w) 40px/1.25 var(--serif); color: var(--ink2); }
#s02 #s02-m .im1 { opacity: 0; }
#s02 .callout-label { text-align: right; }
`,
  html(ctx) {
    const g = mount(ctx, SOURCES.file, SOURCES.CROP, SOURCES.M, { id: "s02-g" });
    const m = mount(ctx, ["b0-acme-home@2x.png", "b4-plan@2x.png"], CROP, M, { id: "s02-m" });
    const rb = ring(m, "s02-rb", [3, 3, 1437, 45], 3, 10);
    return `<div class="ghost" id="s02-ghost">${g.html}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 260"><text x="960" y="190" text-anchor="middle">galileo</text></svg></div>
<div class="dek" id="s02-dek">Ports and files as sources, each at its own address.</div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${rb.svg}</svg>
<div class="callout-label" id="s02-tb" style="right:${1920 - rb.x1}px;top:${rb.y0 - 52}px">telescope, galileo's bar</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the Sources page arrives as 01 left it, then sinks to a ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1, transformOrigin: "50% 50%" }, { opacity: 0.06, scale: 1.06, duration: 1.4, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.06 }, { scale: 1.09, duration: Math.max(0.2, T - 1.4), ease: "none", immediateRender: false }, S + 1.4);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "galileo");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.35);
    k.rise($("#s02-dek"), k.word(seg, "inspector") - 0.1, { y: 14, dur: 0.8 });
    // one at a time, under the same bar
    tl.fromTo($("#s02-m"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, k.word(seg, "every") - 0.25);
    tl.fromTo($("#s02-m .im1"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, k.word(seg, "file") - 0.1);
    const bar = k.word(seg, "bar");
    k.draw([$("#s02-rb")], bar - 0.3, 0.6, 0, "power2.inOut");
    k.rise($("#s02-tb"), bar + 0.1, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("galileo") - 0.3, vol: 0.14 },
      { name: "tick", at: ctx.word("file") - 0.1, vol: 0.2 },
    ];
  },
};
