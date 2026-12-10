// 02 · The plugin. 01's sentence and route arrive as 01 left them; the sentence fades and the
// route sinks to a ghost; the
// plugin's own icon (plugins/xo/.claude-plugin/icon.png, white and green chevrons, so on a dark
// tile) and the name, typeset (outline drawn on "XO", then filled); the two install commands
// (README.md:9-13) on "Two" and "install"; the README's own one-line description (README.md:3)
// on "deploys".

import { PL } from "./_mount.mjs";

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s02 .plate-svg .K { color: var(--ink); }
#s02 .plate-svg .K text { fill: var(--ink2); }
#s02 .plate-svg .K-6 { color: var(--link); }
#s02 .plate-svg .K-6 text { fill: var(--link); }
#s02 .ask { position: absolute; left: 0; right: 0; top: 262px; text-align: center; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 6px; color: var(--muted); }
#s02 .q { position: absolute; left: 0; right: 0; top: 304px; height: 130px; text-align: center; font: var(--display-w) 118px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .tile { position: absolute; left: 900px; top: 178px; width: 120px; height: 120px; border-radius: 28px; background: var(--ink); box-shadow: 0 20px 44px -22px rgba(28,27,24,.55); }
#s02 .tile img { position: absolute; left: 10px; top: 10px; width: 100px; height: 100px; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 318px; height: 160px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 118px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 500px; text-align: center; font: italic var(--serif-w) 40px/1.25 var(--serif); color: var(--ink2); }
#s02 .steps { position: absolute; left: 0; right: 0; top: 608px; display: flex; flex-direction: column; align-items: center; gap: 22px; }
#s02 .step { display: flex; align-items: center; gap: 18px; }
#s02 .step .n { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); width: 28px; text-align: right; }
#s02 .step .pill { height: 64px; display: flex; align-items: center; padding: 0 30px; border: 2px solid var(--line); border-radius: 32px; background: var(--surface); font: 500 26px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.35); }
#s02 .step .pill b { color: var(--link); font-weight: 500; }
`,
  html(ctx) {
    return `<div class="ghost" id="s02-ghost"><div class="pw">${ctx.plate("route")}</div></div>
<div class="ghost" id="s02-gq"><div class="ask">ASK CLAUDE</div><div class="q">“deploy this to XO”</div></div>
<div class="tile" id="s02-tile"><img src="assets/brand/plugin-icon.png" alt=""></div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 160"><text x="960" y="122" text-anchor="middle">XO plugin for Claude Code</text></svg></div>
<div class="dek" id="s02-dek">Create, deploy and run apps on XO Launchpad from Claude Code.</div>
<div class="steps">
  <div class="step" id="s02-p1"><span class="n">1</span><span class="pill"><b>/plugin</b>&nbsp;marketplace add quirq-ai/xo-claude-plugin</span></div>
  <div class="step" id="s02-p2"><span class="n">2</span><span class="pill"><b>/plugin</b>&nbsp;install xo@xo-builders</span></div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // 01's frame arrives as 01 left it, then sinks to a ghost before the name draws
    tl.fromTo($("#s02-ghost"), { opacity: 1 }, { opacity: 0.09, duration: 0.55, ease: "power2.out" }, S);
    tl.fromTo($("#s02-gq"), { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "power2.out" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.05, duration: T, ease: "power1.out" }, S);
    const w0 = k.word(seg, "XO");
    const text = $("#s02-wm text");
    tl.fromTo($("#s02-wm"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, w0 - 0.3);
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.3);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.3);
    k.pop($("#s02-tile"), w0 - 0.25, { from: 0.7 });
    k.rise($("#s02-p1"), k.word(seg, "Two") - 0.15, { y: 18, dur: 0.6, ease: "back.out(1.6)" });
    k.rise($("#s02-p2"), k.word(seg, "install") - 0.15, { y: 18, dur: 0.6, ease: "back.out(1.6)" });
    k.rise($("#s02-dek"), k.word(seg, "deploys") - 0.15, { y: 14, dur: 0.8 });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("XO") - 0.3, vol: 0.14 }];
  },
};
