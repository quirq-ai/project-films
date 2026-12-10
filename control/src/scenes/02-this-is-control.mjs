// 02 · This is control. The closed plate from 01 sinks to a ghost; the name draws its outline
// on "control" and fills; the dek paraphrases DESIGN.md:5-7 ("through a channel both sides
// can already reach"); the two roles arrive as tabs on "controller" and "controlled"
// (README.md:5-9); the HUD badge glows on "port".

import { PL } from "./_mount.mjs";

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s02 .plate-svg .K { color: var(--ink); }
#s02 .plate-svg .K-shut { color: var(--link); }
#s02 .wm { position: absolute; left: 0; right: 0; top: 190px; height: 300px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 250px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 516px; text-align: center; font: italic var(--serif-w) 40px/1.25 var(--serif); color: var(--ink2); }
#s02 .tabs { position: absolute; left: 0; right: 0; top: 628px; display: flex; justify-content: center; gap: 30px; }
#s02 .tab { height: 82px; display: flex; align-items: center; gap: 18px; padding: 0 34px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 41px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .tab svg { width: 34px; height: 34px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .tab .t { font: 400 30px/1 Inter, sans-serif; color: var(--ink); }
#s02 .tab .n { font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const laptop = `<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20M8 9.5l2 1.5-2 1.5"/></svg>`;
    const server = `<svg viewBox="0 0 24 24"><rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M3.5 9.5h17M6.5 14h3M11.5 14h3"/><circle cx="17" cy="6.8" r="0.8"/></svg>`;
    return `<div class="ghost" id="s02-ghost"><div class="pw">${ctx.plate("closed")}</div></div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">control</text></svg></div>
<div class="dek" id="s02-dek">Signed jobs, through a channel both sides can already reach.</div>
<div class="tabs"><div class="tab" id="s02-a">${laptop}<span class="t">controller</span><span class="n">SIGNS THE JOBS</span></div><div class="tab" id="s02-b">${server}<span class="t">controlled node</span><span class="n">RUNS WHAT ITS POLICY ALLOWS</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the closed plate arrives as 01 left it, then sinks to a ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1, transformOrigin: "62% 46%" }, { opacity: 0.1, scale: 1.05, duration: 1.4, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.05 }, { scale: 1.08, duration: Math.max(0.2, T - 1.4), ease: "none", immediateRender: false }, S + 1.4);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "control");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.35);
    k.rise($("#s02-dek"), w0 + 0.9, { y: 14, dur: 0.8 });
    k.rise($("#s02-a"), k.word(seg, "controller") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-b"), k.word(seg, "controlled") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.pulseMeter(k.word(seg, "port") - 0.2, 1.8);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("control") - 0.3, vol: 0.14 }];
  },
};
