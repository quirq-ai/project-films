// 02 · This is Fabric Chat node. The README from 01 sinks to a ghost; the name draws its
// outline on "Fabric" and fills; the repository's own description sits under it (gh repo
// view, 10 Dec 2026); the film's two chapters arrive as tabs on "stand" and "share".

import { hook } from "./_hook.mjs";

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .ghost .rig { position: absolute; inset: 0; }
#s02 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s02 .ghost .mount::before, #s02 .ghost .mount::after { display: none; }
#s02 .ghost .callouts .ul { stroke-width: 3; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 196px; height: 300px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 200px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 520px; text-align: center; font: italic var(--serif-w) 40px/1.25 var(--serif); color: var(--ink2); }
#s02 .tabs { position: absolute; left: 0; right: 0; top: 628px; display: flex; justify-content: center; gap: 30px; }
#s02 .tab { height: 82px; display: flex; align-items: center; gap: 18px; padding: 0 34px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 41px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .tab svg { width: 34px; height: 34px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .tab .t { font: 400 30px/1 Inter, sans-serif; color: var(--ink); }
#s02 .tab .n { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const server = `<svg viewBox="0 0 24 24"><rect x="4" y="3.5" width="16" height="7" rx="1.5"/><rect x="4" y="13.5" width="16" height="7" rx="1.5"/><path d="M7.5 7h.01M7.5 17h.01M11 7h5M11 17h5"/></svg>`;
    const two = `<svg viewBox="0 0 24 24"><rect x="1.5" y="8" width="7" height="9" rx="1.5"/><rect x="15.5" y="8" width="7" height="9" rx="1.5"/><path d="M8.5 12.5h7"/><circle cx="12" cy="12.5" r="1.6"/></svg>`;
    return `<div class="ghost" id="s02-ghost">${hook(ctx, "s02-g")}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">Fabric Chat node</text></svg></div>
<div class="dek" id="s02-dek">The template a company copies to run its own Fabric Chat server.</div>
<div class="tabs"><div class="tab" id="s02-up">${server}<span class="t">Stand up its own node</span><span class="n">I</span></div><div class="tab" id="s02-share">${two}<span class="t">Share a workspace with others</span><span class="n">II</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the README arrives as 01 left it, then sinks to a ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1.012, transformOrigin: "50% 50%" }, { opacity: 0.08, scale: 1.08, duration: 1.4, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.08 }, { scale: 1.11, duration: Math.max(0.2, T - 1.4), ease: "none", immediateRender: false }, S + 1.4);
    const text = $("#s02-wm text");
    const f = k.word(seg, "Fabric");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, f - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, f + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, f - 0.35);
    k.rise($("#s02-dek"), k.word(seg, "template") - 0.1, { y: 14, dur: 0.8 });
    k.rise($("#s02-up"), k.word(seg, "stand") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-share"), k.word(seg, "share") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("Fabric") - 0.3, vol: 0.12 }];
  },
};
