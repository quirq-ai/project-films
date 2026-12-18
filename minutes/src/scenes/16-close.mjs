// 16 · Close. The made-up call from 01 returns as a ghost (its drawing only, no words); the name draws its outline on
// "Minutes" and fills; the README's own promise lands under it as the summary begins; the
// repository's address arrives on "computer"; the maker's credit settles under it (Made by
// QuirqAI, with the quirq mark). Then stillness while the music resolves.

import { PL } from "./_mount.mjs";

export default {
  id: "16",
  css: `
#s16 .ghost { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s16 .ghost .plate-svg { color: var(--ink2); }
#s16 .ghost text, #s16 .ghost .K-ex, #s16 .ghost .L-con { display: none; }
#s16 .wm { position: absolute; left: 0; right: 0; top: 176px; height: 300px; }
#s16 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s16 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 250px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2800; paint-order: stroke; }
#s16 .tag { position: absolute; left: 160px; right: 160px; top: 500px; text-align: center; font: italic var(--serif-w) 44px/1.25 var(--serif); color: var(--ink2); }
#s16 .url { position: absolute; left: 50%; top: 628px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s16 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s16 .credit { position: absolute; left: 50%; top: 776px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s16 .credit svg { width: 30px; height: 30px; }
#s16 .credit .tile { fill: var(--ink); }
#s16 .credit .q { fill: var(--bg); }
#s16 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s16 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const code = `<svg viewBox="0 0 24 24"><path d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5"/></svg>`;
    return `<div class="ghost" id="s16-ghost">${ctx.plate("call")}</div>
<div class="wm" id="s16-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">Minutes</text></svg></div>
<div class="tag" id="s16-tag">Records your calls, screens and voice notes, and writes down what was said.</div>
<div class="url" id="s16-url">${code}github.com/quirq-ai/minutes</div>
<div class="credit" id="s16-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s16-ghost"), { opacity: 0, scale: 1.08, transformOrigin: "50% 50%" }, { opacity: 0.08, scale: 1.03, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s16-ghost"), { scale: 1.03 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    const m = k.word(seg, "Minutes");
    const text = $("#s16-wm text");
    // the outline starts tracing at the cut, so the frame never waits empty for the word
    const o = Math.min(m - 0.4, S + 0.15);
    tl.fromTo(text, { strokeDashoffset: 2800, fillOpacity: 0 }, { strokeDashoffset: 0, duration: m + 0.9 - o, ease: "power2.inOut" }, o);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, m + 0.55);
    tl.fromTo($("#s16-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, o);
    k.rise($("#s16-tag"), k.word(seg, "Two") - 0.15, { y: 14, dur: 0.8 });
    tl.fromTo($("#s16-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, k.word(seg, "computer") - 0.3);
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s16-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("Minutes") - 0.35, vol: 0.14 },
      { name: "seal", at: ctx.word("computer") - 0.25, vol: 0.2 },
    ];
  },
};
