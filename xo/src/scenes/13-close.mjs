// 13 · Close. The status card from the hook returns as a ghost, drifting back; the three
// commands of the film set on their words (xo login on "Sign", xo share on "share", xo install on
// "install"); the name draws its outline on "xo" and fills (the HUD returns to COMMANDS 21); the
// tagline on "command"; the status page and the repo after "API"; the maker's credit settles
// under them (MADE BY QuirqAI, with the q mark). Then stillness while the music resolves.

import { statusCard, statusCss } from "./_term.mjs";

export default {
  id: "13",
  css: `${statusCss("#s13")}
#s13 .ghost { position: absolute; inset: 0; }
#s13 .steps { position: absolute; left: 0; right: 0; top: 200px; display: flex; justify-content: center; align-items: center; gap: 22px; }
#s13 .step { height: 52px; display: flex; align-items: center; padding: 0 24px; border: 2px solid var(--line); border-radius: 26px; background: var(--surface); font: 500 24px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s13 .step b { color: var(--link); font-weight: 500; margin-right: 12px; }
#s13 .steps svg { width: 34px; height: 14px; stroke: var(--muted); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s13 .wm { position: absolute; left: 0; right: 0; top: 250px; height: 320px; }
#s13 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s13 .wm text { font-family: "JetBrains Mono", monospace; font-weight: 500; font-size: 250px; letter-spacing: -6px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.6; stroke-dasharray: 2600; paint-order: stroke; }
#s13 .wm tspan.ps { fill: var(--link); stroke: var(--link); }
#s13 .tag { position: absolute; left: 0; right: 0; top: 558px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s13 .urls { position: absolute; left: 0; right: 0; top: 664px; display: flex; justify-content: center; gap: 26px; }
#s13 .url { display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s13 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s13 .credit { position: absolute; left: 50%; top: 790px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s13 .credit svg { width: 30px; height: 30px; }
#s13 .credit .tile { fill: var(--ink); }
#s13 .credit .q { fill: var(--bg); }
#s13 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s13 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const arrow = `<svg viewBox="0 0 34 14"><path d="M2 7h28M24 2l6 5-6 5"/></svg>`;
    const pulse = `<svg viewBox="0 0 24 24"><path d="M2.5 12h4l2.5-6 4 12 2.5-6h6"/></svg>`;
    const repo = `<svg viewBox="0 0 24 24"><path d="M6 3.5h12.5v17H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2z"/><path d="M4 16.5a2 2 0 0 1 2-2h12.5"/><path d="M9 3.5v7l2-1.5 2 1.5v-7"/></svg>`;
    return `<div class="ghost" id="s13-ghost">${statusCard(ctx, "s13-g")}</div>
<div class="steps"><div class="step" id="s13-s1"><b>$</b>xo login</div>${arrow.replace("<svg", '<svg id="s13-a1"')}<div class="step" id="s13-s2"><b>$</b>xo share</div>${arrow.replace("<svg", '<svg id="s13-a2"')}<div class="step" id="s13-s3"><b>$</b>xo install</div></div>
<div class="wm" id="s13-wm"><svg viewBox="0 0 1920 320"><text x="960" y="250" text-anchor="middle"><tspan class="ps">$</tspan><tspan dx="56">xo</tspan></text></svg></div>
<div class="tag" id="s13-tag">The command line for the XO Cloud API.</div>
<div class="urls"><div class="url" id="s13-u1">${pulse}xo.quirq.dev</div><div class="url" id="s13-u2">${repo}github.com/quirq-ai/xo</div></div>
<div class="credit" id="s13-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the hook's status card returns as a ghost, drifting back
    tl.fromTo($("#s13-ghost"), { opacity: 0, scale: 1.1, transformOrigin: "50% 50%" }, { opacity: 0.1, scale: 1.04, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s13-ghost"), { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    // the three commands on their words
    k.rise($("#s13-s1"), k.word(seg, "Sign") - 0.15, { y: 14, dur: 0.6, ease: "back.out(1.6)" });
    k.fade($("#s13-a1"), k.word(seg, "share") - 0.35, 0.3);
    k.rise($("#s13-s2"), k.word(seg, "share") - 0.15, { y: 14, dur: 0.6, ease: "back.out(1.6)" });
    k.fade($("#s13-a2"), k.word(seg, "install") - 0.35, 0.3);
    k.rise($("#s13-s3"), k.word(seg, "install") - 0.15, { y: 14, dur: 0.6, ease: "back.out(1.6)" });
    // the name
    const b = k.word(seg, "xo");
    const text = $("#s13-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, b - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, b + 0.6);
    tl.fromTo($("#s13-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, b - 0.35);
    k.counter(b, "COMMANDS", 21, 0.8);
    k.rise($("#s13-tag"), k.word(seg, "command") - 0.12, { y: 14, dur: 0.8 });
    // the addresses, then the credit
    const api = k.word(seg, "API");
    k.rise([$("#s13-u1"), $("#s13-u2")], api + 0.1, { y: 16, dur: 0.7, stagger: 0.18 });
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s13-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("xo") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.word("API") + 0.1, vol: 0.2 }];
  },
};
