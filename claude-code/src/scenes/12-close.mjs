// 12 · Close. Dawn returns (the engine blends night back to paper) over the box from 01, a
// ghost this time; the two ways to run it arrive as pills on "Docker" (README.md:10-12) and
// "Launchpad" (launchpad/template.yaml, README.md:56-60); the name draws its outline on
// "container" and fills; the README's first line, the dek from 02, returns as the tagline on
// "sign"; the repository's address on "wherever"; the maker's credit settles under it (Made by
// QuirqAI, with the quirq mark). Then stillness while the music resolves.

import { PL } from "./_mount.mjs";

export default {
  id: "12",
  css: `
#s12 .ghost { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s12 .ghost .plate-svg .K { color: var(--ink); }
#s12 .ghost .plate-svg .K text { fill: var(--ink2); }
#s12 .ghost .plate-svg .K-rc, #s12 .ghost .plate-svg .K-bp, #s12 .ghost .plate-svg .K-pp { color: var(--link); }
#s12 .ghost .plate-svg .K-rc text { fill: var(--link); }
#s12 .wm { position: absolute; left: 0; right: 0; top: 150px; height: 300px; }
#s12 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s12 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 230px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 3200; paint-order: stroke; }
#s12 .tag { position: absolute; left: 0; right: 0; top: 470px; text-align: center; font: italic var(--serif-w) 44px/1.2 var(--serif); color: var(--ink2); }
#s12 .tabs { position: absolute; left: 0; right: 0; top: 566px; display: flex; justify-content: center; gap: 28px; }
#s12 .tab { height: 76px; display: flex; align-items: center; gap: 16px; padding: 0 32px 0 24px; background: var(--surface); border: 2px solid var(--line); border-radius: 38px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s12 .tab svg { width: 32px; height: 32px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s12 .tab .t { font: 400 29px/1 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
#s12 .tab .n { font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); white-space: nowrap; }
#s12 .url { position: absolute; left: 50%; top: 680px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 12px 26px 12px 22px; border: 2px solid var(--link); border-radius: 999px; font: 500 25px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s12 .url svg { width: 22px; height: 22px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s12 .credit { position: absolute; left: 50%; top: 790px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s12 .credit svg { width: 30px; height: 30px; }
#s12 .credit .tile { fill: var(--ink); }
#s12 .credit .q { fill: var(--bg); }
#s12 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s12 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const term = `<svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="M6.5 10l3 2.5-3 2.5M12 16h5"/></svg>`;
    const grid = `<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>`;
    const repo = `<svg viewBox="0 0 24 24"><path d="M5 4.5h10.5a2 2 0 0 1 2 2V19a.5.5 0 0 1-.8.4L14 17.5H5z"/><path d="M8 8.5h6M8 12h4"/></svg>`;
    return `<div class="ghost" id="s12-ghost">${ctx.plate("box")}</div>
<div class="wm" id="s12-wm"><svg viewBox="0 0 1920 300"><text x="960" y="230" text-anchor="middle">claude-code</text></svg></div>
<div class="tag" id="s12-tag">One container that runs Claude Code with Remote Control on.</div>
<div class="tabs"><div class="tab" id="s12-docker">${term}<span class="t">Docker</span><span class="n">docker run</span></div><div class="tab" id="s12-lp">${grid}<span class="t">a Launchpad app</span><span class="n">launchpad/template.yaml</span></div></div>
<div class="url" id="s12-url">${repo}github.com/quirq-ai/claude-code</div>
<div class="credit" id="s12-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the box returns as a ghost, drifting back
    tl.fromTo($("#s12-ghost"), { opacity: 0, scale: 1.1, transformOrigin: "50% 50%" }, { opacity: 0.06, scale: 1.04, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s12-ghost"), { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    k.rise($("#s12-docker"), k.word(seg, "Docker") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s12-lp"), k.word(seg, "Launchpad") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    const c = k.word(seg, "container");
    const text = $("#s12-wm text");
    tl.fromTo(text, { strokeDashoffset: 3200, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, c - 0.45);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, c + 0.5);
    tl.fromTo($("#s12-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, c - 0.45);
    k.rise($("#s12-tag"), k.word(seg, "sign") - 0.12, { y: 14, dur: 0.8 });
    tl.fromTo($("#s12-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, k.word(seg, "wherever") - 0.15);
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s12-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("container") - 0.4, vol: 0.14 }, { name: "seal", at: ctx.word("wherever") - 0.1, vol: 0.2 }];
  },
};
