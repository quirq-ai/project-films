// 13 · Close. Dawn returns over the prompt and its run from 01, a ghost now. The address
// arrives on "folder"; the ghost prompt brightens on "prompt"; the name draws its outline on
// "agent-skills" and fills; the README's line (README.md:3) rises on "whole"; the maker's
// credit settles after the last word (MADE BY QuirqAI, with the q mark) and holds while the
// music resolves.

import { promptCss, promptCard } from "./_term.mjs";

export default {
  id: "13",
  css: `${promptCss("#s13")}
#s13 .ghost { position: absolute; inset: 0; }
#s13 .wm { position: absolute; left: 0; right: 0; top: 176px; height: 300px; }
#s13 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s13 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 236px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s13 .tag { position: absolute; left: 0; right: 0; top: 500px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s13 .url { position: absolute; left: 50%; top: 616px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s13 .url svg { width: 26px; height: 26px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s13 .credit { position: absolute; left: 50%; top: 826px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s13 .credit svg { width: 30px; height: 30px; }
#s13 .credit .tile { fill: var(--ink); }
#s13 .credit .q { fill: var(--bg); }
#s13 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s13 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const dir = `<svg viewBox="0 0 24 24"><path d="M3.5 7.5v10.5a1.5 1.5 0 0 0 1.5 1.5h14a1.5 1.5 0 0 0 1.5-1.5V9.5A1.5 1.5 0 0 0 19 8h-7l-2-2.5H5A1.5 1.5 0 0 0 3.5 7z"/></svg>`;
    return `<div class="ghost" id="s13-ghost" data-layout-ignore>${promptCard(ctx, "s13g")}</div>
<div class="wm" id="s13-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">agent-skills</text></svg></div>
<div class="tag" id="s13-tag">Skills that let an agent do a whole job from one prompt.</div>
<div class="url" id="s13-url">${dir}github.com/quirq-ai/agent-skills</div>
<div class="credit" id="s13-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the prompt and its run return as a ghost, drifting back
    const ghost = $("#s13-ghost"), card = $("#s13g-card"), rest = [ghost.querySelector(".callouts"), $("#s13g-rail")];
    tl.fromTo([card, ...rest], { opacity: 0 }, { opacity: 0.1, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo(ghost, { scale: 1.08, transformOrigin: "50% 50%" }, { scale: 1.03, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo(ghost, { scale: 1.03 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    const folder = k.word(seg, "folder");
    tl.fromTo($("#s13-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, folder - 0.15);
    // the prompt brightens on "prompt", then falls back
    const prompt = k.word(seg, "prompt");
    tl.fromTo(card, { opacity: 0.1 }, { opacity: 0.3, duration: 0.5, ease: "power1.out", immediateRender: false }, prompt - 0.1);
    const name = k.word(seg, "agent-skills");
    // and gives way to the name, which takes its place
    tl.fromTo(card, { opacity: 0.3 }, { opacity: 0.04, duration: 0.9, ease: "power1.inOut", immediateRender: false }, Math.max(prompt + 0.5, name - 0.45));
    const text = $("#s13-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, name - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, name + 0.6);
    tl.fromTo($("#s13-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, name - 0.35);
    k.rise($("#s13-tag"), k.word(seg, "whole") - 0.12, { y: 14, dur: 0.8 });
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s13-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.15);
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("folder") - 0.1, vol: 0.2 }, { name: "pencil", at: ctx.word("agent-skills") - 0.3, vol: 0.14 }];
  },
};
