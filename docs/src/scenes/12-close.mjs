// 12 · Close. The hook's terminal returns as a ghost, drifting back; the two ways in set on
// their words (pick a command on "Pick", type one on "type"); the name draws its outline on
// "quirq" and fills (the HUD returns to COMMANDS 46); the home page's headline on "qq"; the live
// address after "time"; the maker's credit settles under it (MADE BY QuirqAI, with the q mark).
// Then stillness while the music resolves.

import { still, HOOK_CROP, HOOK_M } from "./_kit.mjs";

export default {
  id: "12",
  css: `
#s12 .ghost { position: absolute; inset: 0; }
#s12 .ways { position: absolute; left: 0; right: 0; top: 196px; display: flex; justify-content: center; align-items: center; gap: 22px; }
#s12 .way { height: 54px; display: flex; align-items: center; gap: 12px; padding: 0 26px; border: 2px solid var(--line); border-radius: 27px; background: var(--surface); font: 400 27px/1 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
#s12 .way svg { width: 26px; height: 26px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s12 .ways .or { font: italic var(--serif-w) 30px/1 var(--serif); color: var(--muted); }
#s12 .wm { position: absolute; left: 0; right: 0; top: 270px; height: 260px; }
#s12 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s12 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 220px; letter-spacing: -2px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.6; stroke-dasharray: 2600; paint-order: stroke; }
#s12 .tag { position: absolute; left: 0; right: 0; top: 560px; text-align: center; font: italic var(--serif-w) 52px/1.2 var(--serif); color: var(--ink2); }
#s12 .url { position: absolute; left: 50%; top: 668px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 14px 30px 14px 26px; border: 2px solid var(--link); border-radius: 999px; font: 500 30px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s12 .url svg { width: 26px; height: 26px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s12 .credit { position: absolute; left: 50%; top: 790px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s12 .credit svg { width: 30px; height: 30px; }
#s12 .credit .tile { fill: var(--ink); }
#s12 .credit .q { fill: var(--bg); }
#s12 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s12 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const g = still(ctx, "pick-end@2x.png", HOOK_CROP, HOOK_M, { id: "s12-g", capW: 1104 });
    const tap = `<svg viewBox="0 0 24 24"><path d="M9 11.5V5a1.6 1.6 0 0 1 3.2 0v5.5"/><path d="M12.2 10V8.6a1.6 1.6 0 0 1 3.2 0V11"/><path d="M15.4 10.2a1.6 1.6 0 0 1 3.2 0V15a6 6 0 0 1-6 6h-1.2a6 6 0 0 1-5-2.7L4 14.6a1.5 1.5 0 0 1 2.5-1.7L9 15.5"/></svg>`;
    const keys = `<svg viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.01M9 10h.01M12 10h.01M15 10h.01M18 10h.01M7.5 14h9"/></svg>`;
    const globe = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z"/></svg>`;
    return `<div class="ghost" id="s12-ghost">${g.html}</div>
<div class="ways"><div class="way" id="s12-w1">${tap}pick a command</div><span class="or" id="s12-or">or</span><div class="way" id="s12-w2">${keys}type one</div></div>
<div class="wm" id="s12-wm"><svg viewBox="0 0 1920 260"><text x="960" y="200" text-anchor="middle">quirq docs</text></svg></div>
<div class="tag" id="s12-tag">qq and xo, one command at a time.</div>
<div class="url" id="s12-url">${globe}docs.quirq.dev</div>
<div class="credit" id="s12-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the hook's terminal returns as a ghost, drifting back
    tl.fromTo($("#s12-ghost"), { opacity: 0, scale: 1.1, transformOrigin: "50% 50%" }, { opacity: 0.1, scale: 1.04, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s12-ghost"), { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    // the two ways in, on their words
    k.rise($("#s12-w1"), k.word(seg, "Pick") - 0.15, { y: 14, dur: 0.6, ease: "back.out(1.6)" });
    k.fade($("#s12-or"), k.word(seg, "or") - 0.1, 0.3);
    k.rise($("#s12-w2"), k.word(seg, "type") - 0.15, { y: 14, dur: 0.6, ease: "back.out(1.6)" });
    // the name
    const b = k.word(seg, "quirq");
    const text = $("#s12-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, b - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, b + 0.6);
    tl.fromTo($("#s12-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, b - 0.35);
    k.counter(b, "COMMANDS", 46, 0.8);
    k.rise($("#s12-tag"), k.word(seg, "qq") - 0.12, { y: 14, dur: 0.8 });
    // the address, then the credit
    const time = k.word(seg, "time");
    tl.fromTo($("#s12-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, time + 0.15);
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s12-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("quirq") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.word("time") + 0.15, vol: 0.2 }];
  },
};
