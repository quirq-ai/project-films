// 02 · This is Fabric Chat. The #general view from 01 sinks to a ghost; the name draws its
// outline on "Fabric" and fills; the README's own first line sits under it (README.md:3); the
// two ways it runs (README.md:5-6) arrive as tabs, the sandbox and a company's own server.

import { mount } from "./_mount.mjs";

const CROP = { x: 495, y: 150, w: 1655, h: 550 };
const M = { x: 166, y: 236, w: 1588 };

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s02 .ghost .mount::before, #s02 .ghost .mount::after { display: none; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 196px; height: 300px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 230px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 516px; text-align: center; font: italic var(--serif-w) 40px/1.25 var(--serif); color: var(--ink2); }
#s02 .tabs { position: absolute; left: 0; right: 0; top: 628px; display: flex; justify-content: center; gap: 30px; }
#s02 .tab { height: 82px; display: flex; align-items: center; gap: 18px; padding: 0 34px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 41px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .tab svg { width: 34px; height: 34px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .tab .t { font: 400 30px/1 Inter, sans-serif; color: var(--ink); }
#s02 .tab .n { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const m = mount(ctx, "repo-chat.png", CROP, M, { id: "s02-g" });
    const laptop = `<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/><path d="M8 8.5h3M8 11h6"/></svg>`;
    const server = `<svg viewBox="0 0 24 24"><rect x="4" y="3.5" width="16" height="7" rx="1.5"/><rect x="4" y="13.5" width="16" height="7" rx="1.5"/><path d="M7.5 7h.01M7.5 17h.01M11 7h5M11 17h5"/></svg>`;
    return `<div class="ghost" id="s02-ghost">${m.html}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">Fabric Chat</text></svg></div>
<div class="dek" id="s02-dek">A Slack-style team chat where the database is a Hyperledger Fabric 2.5 ledger.</div>
<div class="tabs"><div class="tab" id="s02-sandbox">${laptop}<span class="t">The sandbox: three companies, one laptop</span><span class="n">I</span></div><div class="tab" id="s02-own">${server}<span class="t">A company's own server</span><span class="n">II</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the view arrives as 01 left it, then sinks to a ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1.012, transformOrigin: "50% 50%" }, { opacity: 0.08, scale: 1.08, duration: 1.4, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.08 }, { scale: 1.11, duration: Math.max(0.2, T - 1.4), ease: "none", immediateRender: false }, S + 1.4);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "Fabric");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.35);
    k.rise($("#s02-dek"), k.word(seg, "Slack-style") - 0.1, { y: 14, dur: 0.8 });
    k.rise($("#s02-sandbox"), k.word(seg, "transaction") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-own"), k.word(seg, "Hyperledger") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
  },
};
