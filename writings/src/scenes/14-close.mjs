// 14 · Close. Dawn returns over the hook's figure from 01, plain while "drawn by hand" is said,
// then a ghost; the site's own
// promise (the live index's dek) rises on "hand"; the name draws its outline on "Writings"
// and fills; then the live address, and the maker's credit as the site and README give it
// (Suraj Sharma · XO Labs). Then stillness on the address while the music resolves.

import { mount } from "./_mount.mjs";

const CROP = { x: 330, y: 362, w: 1125, h: 556 };
const M = { x: 160, y: 222, w: 1240 };

export default {
  id: "14",
  css: `
#s14 .ghost { position: absolute; inset: 0; }
#s14 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s14 .ghost .mount::before, #s14 .ghost .mount::after { display: none; }
#s14 .wm { position: absolute; left: 0; right: 0; top: 176px; height: 300px; }
#s14 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s14 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 240px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 3200; paint-order: stroke; }
#s14 .tag { position: absolute; left: 0; right: 0; top: 500px; text-align: center; font: italic var(--serif-w) 40px/1.25 var(--serif); color: var(--ink2); }
#s14 .url { position: absolute; left: 50%; top: 626px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 25px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s14 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s14 .credit { position: absolute; left: 50%; top: 772px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 16px; padding: 8px 24px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s14 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s14 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const m = mount(ctx, "wiq-path@2x.png", CROP, M, { id: "s14-g" });
    const doc = `<svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 15.5h6"/></svg>`;
    return `<div class="ghost" id="s14-ghost">${m.html}</div>
<div class="wm" id="s14-wm"><svg viewBox="0 0 1920 300"><text x="960" y="230" text-anchor="middle">Writings</text></svg></div>
<div class="tag" id="s14-tag">Figures are hand-made and claims carry their epistemic status.</div>
<div class="url" id="s14-url">${doc}ws-writings-xo-9pglq4j.dev.apps.hello-xo.nl</div>
<div class="credit" id="s14-credit"><span class="by">WRITTEN BY</span><span class="name">Suraj Sharma · XO Labs</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the figure from the open comes back plainly while "drawn by hand" is said, then recedes
    // to a ghost under the tagline and the name
    const ghost = $("#s14-ghost");
    const hand = k.word(seg, "hand");
    tl.fromTo(ghost, { opacity: 0, scale: 1.08, transformOrigin: "50% 50%" }, { opacity: 0.5, scale: 1.04, duration: 1.1, ease: "power2.out" }, S);
    tl.fromTo(ghost, { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 1.1), ease: "none", immediateRender: false }, S + 1.1);
    tl.fromTo(ghost, { opacity: 0.5 }, { opacity: 0.12, duration: 1.0, ease: "power1.inOut", immediateRender: false }, hand - 0.25);
    k.rise($("#s14-tag"), hand - 0.1, { y: 14, dur: 0.8 });
    const w = k.word(seg, "Writings");
    const text = $("#s14-wm text");
    tl.fromTo(text, { strokeDashoffset: 3200, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w - 0.4);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, w + 0.55);
    tl.fromTo($("#s14-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, w - 0.4);
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s14-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, end + 0.05);
    tl.fromTo($("#s14-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.75);
  },
  sfx(ctx) {
    const end = ctx.seg.voStart + ctx.seg.vo.duration;
    return [{ name: "pencil", at: ctx.word("Writings") - 0.35, vol: 0.14 }, { name: "seal", at: end + 0.05, vol: 0.2 }];
  },
};
