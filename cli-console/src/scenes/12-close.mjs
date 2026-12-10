// 12 · Close. The manual page of the open returns as a ghost (the callback); on "cli" the
// name draws its outline and fills; the tagline (README:3) rises on its own words; the
// address the README gives (npm run dev, then 127.0.0.1:4320; README:26-32) sits under it;
// the maker's credit settles after the line (MADE BY QuirqAI, with the q mark). Then
// stillness while the music resolves.

import { term, termCss } from "./_term.mjs";

const TAG = ["Your", "command-line", "tools,", "in", "one", "local", "workspace."];

export default {
  id: "12",
  css: `${termCss("#s12")}
#s12 .ghost { position: absolute; inset: 0; }
#s12 .ghost .term { box-shadow: none; }
#s12 .wm { position: absolute; left: 0; right: 0; top: 176px; height: 300px; }
#s12 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s12 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 230px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s12 .tag { position: absolute; left: 0; right: 0; top: 500px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s12 .tag span { display: inline-block; margin: 0 6px; }
#s12 .url { position: absolute; left: 50%; top: 622px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 26px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s12 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s12 .url em { font-style: normal; color: var(--ink2); }
#s12 .credit { position: absolute; left: 50%; top: 810px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s12 .credit svg { width: 30px; height: 30px; }
#s12 .credit .tile { fill: var(--ink); }
#s12 .credit .q { fill: var(--bg); }
#s12 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s12 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const run = `<svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="M6.5 10l3 2.5-3 2.5M12 16h5"/></svg>`;
    return `<div class="ghost" id="s12-ghost">${term(ctx, "s12", { ghost: true })}</div>
<div class="wm" id="s12-wm"><svg viewBox="0 0 1920 300"><text x="960" y="226" text-anchor="middle" data-layout-allow-overlap>cli console</text></svg></div>
<div class="tag" id="s12-tag">${TAG.map((w, i) => `<span id="s12-w${i}">${ctx.esc(w)}</span>`).join("")}</div>
<div class="url" id="s12-url">${run}<em>npm run dev</em> 127.0.0.1:4320</div>
<div class="credit" id="s12-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s12-ghost"), { opacity: 0, scale: 1.1, transformOrigin: "50% 45%" }, { opacity: 0.07, scale: 1.04, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s12-ghost"), { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    const m = k.word(seg, "machine");
    tl.fromTo($("#s12-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, m - 0.15);
    const c = k.word(seg, "cli");
    const text = $("#s12-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, c - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, c + 0.6);
    tl.fromTo($("#s12-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, c - 0.35);
    const words = ["Your", "commandline", "tools", "in", "one", "local", "workspace"];
    words.forEach((w, i) => k.rise($("#s12-w" + i), k.word(seg, w) - 0.08, { y: 12, dur: 0.5 }));
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s12-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("cli") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.word("machine") - 0.1, vol: 0.2 }];
  },
};
