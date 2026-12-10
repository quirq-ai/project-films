// 09 · Close. The desktop's two columns of icons from 01 return as a ghost, drifting back;
// the name draws its outline from the scene's first moment and fills on "quirq.dev"; the
// site's own line (README.md:7, the Home window's greeting) lands on "everything"; the live
// address arrives on "space"; the maker's credit settles under it after the line (Made by
// QuirqAI, with the quirq mark), with the desktop's debt to PostHog (README.md:30,
// LICENSING.md). The HUD counts the icons once more, the callback to the open. Then
// stillness while the music resolves.

import { still } from "./_kit.mjs";

const IMG = { w: 3200, h: 2000 };
const CROP = { x: 0, y: 0, w: 3200, h: 2000 };
const M = { x: 360, y: 170, w: 1200 };

export default {
  id: "09",
  css: `
#s09 .ghost { position: absolute; inset: 0; }
#s09 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s09 .ghost .mount::before, #s09 .ghost .mount::after { display: none; }
#s09 .ghost .mount { -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 9%, transparent 17%, transparent 83%, #000 91%, #000 100%); mask-image: linear-gradient(90deg, #000 0%, #000 9%, transparent 17%, transparent 83%, #000 91%, #000 100%); }
#s09 .wm { position: absolute; left: 0; right: 0; top: 196px; height: 260px; }
#s09 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s09 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 210px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s09 .tag { position: absolute; left: 0; right: 0; top: 500px; text-align: center; font: italic var(--serif-w) 48px/1.2 var(--serif); color: var(--ink2); }
#s09 .url { position: absolute; left: 50%; top: 622px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s09 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s09 .credit { position: absolute; left: 50%; top: 764px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s09 .credit svg { width: 30px; height: 30px; }
#s09 .credit .tile { fill: var(--ink); }
#s09 .credit .q { fill: var(--bg); }
#s09 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s09 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
#s09 .debt { position: absolute; left: 0; right: 0; top: 836px; text-align: center; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const g = still(ctx, "desk@2x.png", IMG, CROP, M, { id: "s09-g" });
    const globe = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/></svg>`;
    return `<div class="ghost" id="s09-ghost">${g.html}</div>
<div class="wm" id="s09-wm"><svg viewBox="0 0 1920 260"><text x="960" y="200" text-anchor="middle">quirq.dev</text></svg></div>
<div class="tag" id="s09-tag">Everything quirq builds. One little space.</div>
<div class="url" id="s09-url">${globe}www.quirq.dev</div>
<div class="credit" id="s09-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>
<div class="debt" id="s09-debt">DESKTOP INTERFACE ADAPTED FROM POSTHOG.COM</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the desktop returns as a ghost, drifting back
    tl.fromTo($("#s09-ghost"), { opacity: 0, scale: 1.08, transformOrigin: "50% 50%" }, { opacity: 0.2, scale: 1.03, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s09-ghost"), { scale: 1.03 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    const q = k.word(seg, "quirq.dev:");
    const text = $("#s09-wm text");
    // the outline starts drawing as the scene opens (the line starts a second in), so the
    // frame is never empty; it fills on the word
    const w0 = Math.min(q - 0.35, S + 0.25);
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: q + 0.65 - w0, ease: "power2.inOut" }, w0);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, q + 0.45);
    tl.fromTo($("#s09-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.4, ease: "expo.out" }, w0);
    k.rise($("#s09-tag"), k.word(seg, "everything") - 0.12, { y: 14, dur: 0.8 });
    const sp = k.word(seg, "space.");
    tl.fromTo($("#s09-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, sp - 0.15);
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s09-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
    k.fade($("#s09-debt"), end + 0.9, 0.8);
    k.counter(S + 0.4, "ICONS", 0, 0.01);
    k.counter(S + 0.5, "ICONS", 17, 1.6);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: Math.min(ctx.word("quirq.dev:") - 0.3, ctx.seg.start + 0.3), vol: 0.14 }, { name: "seal", at: ctx.word("space.") - 0.1, vol: 0.2 }];
  },
};
