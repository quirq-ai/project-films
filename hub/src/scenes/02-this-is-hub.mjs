// 02 · This is hub. Acme's overview (the LOCAL RUN demo hub) sinks to a ghost; the name draws
// its outline on "hub" and fills; the README's own line sits under it (README:3); the two
// chapters arrive as tabs, one team on "team" and plain git on "agents".

import { mount } from "./_mount.mjs";

const CROP = { x: 256, y: 0, w: 1024, h: 520 };
const M = { x: 370, y: 200, w: 1180 };

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s02 .ghost .mount::before, #s02 .ghost .mount::after { display: none; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 190px; height: 300px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 260px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 520px; text-align: center; font: italic var(--serif-w) 42px/1.25 var(--serif); color: var(--ink2); }
#s02 .tabs { position: absolute; left: 0; right: 0; top: 632px; display: flex; justify-content: center; gap: 30px; }
#s02 .tab { height: 82px; display: flex; align-items: center; gap: 18px; padding: 0 34px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 41px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .tab svg { width: 34px; height: 34px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .tab .t { font: 400 29px/1 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
#s02 .tab .n { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s02 .lr { position: absolute; left: 120px; top: 168px; display: flex; align-items: center; gap: 14px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s02 .lr b { font-weight: 500; color: var(--ink2); }
#s02 .lr i { display: block; width: 40px; height: 1.5px; background: var(--line); }
`,
  html(ctx) {
    const m = mount(ctx, "local-hub@2x.png", CROP, M, { id: "s02-g" });
    const team = `<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 13.6c2.8.2 5 2.1 5 5.4"/></svg>`;
    const git = `<svg viewBox="0 0 24 24"><circle cx="6" cy="5.5" r="2.2"/><circle cx="6" cy="18.5" r="2.2"/><circle cx="18" cy="9" r="2.2"/><path d="M6 7.7v8.6M18 11.2c0 4-5 3.5-10.6 6"/></svg>`;
    return `<div class="ghost" id="s02-ghost">${m.html}</div>
<div class="lr" id="s02-lr"><b>LOCAL RUN</b><i></i><span>ACME, A DEMO HUB</span></div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">hub</text></svg></div>
<div class="dek" id="s02-dek">One team's git hub, shared by its people and AI agents.</div>
<div class="tabs"><div class="tab" id="s02-team">${team}<span class="t">One team, its people and agents</span><span class="n">I</span></div><div class="tab" id="s02-git">${git}<span class="t">Plain git, on every copy</span><span class="n">II</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s02-ghost"), { opacity: 0.5, scale: 1.0, transformOrigin: "50% 50%" }, { opacity: 0.07, scale: 1.06, duration: 1.4, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.06 }, { scale: 1.09, duration: Math.max(0.2, T - 1.4), ease: "none", immediateRender: false }, S + 1.4);
    tl.fromTo($("#s02-lr"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.1);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "hub");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.35);
    k.rise($("#s02-dek"), k.word(seg, "server") - 0.1, { y: 14, dur: 0.8 });
    k.rise($("#s02-team"), k.word(seg, "team") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-git"), k.word(seg, "agents") - 0.2, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("hub") - 0.3, vol: 0.14 }];
  },
};
