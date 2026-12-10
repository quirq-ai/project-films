// 02 · This is cli console. The manual page from 01 sinks to a ghost; the name draws its
// outline on "cli" and fills; the README's tagline (README:3) sits under it on "turns"; the
// two chapters arrive as tabs: help into forms (I) on "forms", review, then run (II) on
// "review".

import { term, termCss } from "./_term.mjs";

export default {
  id: "02",
  css: `${termCss("#s02")}
#s02 .ghost { position: absolute; inset: 0; }
#s02 .ghost .term { box-shadow: none; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 196px; height: 300px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 230px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 520px; text-align: center; font: italic var(--serif-w) 42px/1.25 var(--serif); color: var(--ink2); }
#s02 .tabs { position: absolute; left: 0; right: 0; top: 628px; display: flex; justify-content: center; gap: 30px; }
#s02 .tab { height: 82px; display: flex; align-items: center; gap: 18px; padding: 0 34px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 41px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .tab svg { width: 34px; height: 34px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .tab .t { font: 400 30px/1 Inter, sans-serif; color: var(--ink); }
#s02 .tab .n { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const form = `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M6.5 9.5h5M6.5 14.5h4"/><rect x="13.5" y="8" width="5" height="3" rx="1.5"/><rect x="13.5" y="13" width="5" height="3" rx="1.5"/></svg>`;
    const run = `<svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="M6.5 10l3 2.5-3 2.5M12 16h5"/></svg>`;
    return `<div class="ghost" id="s02-ghost">${term(ctx, "s02", { ghost: true })}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 300"><text x="960" y="226" text-anchor="middle" data-layout-allow-overlap>cli console</text></svg></div>
<div class="dek" id="s02-dek">Your command-line tools, in one local workspace.</div>
<div class="tabs"><div class="tab" id="s02-t1">${form}<span class="t">Help into forms</span><span class="n">I</span></div><div class="tab" id="s02-t2">${run}<span class="t">Review, then run</span><span class="n">II</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // The page sinks fast, so the name never draws over legible text.
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1.0, transformOrigin: "50% 45%" }, { opacity: 0.07, scale: 1.06, duration: 0.7, ease: "power2.out" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.06 }, { scale: 1.11, duration: Math.max(0.2, T - 0.7), ease: "none", immediateRender: false }, S + 0.7);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "cli");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.3);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.8);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.3);
    k.rise($("#s02-dek"), k.word(seg, "turns") - 0.1, { y: 14, dur: 0.8 });
    k.rise($("#s02-t1"), k.word(seg, "forms") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-t2"), k.word(seg, "review") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("cli") - 0.3, vol: 0.14 }];
  },
};
