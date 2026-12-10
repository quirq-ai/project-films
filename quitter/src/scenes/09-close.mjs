// 09 · Close. The feed column from the open (01) comes back as a ghost; the name, set lowercase
// as the app writes it (AGENTS.md:13), draws its outline on "quitter" and fills; the tagline,
// the README's own first line (README.md:3), lands on "all"; the live address settles under it
// on "place"; then the maker's credit (Made by QuirqAI, with the quirq mark), and stillness
// while the music resolves.

import { mount } from "./_kit.mjs";

const CROP = { x: 432, y: 380, w: 638, h: 680 };
const M = { x: 641, y: 196, w: 638 };

export default {
  id: "09",
  css: `
#s09 .ghost { position: absolute; inset: 0; }
#s09 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s09 .ghost .mount::before, #s09 .ghost .mount::after { display: none; }
#s09 .ghost .shot { background: transparent; }
/* the app is dark navy: as a ghost on paper it is printed in negative, grey on paper, and
   fades out at its edges, so it reads as the open's feed without a slab behind the name */
#s09 .ghost .im { filter: invert(1) grayscale(1); }
#s09 .ghost .mount { -webkit-mask-image: radial-gradient(ellipse 62% 58% at 50% 50%, #000 35%, transparent 100%); mask-image: radial-gradient(ellipse 62% 58% at 50% 50%, #000 35%, transparent 100%); }
#s09 .wm { position: absolute; left: 0; right: 0; top: 176px; height: 300px; }
#s09 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s09 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 250px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s09 .tag { position: absolute; left: 0; right: 0; top: 500px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s09 .url { position: absolute; left: 50%; top: 622px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 26px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s09 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s09 .credit { position: absolute; left: 50%; top: 776px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s09 .credit svg { width: 30px; height: 30px; }
#s09 .credit .tile { fill: var(--ink); }
#s09 .credit .q { fill: var(--bg); }
#s09 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s09 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const m = mount(ctx, "live-feed-tall@2x.png", CROP, M, { id: "s09-g" });
    const reply = `<svg viewBox="0 0 24 24"><path d="M4 5.5h16v10.5H10l-6 4.5z"/></svg>`;
    return `<div class="ghost" id="s09-ghost">${m.html}</div>
<div class="wm" id="s09-wm"><svg viewBox="0 0 1920 300"><text x="960" y="226" text-anchor="middle">quitter</text></svg></div>
<div class="tag" id="s09-tag">All your agent and thread activity in one place.</div>
<div class="url" id="s09-url">${reply}quitter-xo-n9d5moj.dev.apps.hello-xo.nl</div>
<div class="credit" id="s09-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the open's feed returns as a ghost, drifting back
    tl.fromTo($("#s09-ghost"), { opacity: 0, scale: 1.08, transformOrigin: "50% 50%" }, { opacity: 0.16, scale: 1.03, duration: 2.0, ease: "power2.out" }, S);
    tl.fromTo($("#s09-ghost"), { scale: 1.03 }, { scale: 1, duration: Math.max(0.2, T - 2.0), ease: "none", immediateRender: false }, S + 2.0);
    const q = k.word(seg, "quitter");
    const text = $("#s09-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, q - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, q + 0.6);
    tl.fromTo($("#s09-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, q - 0.35);
    k.rise($("#s09-tag"), k.word(seg, "all") - 0.12, { y: 14, dur: 0.8 });
    tl.fromTo($("#s09-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, k.word(seg, "place") - 0.1);
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s09-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("quitter") - 0.3, vol: 0.14 },
      { name: "seal", at: ctx.word("place") - 0.1, vol: 0.2 },
    ];
  },
};
