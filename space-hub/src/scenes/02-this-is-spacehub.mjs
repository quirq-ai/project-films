// 02 · This is spacehub. The feed from 01 sinks to a ghost; the name draws its outline on
// "spacehub" and fills; the hub's own line from its home page (live, 10 Dec 2026: "spacehub
// is git hosting for teams of people and agents") sits under it; the three chapters arrive
// as tabs on "goal", "side" and "sync".

import { mount } from "./_mount.mjs";

const CROP = { x: 284, y: 214, w: 972, h: 500 };
const M = { x: 334, y: 220, w: 1252 };

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s02 .ghost .mount::before, #s02 .ghost .mount::after { display: none; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 190px; height: 300px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 230px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 516px; text-align: center; font: italic var(--serif-w) 40px/1.25 var(--serif); color: var(--ink2); }
#s02 .tabs { position: absolute; left: 0; right: 0; top: 628px; display: flex; justify-content: center; gap: 26px; }
#s02 .tab { height: 82px; display: flex; align-items: center; gap: 18px; padding: 0 32px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 41px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .tab svg { width: 34px; height: 34px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .tab .t { font: 400 30px/1 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
#s02 .tab .n { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const m = mount(ctx, "live-activity@2x.png", CROP, M, { id: "s02-g" });
    const goal = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/></svg>`;
    const pair = `<svg viewBox="0 0 24 24"><circle cx="8" cy="8" r="3.2"/><path d="M2.5 19c.6-3.4 2.8-5.2 5.5-5.2s4.9 1.8 5.5 5.2"/><rect x="14.5" y="5" width="7.5" height="6.5" rx="1.6"/><path d="M18.2 3v2M16.6 8.2h.01M19.8 8.2h.01M14.5 19c.4-2.6 1.6-4 3.7-4s3.3 1.4 3.7 4"/></svg>`;
    const sync = `<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 0 1-13.7 5.6M4 12a8 8 0 0 1 13.7-5.6"/><path d="M17.7 2.8v3.8h-3.8M6.3 21.2v-3.8h3.8"/></svg>`;
    return `<div class="ghost" id="s02-ghost">${m.html}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">spacehub</text></svg></div>
<div class="dek" id="s02-dek">Git hosting for teams of people and agents.</div>
<div class="tabs"><div class="tab" id="s02-t1">${goal}<span class="t">A goal</span><span class="n">I</span></div><div class="tab" id="s02-t2">${pair}<span class="t">Side by side</span><span class="n">II</span></div><div class="tab" id="s02-t3">${sync}<span class="t">In sync</span><span class="n">III</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the feed arrives as 01 left it, then sinks to a ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1.02, transformOrigin: "50% 50%" }, { opacity: 0.1, scale: 1.08, duration: 1.4, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.08 }, { scale: 1.11, duration: Math.max(0.2, T - 1.4), ease: "none", immediateRender: false }, S + 1.4);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "spacehub");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.35);
    k.rise($("#s02-dek"), w0 + 0.9, { y: 14, dur: 0.8 });
    k.rise($("#s02-t1"), k.word(seg, "goal") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-t2"), k.word(seg, "side") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-t3"), k.word(seg, "sync") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("spacehub") - 0.3, vol: 0.14 }];
  },
};
