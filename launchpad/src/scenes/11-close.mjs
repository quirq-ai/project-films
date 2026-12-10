// 11 · Close. The hook card returns as a ghost, drifting back; three steps wait faintly from the
// cut and light on their words (`app create` on "Create", `app deploy` on "deploy", `app status`
// on "check"); the wordmark
// draws its outline on "XO" and fills (the HUD returns to APP COMMANDS 23); the README's line
// (README.md:3) on "CLI", then the repo; the maker's credit settles under them
// (MADE BY QuirqAI, with the q mark). Then stillness while the music resolves.

import { hookCard, hookCss } from "./_term.mjs";

export default {
  id: "11",
  css: `${hookCss("#s11")}
#s11 .ghost { position: absolute; inset: 0; }
#s11 .steps { position: absolute; left: 0; right: 0; top: 196px; display: flex; justify-content: center; align-items: center; gap: 22px; }
#s11 .step { height: 52px; display: flex; align-items: center; padding: 0 24px; border: 2px solid var(--line); border-radius: 26px; background: var(--surface); font: 500 24px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s11 .step b { color: var(--link); font-weight: 500; margin-right: 12px; }
#s11 .steps svg { width: 34px; height: 14px; stroke: var(--muted); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s11 .wm { position: absolute; left: 0; right: 0; top: 262px; height: 240px; }
#s11 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s11 .wm text { font-family: "JetBrains Mono", monospace; font-weight: 500; font-size: 150px; letter-spacing: -4px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 1900; paint-order: stroke; }
#s11 .wm tspan.ps { fill: var(--link); stroke: var(--link); }
#s11 .tag { position: absolute; left: 0; right: 0; top: 512px; text-align: center; font: italic var(--serif-w) 40px/1.2 var(--serif); color: var(--ink2); }
#s11 .urls { position: absolute; left: 0; right: 0; top: 604px; display: flex; justify-content: center; gap: 26px; }
#s11 .url { display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s11 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s11 .credit { position: absolute; left: 50%; top: 742px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s11 .credit svg { width: 30px; height: 30px; }
#s11 .credit .tile { fill: var(--ink); }
#s11 .credit .q { fill: var(--bg); }
#s11 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s11 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const arrow = `<svg viewBox="0 0 34 14"><path d="M2 7h28M24 2l6 5-6 5"/></svg>`;
    const repo = `<svg viewBox="0 0 24 24"><path d="M6 3.5h12.5v17H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2z"/><path d="M4 16.5a2 2 0 0 1 2-2h12.5"/><path d="M9 3.5v7l2-1.5 2 1.5v-7"/></svg>`;
    return `<div class="ghost" id="s11-ghost" data-layout-allow-occlusion>${hookCard(ctx, "s11-g")}</div>
<div class="steps"><div class="step" id="s11-s1"><b>$</b>app create</div>${arrow.replace("<svg", '<svg id="s11-a1"')}<div class="step" id="s11-s2"><b>$</b>app deploy</div>${arrow.replace("<svg", '<svg id="s11-a2"')}<div class="step" id="s11-s3"><b>$</b>app status</div></div>
<div class="wm" id="s11-wm"><svg viewBox="0 0 1920 240"><text x="960" y="172" text-anchor="middle"><tspan class="ps">$</tspan><tspan dx="34">xo-launchpad</tspan></text></svg></div>
<div class="tag" id="s11-tag">Create apps, get Docker commands, and manage deployments from your terminal.</div>
<div class="urls"><div class="url" id="s11-u1">${repo}github.com/quirq-ai/launchpad</div></div>
<div class="credit" id="s11-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the hook card returns as a ghost, drifting back
    tl.fromTo($("#s11-ghost"), { opacity: 0, scale: 1.1, transformOrigin: "50% 50%" }, { opacity: 0.07, scale: 1.04, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s11-ghost"), { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    // the three steps wait, faint, from the cut, so the close never opens on an empty page;
    // each lights on its word
    const row = ["#s11-s1", "#s11-a1", "#s11-s2", "#s11-a2", "#s11-s3"];
    row.forEach((id, i) => tl.fromTo($(id), { opacity: 0, y: 12 }, { opacity: 0.3, y: 0, duration: 0.6, ease: "power2.out" }, S + 0.12 + i * 0.06));
    [["#s11-s1", "Create"], ["#s11-s2", "deploy"], ["#s11-s3", "check"]].forEach(([id, w]) =>
      tl.fromTo($(id), { opacity: 0.3, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.6)", immediateRender: false }, k.word(seg, w) - 0.15));
    [["#s11-a1", "deploy"], ["#s11-a2", "check"]].forEach(([id, w]) =>
      tl.fromTo($(id), { opacity: 0.3 }, { opacity: 1, duration: 0.3, ease: "power1.out", immediateRender: false }, k.word(seg, w) - 0.35));
    // the name
    const b = k.word(seg, "XO");
    const text = $("#s11-wm text");
    tl.fromTo(text, { strokeDashoffset: 1900, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, b - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, b + 0.6);
    tl.fromTo($("#s11-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, b - 0.35);
    k.counter(b, "APP COMMANDS", 23, 0.8);
    // the README's line, the repo, then the credit
    const cli = k.word(seg, "CLI");
    k.rise($("#s11-tag"), cli - 0.1, { y: 14, dur: 0.8 });
    k.rise($("#s11-u1"), cli + 0.7, { y: 16, dur: 0.7 });
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s11-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("XO") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.word("CLI") + 0.7, vol: 0.2 }];
  },
};
