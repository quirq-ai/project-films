// 02 · This is Writings. The figure from 01 sinks to a ghost; the name draws its outline on
// "Writings" and fills; the site's own dek (the live index, 10 Dec 2026) sits under it on
// "research"; the three promises from the repo arrive as pills on "one", "self-contained"
// and "each": one HTML file per piece (README.md:35-37), figures by hand (README.md:36-37),
// claims with a status (AGENTS.md:63-64).

import { mount } from "./_mount.mjs";

const CROP = { x: 330, y: 362, w: 1125, h: 556 };
const M = { x: 160, y: 222, w: 1240 };

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s02 .ghost .mount::before, #s02 .ghost .mount::after { display: none; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 190px; height: 300px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 240px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 3200; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 516px; text-align: center; font: italic var(--serif-w) 40px/1.25 var(--serif); color: var(--ink2); }
#s02 .pills { position: absolute; left: 0; right: 0; top: 632px; display: flex; justify-content: center; gap: 26px; }
#s02 .pill { height: 76px; display: flex; align-items: center; gap: 16px; padding: 0 32px 0 24px; background: var(--surface); border: 2px solid var(--line); border-radius: 38px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .pill svg { width: 30px; height: 30px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .pill .t { font: 400 28px/1 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
`,
  html(ctx) {
    const m = mount(ctx, "wiq-path@2x.png", CROP, M, { id: "s02-g" });
    const fileIc = `<svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 15.5h6"/></svg>`;
    const penIc = `<svg viewBox="0 0 24 24"><path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/></svg>`;
    const tagIc = `<svg viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/></svg>`;
    return `<div class="ghost" id="s02-ghost">${m.html}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 300"><text x="960" y="230" text-anchor="middle">Writings</text></svg></div>
<div class="dek" id="s02-dek">Long-form research on agentic systems and the measurement of work.</div>
<div class="pills"><div class="pill" id="s02-p1">${fileIc}<span class="t">One HTML file per piece</span></div><div class="pill" id="s02-p2">${penIc}<span class="t">Figures drawn by hand</span></div><div class="pill" id="s02-p3">${tagIc}<span class="t">Claims with a status</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the figure arrives as 01 left it, then sinks to a ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1.02, transformOrigin: "50% 50%" }, { opacity: 0.1, scale: 1.08, duration: 1.4, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.08 }, { scale: 1.11, duration: Math.max(0.2, T - 1.4), ease: "none", immediateRender: false }, S + 1.4);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "Writings");
    tl.fromTo(text, { strokeDashoffset: 3200, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" }, w0 - 0.4);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.4);
    k.rise($("#s02-dek"), k.word(seg, "research") - 0.1, { y: 14, dur: 0.8 });
    k.rise($("#s02-p1"), k.word(seg, "one") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-p2"), k.word(seg, "self-contained") - 0.05, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-p3"), k.word(seg, "each") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("Writings") - 0.35, vol: 0.14 }];
  },
};
