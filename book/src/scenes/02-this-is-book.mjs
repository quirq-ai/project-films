// 02 · This is Book. The week from 01 sinks to a ghost; the name draws its outline on
// "Book" and fills; the README's own promise sits under it; the two sides of the product
// arrive as tabs on "people" and "agents" (they are chapters I and II).

import { mount } from "./_mount.mjs";

const CROP = { x: 461, y: 246, w: 958, h: 520 };
const M = { x: 330, y: 210, w: 1180 };

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s02 .ghost .mount::before, #s02 .ghost .mount::after { display: none; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 196px; height: 300px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 250px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 520px; text-align: center; font: italic var(--serif-w) 40px/1.25 var(--serif); color: var(--ink2); }
#s02 .tabs { position: absolute; left: 0; right: 0; top: 628px; display: flex; justify-content: center; gap: 30px; }
#s02 .tab { height: 82px; display: flex; align-items: center; gap: 18px; padding: 0 34px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 41px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .tab svg { width: 34px; height: 34px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .tab .t { font: 400 30px/1 Inter, sans-serif; color: var(--ink); }
#s02 .tab .n { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const m = mount(ctx, "live-week@2x.png", CROP, M, { id: "s02-g" });
    const cal = `<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h3M13 14h3M8 17h3"/></svg>`;
    const term = `<svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="M6.5 10l3 2.5-3 2.5M12 16h5"/></svg>`;
    return `<div class="ghost" id="s02-ghost">${m.html}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">Book</text></svg></div>
<div class="dek" id="s02-dek">Share a link. Visitors choose a time. Your agent handles the calendar.</div>
<div class="tabs"><div class="tab" id="s02-people">${cal}<span class="t">A page for your visitors</span><span class="n">I</span></div><div class="tab" id="s02-agents">${term}<span class="t">An API for your agent</span><span class="n">II</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the week arrives as 01 left it, then sinks to a ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1.025, transformOrigin: "50% 50%" }, { opacity: 0.12, scale: 1.08, duration: 1.4, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.08 }, { scale: 1.11, duration: Math.max(0.2, T - 1.4), ease: "none", immediateRender: false }, S + 1.4);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "Book");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.35);
    k.rise($("#s02-dek"), k.word(seg, "self-hosted") - 0.1, { y: 14, dur: 0.8 });
    k.rise($("#s02-people"), k.word(seg, "people") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-agents"), k.word(seg, "agents") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
  },
};
