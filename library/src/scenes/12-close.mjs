// 12 · Close. The shelf from 01 returns as a ghost, drifting back; the name "library" draws its
// outline on "library" and fills; the README's line (README.md:3) lands on its own words as
// the narrator says them; then the repository's address, and the maker's credit (MADE BY
// QuirqAI, with the q mark). Then stillness while the music resolves.

import { plateAt } from "./_term.mjs";

const PL = plateAt(114);

export default {
  id: "12",
  css: `
#s12 .ghost { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s12 .ghost .plate-svg .K { color: var(--ink); }
#s12 .ghost .plate-svg .K text { fill: var(--ink2); }
#s12 .wm { position: absolute; left: 0; right: 0; top: 214px; height: 250px; }
#s12 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s12 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 230px; letter-spacing: 0; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s12 .tag { position: absolute; left: 0; right: 0; top: 486px; text-align: center; font: italic var(--serif-w) 42px/1.25 var(--serif); color: var(--ink2); }
#s12 .tag span { display: inline-block; }
#s12 .urls { position: absolute; left: 0; right: 0; top: 590px; display: flex; justify-content: center; }
#s12 .url { display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s12 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s12 .credit { position: absolute; left: 50%; top: 742px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s12 .credit svg { width: 30px; height: 30px; }
#s12 .credit .tile { fill: var(--ink); }
#s12 .credit .q { fill: var(--bg); }
#s12 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s12 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const repo = `<svg viewBox="0 0 24 24"><path d="M6 3.5h12.5v17H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2z"/><path d="M4 16.5a2 2 0 0 1 2-2h12.5"/><path d="M9 3.5v7l2-1.5 2 1.5v-7"/></svg>`;
    return `<div class="ghost" id="s12-ghost" data-layout-allow-occlusion>${ctx.plate("shelf")}</div>
<div class="wm" id="s12-wm"><svg viewBox="0 0 1920 250"><text x="960" y="196" text-anchor="middle">library</text></svg></div>
<div class="tag" id="s12-tag"><span id="s12-w1">One repo,</span> <span id="s12-w2">one branch</span> <span id="s12-w3">per GitHub project.</span></div>
<div class="urls"><div class="url" id="s12-u1">${repo}github.com/quirq-ai/library</div></div>
<div class="credit" id="s12-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the shelf returns as a ghost, drifting back
    tl.fromTo($("#s12-ghost"), { opacity: 0, scale: 1.1, transformOrigin: "50% 50%" }, { opacity: 0.07, scale: 1.05, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s12-ghost"), { scale: 1.05 }, { scale: 1.01, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    // the name
    const b = k.word(seg, "library");
    const text = $("#s12-wm text");
    tl.fromTo($("#s12-wm"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, b - 0.6);
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, b - 0.6);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, b + 0.4);
    tl.fromTo($("#s12-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, b - 0.6);
    // the README's line, word group by word group as it is said
    k.rise($("#s12-w1"), k.word(seg, "one") - 0.12, { y: 12, dur: 0.55 });
    k.rise($("#s12-w2"), k.word(seg, "one", 1) - 0.12, { y: 12, dur: 0.55 });
    k.rise($("#s12-w3"), k.word(seg, "per") - 0.12, { y: 12, dur: 0.55 });
    // the address, then the credit
    const pj = k.word(seg, "project");
    k.rise($("#s12-u1"), pj + 0.6, { y: 16, dur: 0.7 });
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s12-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.7);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("library") - 0.6, vol: 0.14 }, { name: "seal", at: ctx.word("project") + 0.6, vol: 0.2 }];
  },
};
