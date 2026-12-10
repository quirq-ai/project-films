// 02 · quirq docs. The hook's terminal stays as 01 left it (its last recorded frame, as a still)
// and sinks to a ghost; the name draws its outline on "quirq" and fills; the home page's own
// headline (docs-home.tsx:80) sets under it: "qq and xo," on "qq", "one command at a time." on
// "one".

import { still, HOOK_CROP, HOOK_M } from "./_kit.mjs";

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 250px; height: 260px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 220px; letter-spacing: -2px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.6; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 560px; text-align: center; font: italic var(--serif-w) 56px/1.25 var(--serif); color: var(--ink2); }
#s02 .dek span { display: inline-block; }
`,
  html(ctx) {
    const g = still(ctx, "pick-end@2x.png", HOOK_CROP, HOOK_M, { id: "s02-g", capW: 1104 });
    return `<div class="ghost" id="s02-ghost">${g.html}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 260"><text x="960" y="200" text-anchor="middle">quirq docs</text></svg></div>
<div class="dek"><span id="s02-d1">qq and xo,</span> <span id="s02-d2">one command at a time.</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the terminal arrives as 01 left it, then sinks to a ghost before the name draws
    tl.fromTo($("#s02-ghost"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.06, duration: 1.1, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { opacity: 1 }, { opacity: 0.1, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s02-ghost"), { scale: 1.06 }, { scale: 1.09, duration: Math.max(0.2, T - 1.1), ease: "none", immediateRender: false }, S + 1.1);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "quirq");
    tl.fromTo($("#s02-wm"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, w0 - 0.3);
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.3);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.3);
    k.rise($("#s02-d1"), k.word(seg, "qq") - 0.12, { y: 14, dur: 0.7 });
    k.rise($("#s02-d2"), k.word(seg, "one") - 0.12, { y: 14, dur: 0.7 });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("quirq") - 0.3, vol: 0.14 }];
  },
};
