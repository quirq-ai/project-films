// 02 · This is Quirq UI. The dashboard from 01 sinks to a ghost; the name draws its outline
// on "Quirq" and fills; the README's promise (README.md:3, shortened) rises on "Meta's"; the
// source line (npm: @astryxdesign/core 0.6.5, Meta Open Source, MIT) on "Astryx"; the three
// kinds arrive as tabs with their live counts on "components", "blocks" and "templates";
// "shadcn registry" is underlined as it is said.

import { mount } from "./_mount.mjs";
import { CROP, M } from "./01-one-command.mjs";

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s02 .ghost .mount::before, #s02 .ghost .mount::after { display: none; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 176px; height: 300px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 236px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 500px; text-align: center; font: italic var(--serif-w) 40px/1.25 var(--serif); color: var(--ink2); }
#s02 .dek span { position: relative; white-space: nowrap; }
#s02 .dek u { position: absolute; left: 0; right: 0; bottom: -2px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s02 .src { position: absolute; left: 0; right: 0; top: 578px; text-align: center; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s02 .tabs { position: absolute; left: 0; right: 0; top: 650px; display: flex; justify-content: center; gap: 30px; }
#s02 .tab { height: 82px; display: flex; align-items: center; gap: 16px; padding: 0 34px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 41px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .tab svg { width: 34px; height: 34px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .tab .n { font: var(--display-w) 40px/1 var(--display); color: var(--ink); }
#s02 .tab .t { font: 400 28px/1 Inter, sans-serif; color: var(--ink2); }
`,
  html(ctx) {
    const m = mount(ctx, "rt-prev-template-dashboard@2x.png", CROP, M, { id: "s02-g" });
    const comp = `<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="10" rx="5"/><circle cx="15.5" cy="12" r="2.6"/></svg>`;
    const block = `<svg viewBox="0 0 24 24"><rect x="3" y="3.5" width="18" height="7" rx="1.8"/><rect x="3" y="13.5" width="8" height="7" rx="1.8"/><rect x="13" y="13.5" width="8" height="7" rx="1.8"/></svg>`;
    const page = `<svg viewBox="0 0 24 24"><rect x="3.5" y="3" width="17" height="18" rx="2.2"/><path d="M3.5 7.5h17M8 7.5v13.5"/></svg>`;
    return `<div class="ghost" id="s02-ghost">${m.html}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 300"><text x="960" y="232" text-anchor="middle">Quirq UI</text></svg></div>
<div class="dek" id="s02-dek">Every component, block and page template of Astryx, as a <span>shadcn registry<u id="s02-u"></u></span>.</div>
<div class="src" id="s02-src">ASTRYX 0.6.5 · META OPEN SOURCE · MIT</div>
<div class="tabs"><div class="tab" id="s02-t1">${comp}<span class="n">166</span><span class="t">components</span></div><div class="tab" id="s02-t2">${block}<span class="n">659</span><span class="t">blocks</span></div><div class="tab" id="s02-t3">${page}<span class="n">55</span><span class="t">page templates</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the dashboard arrives as 01 left it, then sinks to a ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1.03, transformOrigin: "50% 50%" }, { opacity: 0.1, scale: 1.08, duration: 1.4, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.08 }, { scale: 1.11, duration: Math.max(0.2, T - 1.4), ease: "none", immediateRender: false }, S + 1.4);
    const text = $("#s02-wm text");
    const q = k.word(seg, "Quirq");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, q - 0.3);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, q + 0.65);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, q - 0.3);
    k.rise($("#s02-dek"), k.word(seg, "Meta's") - 0.1, { y: 14, dur: 0.8 });
    k.rise($("#s02-src"), k.word(seg, "Astryx") - 0.1, { y: 10, dur: 0.6 });
    k.rise($("#s02-t1"), k.word(seg, "components") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-t2"), k.word(seg, "blocks") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-t3"), k.word(seg, "templates") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.strike($("#s02-u"), k.word(seg, "shadcn") - 0.05, 0.6, 0);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("Quirq") - 0.3, vol: 0.14 }];
  },
};
