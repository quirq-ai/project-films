// 02 · This is Notebook Chess. The open's board sinks to a ghost; the name draws its outline
// on "Notebook" and fills; the page's own subtitle sits under it (index.html:17); the app's
// three JavaScript files arrive as tabs on their words, with their real line counts (FACTS.md:
// engine.js 620, doodle.js 281, app.js 467), and the note that they are served as written.

import { mount } from "./_nc.mjs";

const CROP = { x: 0, y: 0, w: 1080, h: 740 };
const M = { x: 455, y: 166, w: 1010 };

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s02 .ghost .mount::before, #s02 .ghost .mount::after { display: none; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 176px; height: 300px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 214px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 478px; text-align: center; font: italic var(--serif-w) 42px/1.25 var(--serif); color: var(--ink2); }
#s02 .tabs { position: absolute; left: 0; right: 0; top: 596px; display: flex; justify-content: center; gap: 30px; }
#s02 .tab { height: 86px; display: flex; align-items: center; gap: 18px; padding: 0 32px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 43px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .tab svg { width: 32px; height: 32px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .tab .t { font: 500 30px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s02 .tab .n { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
#s02 .note { position: absolute; left: 0; right: 0; top: 728px; text-align: center; font: italic var(--serif-w) 30px/1.2 var(--serif); color: var(--muted); }
`,
  html(ctx) {
    const m = mount(ctx, "f1-seq-3@2x.png", CROP, M, { id: "s02-g", iw: 1080 });
    const file = `<svg viewBox="0 0 24 24"><path d="M6 2.8h8.2L19 7.6v13.6H6z"/><path d="M14 2.8v5h5"/><path d="M9 12.5h7M9 16h5"/></svg>`;
    const tab = (id, name, n) => `<div class="tab" id="s02-${id}">${file}<span class="t">${name}</span><span class="n">${n} LINES</span></div>`;
    return `<div class="ghost" id="s02-ghost">${m.html}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">Notebook Chess</text></svg></div>
<div class="dek" id="s02-dek">played on the back page of a maths book</div>
<div class="tabs">${tab("engine", "engine.js", 620)}${tab("doodle", "doodle.js", 281)}${tab("app", "app.js", 467)}</div>
<div class="note" id="s02-note">plain modules, served as written: no build step</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1.0, transformOrigin: "50% 50%" }, { opacity: 0.1, scale: 1.06, duration: 1.4, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.06 }, { scale: 1.09, duration: Math.max(0.2, T - 1.4), ease: "none", immediateRender: false }, S + 1.4);
    const w0 = k.word(seg, "Notebook");
    const text = $("#s02-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.35);
    k.rise($("#s02-dek"), k.word(seg, "Chess") + 0.2, { y: 14, dur: 0.8 });
    k.rise($("#s02-engine"), k.word(seg, "engine") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-doodle"), k.word(seg, "doodled") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-app"), k.word(seg, "three") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-note"), k.word(seg, "plain") - 0.05, { y: 12, dur: 0.7 });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("Notebook") - 0.3, vol: 0.14 }];
  },
};
