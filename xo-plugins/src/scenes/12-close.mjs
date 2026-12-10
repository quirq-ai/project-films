// 12 · Close. The hook's plate returns whole, as a ghost, drifting back. "One catalog." on
// "One" (the HUD reads CATALOG 1), "Two plugins." on "two" (PLUGINS 2); "your apps · your own hub" on
// "apps" and "hub"; the README's title, typeset (outline drawn on "XO", then filled); the two
// install commands (README.md:12-20) after the last "Code"; the maker's credit (MADE BY QuirqAI,
// with the q mark) when the line ends. Then stillness while the music resolves.

import { PL } from "./_mount.mjs";

export default {
  id: "12",
  css: `
#s12 .ghost { position: absolute; inset: 0; }
#s12 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s12 .plate-svg .K { color: var(--ink); }
#s12 .plate-svg .K text { fill: var(--ink2); }
#s12 .plate-svg .K-5 { color: var(--link); }
#s12 .plate-svg .K-5 text { fill: var(--link); }
#s12 .tag { position: absolute; left: 0; right: 0; top: 196px; display: flex; justify-content: center; gap: 24px; font: italic var(--serif-w) 52px/1.1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s12 .np { position: absolute; left: 0; right: 0; top: 280px; display: flex; justify-content: center; gap: 18px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--link); }
#s12 .wm { position: absolute; left: 0; right: 0; top: 352px; height: 160px; }
#s12 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s12 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 116px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2800; paint-order: stroke; }
#s12 .cmds { position: absolute; left: 0; right: 0; top: 566px; display: flex; flex-direction: column; align-items: center; gap: 18px; }
#s12 .cmd { display: flex; align-items: center; gap: 14px; padding: 13px 30px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 26px/1 "JetBrains Mono", monospace; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s12 .cmd b { font-weight: 500; color: var(--muted); }
#s12 .credit { position: absolute; left: 50%; top: 790px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s12 .credit svg { width: 30px; height: 30px; }
#s12 .credit .tile2 { fill: var(--ink); }
#s12 .credit .q { fill: var(--bg); }
#s12 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s12 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    return `<div class="ghost" id="s12-ghost"><div class="pw">${ctx.plate("reach")}</div></div>
<div class="tag"><span id="s12-t1">One catalog.</span><span id="s12-t2">Two plugins.</span></div>
<div class="np"><span id="s12-n1">YOUR APPS</span><span id="s12-n0">·</span><span id="s12-n2">YOUR OWN HUB</span></div>
<div class="wm" id="s12-wm"><svg viewBox="0 0 1920 160"><text x="960" y="120" text-anchor="middle">XO plugins for Claude Code</text></svg></div>
<div class="cmds">
  <div class="cmd" id="s12-c1"><b>$</b>claude plugin marketplace add quirq-ai/xo-plugins</div>
  <div class="cmd" id="s12-c2"><b>$</b>claude plugin install xo@xo</div>
</div>
<div class="credit" id="s12-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile2" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the hook's plate returns as a ghost, drifting back
    tl.fromTo($("#s12-ghost"), { opacity: 0, scale: 1.1, transformOrigin: "50% 55%" }, { opacity: 0.055, scale: 1.04, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s12-ghost"), { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    k.rise($("#s12-t1"), k.word(seg, "One") - 0.12, { y: 14, dur: 0.7 });
    k.counter(k.word(seg, "One") - 0.1, "CATALOG", 1, 0.3);
    k.rise($("#s12-t2"), k.word(seg, "two") - 0.12, { y: 14, dur: 0.7 });
    k.counter(k.word(seg, "two") - 0.05, "PLUGINS", 2, 0.8);
    k.rise($("#s12-n1"), k.word(seg, "apps") - 0.12, { y: 10, dur: 0.6 });
    k.rise([$("#s12-n0"), $("#s12-n2")], k.word(seg, "hub") - 0.15, { y: 10, dur: 0.6, stagger: 0.08 });
    // the name
    const b = k.word(seg, "XO");
    const text = $("#s12-wm text");
    tl.fromTo(text, { strokeDashoffset: 2800, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, b - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, b + 0.6);
    tl.fromTo($("#s12-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, b - 0.35);
    // the install commands, then the credit
    const code = k.word(seg, "Code", 1);
    k.rise([$("#s12-c1"), $("#s12-c2")], code + 0.15, { y: 16, dur: 0.7, stagger: 0.18 });
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s12-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("XO") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.word("Code", 1) + 0.15, vol: 0.2 }];
  },
};
