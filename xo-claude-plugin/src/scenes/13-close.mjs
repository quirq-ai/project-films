// 13 · Close. The hook's route returns whole, as a ghost, drifting back. "One sentence in." on
// "One", "A live URL out." on "live"; "no password in the chat", in the accent with a padlock, on
// "password" (the HUD badge glows); the plugin's icon and its name, typeset (outline drawn on "XO",
// then filled); the HUD returns to STEPS 6 on "One"; the install command and the repo after "Code"; the
// maker's credit (MADE BY QuirqAI, with the q mark) when the line ends. Then stillness while the
// music resolves.

import { PL } from "./_mount.mjs";

export default {
  id: "13",
  css: `
#s13 .ghost { position: absolute; inset: 0; }
#s13 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s13 .plate-svg .K { color: var(--ink); }
#s13 .plate-svg .K text { fill: var(--ink2); }
#s13 .plate-svg .K-6 { color: var(--link); }
#s13 .plate-svg .K-6 text { fill: var(--link); }
#s13 .tag { position: absolute; left: 0; right: 0; top: 196px; display: flex; justify-content: center; gap: 22px; font: italic var(--serif-w) 50px/1.1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s13 .np { position: absolute; left: 0; right: 0; top: 276px; display: flex; justify-content: center; align-items: center; gap: 12px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--link); }
#s13 .np svg { width: 22px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s13 .tile { position: absolute; left: 912px; top: 334px; width: 96px; height: 96px; border-radius: 23px; background: var(--ink); box-shadow: 0 18px 40px -22px rgba(28,27,24,.55); }
#s13 .tile img { position: absolute; left: 8px; top: 8px; width: 80px; height: 80px; }
#s13 .wm { position: absolute; left: 0; right: 0; top: 440px; height: 150px; }
#s13 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s13 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 112px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s13 .urls { position: absolute; left: 0; right: 0; top: 628px; display: flex; justify-content: center; gap: 26px; }
#s13 .url { display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 26px/1 "JetBrains Mono", monospace; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s13 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s13 .credit { position: absolute; left: 50%; top: 790px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s13 .credit svg { width: 30px; height: 30px; }
#s13 .credit .tile2 { fill: var(--ink); }
#s13 .credit .q { fill: var(--bg); }
#s13 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s13 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const lock = `<svg viewBox="0 0 22 24"><rect x="3" y="10" width="16" height="12" rx="3"/><path d="M7 10V7a4 4 0 0 1 8 0v3"/></svg>`;
    const plug = `<svg viewBox="0 0 24 24"><path d="M9 3v5M15 3v5M6.5 8h11v3.5a5.5 5.5 0 0 1-11 0z"/><path d="M12 17v4"/></svg>`;
    const repo = `<svg viewBox="0 0 24 24"><path d="M6 3.5h12.5v17H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2z"/><path d="M4 16.5a2 2 0 0 1 2-2h12.5"/><path d="M9 3.5v7l2-1.5 2 1.5v-7"/></svg>`;
    return `<div class="ghost" id="s13-ghost"><div class="pw">${ctx.plate("route")}</div></div>
<div class="tag"><span id="s13-t1">One sentence in.</span><span id="s13-t2">A live URL out.</span></div>
<div class="np" id="s13-np">${lock}NO PASSWORD IN THE CHAT</div>
<div class="tile" id="s13-tile"><img src="assets/brand/plugin-icon.png" alt=""></div>
<div class="wm" id="s13-wm"><svg viewBox="0 0 1920 150"><text x="960" y="116" text-anchor="middle">XO plugin for Claude Code</text></svg></div>
<div class="urls"><div class="url" id="s13-u1">${plug}/plugin install xo@xo-builders</div><div class="url" id="s13-u2">${repo}github.com/quirq-ai/xo-claude-plugin</div></div>
<div class="credit" id="s13-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile2" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the hook's route returns as a ghost, drifting back
    tl.fromTo($("#s13-ghost"), { opacity: 0, scale: 1.1, transformOrigin: "50% 55%" }, { opacity: 0.09, scale: 1.04, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s13-ghost"), { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    k.rise($("#s13-t1"), k.word(seg, "One") - 0.12, { y: 14, dur: 0.7 });
    k.counter(k.word(seg, "One") - 0.1, "STEPS", 6, 0.8); // the hook's six steps, called back
    k.rise($("#s13-t2"), k.word(seg, "live") - 0.15, { y: 14, dur: 0.7 });
    const pw = k.word(seg, "password");
    k.rise($("#s13-np"), pw - 0.15, { y: 10, dur: 0.6 });
    k.pulseMeter(pw, 1.2);
    // the name
    const b = k.word(seg, "XO");
    const text = $("#s13-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, b - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, b + 0.6);
    tl.fromTo($("#s13-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, b - 0.35);
    k.pop($("#s13-tile"), b - 0.3, { from: 0.7 });
    // the install command and the repo, then the credit
    const code = k.word(seg, "Code");
    k.rise([$("#s13-u1"), $("#s13-u2")], code + 0.15, { y: 16, dur: 0.7, stagger: 0.18 });
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s13-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("XO") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.word("Code") + 0.15, vol: 0.2 }];
  },
};
