// 09 · Close. The repo's screenshot returns as a ghost; Euler's avatar settles and the name
// draws on "Euler"; the README's own line (README.md:6) lands phrase by phrase on "apps",
// "home" and "dock"; the repository's address follows; the maker's credit settles under it
// (Made by QuirqAI, with the quirq mark). Then stillness while the music resolves.

import { mount } from "./_mount.mjs";

const CROP = { x: 110, y: 96, w: 1206, h: 904 };
const M = { x: 514, y: 200, w: 892 };

export default {
  id: "09",
  css: `
#s09 .ghost { position: absolute; inset: 0; filter: blur(3px); }
#s09 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s09 .ghost .mount::before, #s09 .ghost .mount::after { display: none; }
#s09 .av { position: absolute; left: 916px; top: 176px; width: 88px; height: 88px; border-radius: 22px; box-shadow: 0 18px 36px -20px rgba(28,27,24,.5); }
#s09 .wm { position: absolute; left: 0; right: 0; top: 252px; height: 250px; }
#s09 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s09 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 210px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s09 .tag { position: absolute; left: 0; right: 0; top: 520px; display: flex; justify-content: center; gap: 0.32em; font: italic var(--serif-w) 48px/1.2 var(--serif); color: var(--ink2); }
#s09 .url { position: absolute; left: 50%; top: 640px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s09 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s09 .credit { position: absolute; left: 50%; top: 768px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s09 .credit svg { width: 30px; height: 30px; }
#s09 .credit .tile { fill: var(--ink); }
#s09 .credit .q { fill: var(--bg); }
#s09 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s09 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const m = mount(ctx, "repo-home.png", CROP, M, { id: "s09-g" });
    const repo = `<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9.5 12.5L8 14l1.5 1.5M14.5 12.5L16 14l-1.5 1.5"/></svg>`;
    return `<div class="ghost" id="s09-ghost">${m.html}</div>
<img class="av" id="s09-av" src="assets/icons/euler-avatar.svg" alt="">
<div class="wm" id="s09-wm"><svg viewBox="0 0 1920 250"><text x="960" y="200" text-anchor="middle">Euler</text></svg></div>
<div class="tag"><span id="s09-t1">Your apps.</span><span id="s09-t2">One home.</span><span id="s09-t3">One dock.</span></div>
<div class="url" id="s09-url">${repo}github.com/quirq-ai/euler</div>
<div class="credit" id="s09-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s09-ghost"), { opacity: 0, scale: 1.16, transformOrigin: "50% 50%" }, { opacity: 0.05, scale: 1.08, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s09-ghost"), { scale: 1.08 }, { scale: 1.03, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    const b = k.word(seg, "euler");
    k.pop($("#s09-av"), b - 0.5, { from: 0.7, dur: 0.6 });
    const text = $("#s09-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, b - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, b + 0.5);
    tl.fromTo($("#s09-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, b - 0.35);
    k.rise($("#s09-t1"), k.word(seg, "apps") - 0.3, { y: 12, dur: 0.6 });
    k.rise($("#s09-t2"), k.word(seg, "home") - 0.25, { y: 12, dur: 0.6 });
    k.rise($("#s09-t3"), k.word(seg, "dock") - 0.25, { y: 12, dur: 0.6 });
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s09-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, k.word(seg, "dock") + 0.35);
    tl.fromTo($("#s09-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.5);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("euler") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.word("dock") + 0.3, vol: 0.18 }];
  },
};
