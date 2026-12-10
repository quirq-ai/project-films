// 02 · This is xo-launchpad. The hook card from 01 arrives as 01 left it, then sinks to a ghost;
// the wordmark `$ xo-launchpad` (typeset in JetBrains Mono, as the xo film's `$ xo`) draws its
// outline on "XO" and fills; the README's line (README.md:3) rises on "create"; the two
// chapters arrive as tabs on "apps" (I) and "sign-in" (II).

import { hookCard, hookCss } from "./_term.mjs";

export default {
  id: "02",
  css: `${hookCss("#s02")}
#s02 .ghost { position: absolute; inset: 0; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 236px; height: 240px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: "JetBrains Mono", monospace; font-weight: 500; font-size: 150px; letter-spacing: -4px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 1900; paint-order: stroke; }
#s02 .wm tspan.ps { fill: var(--link); stroke: var(--link); }
#s02 .dek { position: absolute; left: 0; right: 0; top: 488px; text-align: center; font: italic var(--serif-w) 40px/1.25 var(--serif); color: var(--ink2); }
#s02 .tabs { position: absolute; left: 0; right: 0; top: 600px; display: flex; justify-content: center; gap: 30px; }
#s02 .tab { height: 82px; display: flex; align-items: center; gap: 18px; padding: 0 34px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 41px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .tab svg { width: 34px; height: 34px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .tab .t { font: 400 30px/1 Inter, sans-serif; color: var(--ink); }
#s02 .tab .n { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const ship = `<svg viewBox="0 0 24 24"><path d="M12 3.5l8 4.3v8.4l-8 4.3-8-4.3V7.8z"/><path d="M4 7.8l8 4.3 8-4.3M12 12.1v8.4"/></svg>`;
    const key = `<svg viewBox="0 0 24 24"><circle cx="7.5" cy="12" r="4.5"/><path d="M12 12h9.5M17.5 12v3.5M20.5 12v2.5"/></svg>`;
    return `<div class="ghost" id="s02-ghost">${hookCard(ctx, "s02-g")}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 240"><text x="960" y="172" text-anchor="middle"><tspan class="ps">$</tspan><tspan dx="34">xo-launchpad</tspan></text></svg></div>
<div class="dek" id="s02-dek">Create apps, get Docker commands, and manage deployments from your terminal.</div>
<div class="tabs"><div class="tab" id="s02-t1">${ship}<span class="t">Ship an app</span><span class="n">I</span></div><div class="tab" id="s02-t2">${key}<span class="t">One key</span><span class="n">II</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the hook card arrives as 01 left it, then sinks to a ghost
    // (it is a ghost before the name starts to draw, so the two never read at once)
    tl.fromTo($("#s02-ghost"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.06, duration: 1.1, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { opacity: 1 }, { opacity: 0.07, duration: 0.55, ease: "power2.out" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.06 }, { scale: 1.09, duration: Math.max(0.2, T - 1.1), ease: "none", immediateRender: false }, S + 1.1);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "XO");
    tl.fromTo($("#s02-wm"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, w0 - 0.3);
    tl.fromTo(text, { strokeDashoffset: 1900, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.3);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.3);
    k.rise($("#s02-dek"), k.word(seg, "create") - 0.1, { y: 14, dur: 0.8 });
    k.rise($("#s02-t1"), k.word(seg, "apps") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-t2"), k.word(seg, "sign-in") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("XO") - 0.3, vol: 0.14 }];
  },
};
