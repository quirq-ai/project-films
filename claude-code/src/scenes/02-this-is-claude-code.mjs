// 02 · This is claude-code. The box from 01 sinks to a ghost (a cross dissolve); the name
// draws its outline on "claude-code" and fills; the README's own first line sits under it
// (README.md:3) on "container"; two pills land on their words: the command it keeps running
// on "Remote" (README.md:23) and your own subscription, no API key, on "no" (README.md:3-5),
// where the HUD badge glows.

import { PL } from "./_mount.mjs";

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s02 .ghost .plate-svg .K { color: var(--ink); }
#s02 .ghost .plate-svg .K text { fill: var(--ink2); }
#s02 .ghost .plate-svg .K-rc, #s02 .ghost .plate-svg .K-bp, #s02 .ghost .plate-svg .K-pp { color: var(--link); }
#s02 .ghost .plate-svg .K-rc text { fill: var(--link); }
#s02 .wm { position: absolute; left: 0; right: 0; top: 196px; height: 300px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 230px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 3200; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 520px; text-align: center; font: italic var(--serif-w) 40px/1.25 var(--serif); color: var(--ink2); }
#s02 .tabs { position: absolute; left: 0; right: 0; top: 628px; display: flex; justify-content: center; gap: 30px; }
#s02 .tab { height: 82px; display: flex; align-items: center; gap: 18px; padding: 0 34px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 41px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .tab svg { width: 34px; height: 34px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .tab .t { font: 400 30px/1 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
#s02 .tab .n { font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); white-space: nowrap; }
#s02 .tab.key { border-color: var(--link); }
#s02 .tab.key svg { stroke: var(--link); }
`,
  html(ctx) {
    const term = `<svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="M6.5 10l3 2.5-3 2.5M12 16h5"/></svg>`;
    const person = `<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/></svg>`;
    return `<div class="ghost" id="s02-ghost">${ctx.plate("box")}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 300"><text x="960" y="230" text-anchor="middle">claude-code</text></svg></div>
<div class="dek" id="s02-dek">One container that runs Claude Code with Remote Control on.</div>
<div class="tabs"><div class="tab" id="s02-rc">${term}<span class="t">Remote Control on</span><span class="n">claude remote-control</span></div><div class="tab key" id="s02-sub">${person}<span class="t">Your own subscription</span><span class="n">no API key</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the box arrives as 01 left it, then sinks to a ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1.035, y: -6, transformOrigin: "50% 50%" }, { opacity: 0.1, scale: 1.08, y: 0, duration: 1.4, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.08 }, { scale: 1.11, duration: Math.max(0.2, T - 1.4), ease: "none", immediateRender: false }, S + 1.4);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "claude-code");
    tl.fromTo(text, { strokeDashoffset: 3200, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.45);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.5);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.45);
    // kept out of the frame until it starts to draw, so it never sits on the fading box
    tl.fromTo($("#s02-wm"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, w0 - 0.45);
    k.rise($("#s02-dek"), k.word(seg, "container") - 0.1, { y: 14, dur: 0.8 });
    k.rise($("#s02-rc"), k.word(seg, "Remote") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    const no = k.word(seg, "no");
    k.rise($("#s02-sub"), no - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.pulseMeter(k.word(seg, "API") - 0.1, 2.4);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("claude-code") - 0.4, vol: 0.14 }, { name: "tick", at: ctx.word("no") - 0.1, vol: 0.14 }];
  },
};
