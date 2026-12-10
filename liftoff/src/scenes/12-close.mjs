// 12 · Close. Dawn returns (the engine blends night back to paper) over the card from the
// opening: the same three commands, and on "pasted" a stamp, PASTED ONCE, lands on them.
// The card fades under the name as it draws its outline on "Liftoff" and fills; the tagline
// arrives word by word as it is spoken; the repository's address follows, and the maker's
// credit settles under it (Made by QuirqAI, with the quirq mark). Then stillness while the
// music resolves.

import { hookCSS, hookHTML } from "./_hook.mjs";

const TAG = ["One", "click", "to", "deploy,", "and", "proof", "that", "it", "landed."];

export default {
  id: "12",
  css:
    hookCSS("12") +
    `
#s12 .ghost { position: absolute; inset: 0; }
#s12 .stamp { position: absolute; left: 1196px; top: 526px; padding: 14px 30px; border: 4px solid var(--link); border-radius: 10px; font: 700 34px/1 "JetBrains Mono", monospace; letter-spacing: 8px; color: var(--link); background: color-mix(in oklab, var(--surface) 88%, transparent); transform: rotate(-5deg); white-space: nowrap; }
#s12 .wm { position: absolute; left: 0; right: 0; top: 150px; height: 300px; }
#s12 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s12 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 250px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s12 .tag { position: absolute; left: 0; right: 0; top: 466px; display: flex; justify-content: center; gap: 0.3em; font: italic var(--serif-w) 48px/1.2 var(--serif); color: var(--ink2); }
#s12 .tag span { display: inline-block; }
#s12 .url { position: absolute; left: 50%; top: 594px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s12 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s12 .credit { position: absolute; left: 50%; top: 780px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s12 .credit svg { width: 30px; height: 30px; }
#s12 .credit .tile { fill: var(--ink); }
#s12 .credit .q { fill: var(--bg); }
#s12 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s12 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const e = ctx.esc;
    const repo = `<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>`;
    return `<div class="ghost" id="s12-ghost" data-layout-ignore>${hookHTML(ctx, "12")}<div class="stamp" id="s12-stamp">PASTED ONCE</div></div>
<div class="wm" id="s12-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">Liftoff</text></svg></div>
<div class="tag" id="s12-tag">${TAG.map((w, i) => `<span id="s12-w${i}">${e(w)}</span>`).join("")}</div>
<div class="url" id="s12-url">${repo}github.com/quirq-ai/liftoff</div>
<div class="credit" id="s12-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the opening card comes back
    tl.fromTo($("#s12-ghost"), { opacity: 0, y: 18, scale: 1, transformOrigin: "50% 50%" }, { opacity: 0.6, y: 0, scale: 1, duration: 1.0, ease: "power2.out" }, S + 0.05);
    const p = k.word(seg, "pasted");
    tl.fromTo($("#s12-stamp"), { opacity: 0, scale: 1.45, rotation: -9, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, rotation: -5, duration: 0.4, ease: "power4.out" }, p - 0.05);
    // and sinks to a ghost under the name
    const w0 = k.word(seg, "Liftoff");
    tl.fromTo($("#s12-ghost"), { opacity: 0.6, scale: 1 }, { opacity: 0, scale: 1.06, duration: 1.2, ease: "power2.inOut", immediateRender: false }, w0 - 0.5);
    const text = $("#s12-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s12-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, w0 - 0.35);
    // the tagline, on its words
    const said = ["one", "click", "to", "deploy", "and", "proof", "that", "it", "landed"];
    said.forEach((w, i) => k.rise($("#s12-w" + i), k.word(seg, w) - 0.08, { y: 12, dur: 0.45 }));
    // the address, then the credit, after the last word
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s12-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, end - 0.1);
    tl.fromTo($("#s12-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.5);
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("pasted") - 0.02, vol: 0.26 },
      { name: "pencil", at: ctx.word("Liftoff") - 0.3, vol: 0.14 },
    ];
  },
};
