// 11 · Close. Dawn returns (the engine blends night back to paper) over the README from the
// opening, its callouts still drawn, which sinks to a ghost on "node"; the repository's address arrives
// on "node"; the name draws its outline on "Fabric" and fills; the README's own heading
// lands as the tagline on "your" (README.md:1); the maker's credit settles under it (Made by
// QuirqAI, with the quirq mark). Then stillness while the music resolves.

import { hook } from "./_hook.mjs";

export default {
  id: "11",
  css: `
#s11 .ghost { position: absolute; inset: 0; }
#s11 .ghost .rig { position: absolute; inset: 0; }
#s11 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s11 .ghost .mount::before, #s11 .ghost .mount::after { display: none; }
#s11 .ghost .callouts .ul { stroke-width: 3; }
#s11 .wm { position: absolute; left: 0; right: 0; top: 186px; height: 300px; }
#s11 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s11 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 200px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s11 .tag { position: absolute; left: 0; right: 0; top: 506px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s11 .url { position: absolute; left: 50%; top: 626px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s11 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s11 .credit { position: absolute; left: 50%; top: 780px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s11 .credit svg { width: 30px; height: 30px; }
#s11 .credit .tile { fill: var(--ink); }
#s11 .credit .q { fill: var(--bg); }
#s11 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s11 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const repo = `<svg viewBox="0 0 24 24"><path d="M6 3.5h9.5a2 2 0 0 1 2 2v15l-3-2-3 2-3-2-3 2v-15a2 2 0 0 1 2-2z"/><path d="M8.5 8h6M8.5 11.5h6"/></svg>`;
    return `<div class="ghost" id="s11-ghost">${hook(ctx, "s11-g", { labels: false })}</div>
<div class="wm" id="s11-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">Fabric Chat node</text></svg></div>
<div class="tag" id="s11-tag">Your company's Fabric Chat server.</div>
<div class="url" id="s11-url">${repo}github.com/quirq-ai/fabric-chat-node</div>
<div class="credit" id="s11-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the opening README returns, plain enough to read under "Three files, Docker", then
    // sinks to a ghost on "node" as the address and the name take over, drifting back
    const g = $("#s11-ghost");
    const nd = k.word(seg, "node");
    tl.fromTo(g, { opacity: 0, scale: 1.1, transformOrigin: "50% 50%" }, { opacity: 0.55, scale: 1.04, duration: 1.6, ease: "power2.out" }, S);
    tl.fromTo(g, { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 1.6), ease: "none", immediateRender: false }, S + 1.6);
    tl.fromTo(g, { opacity: 0.55 }, { opacity: 0.1, duration: 0.9, ease: "power2.inOut", immediateRender: false }, nd - 0.5);
    tl.fromTo($("#s11-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, nd - 0.15);
    const f = k.word(seg, "Fabric");
    const text = $("#s11-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, f - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, f + 0.6);
    tl.fromTo($("#s11-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, f - 0.35);
    k.rise($("#s11-tag"), k.word(seg, "your") - 0.12, { y: 14, dur: 0.8 });
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s11-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("Fabric") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.word("node") - 0.1, vol: 0.2 }];
  },
};
