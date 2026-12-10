// 02 · Lockstep Arena. The kickoff from 01 holds on its last frame and sinks away; the
// name (the page's own title) draws its outline on "Lockstep" and fills; under it, what the
// game is made of (1 to 4 players, three drones: server.gd:61, offline.gd:34); the two halves
// of the film arrive as tabs on "game" and "netcode" (they are chapters I and II); the engine
// line comes from the served build (Godot 4.7.2, Jolt Physics in the project settings).

import { mount } from "./_mount.mjs";

const CROP = { x: 100, y: 50, w: 1400, h: 900 };
const M = { x: 120, y: 226, w: 1000 };

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s02 .ghost .mount::before, #s02 .ghost .mount::after { display: none; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 200px; height: 290px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 218px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 1800; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 508px; text-align: center; font: italic var(--serif-w) 40px/1.25 var(--serif); color: var(--ink2); }
#s02 .tabs { position: absolute; left: 0; right: 0; top: 614px; display: flex; justify-content: center; gap: 30px; }
#s02 .tab { height: 82px; display: flex; align-items: center; gap: 18px; padding: 0 34px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 41px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .tab svg { width: 34px; height: 34px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .tab .t { font: 400 30px/1 Inter, sans-serif; color: var(--ink); }
#s02 .tab .n { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s02 .stack { position: absolute; left: 0; right: 0; top: 748px; text-align: center; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
`,
  html(ctx) {
    const m = mount(ctx, "start-end.png", CROP, M, { id: "s02-g" });
    const ball = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M5.2 7.5c4 1.6 9.6 1.6 13.6 0M5.2 16.5c4-1.6 9.6-1.6 13.6 0"/></svg>`;
    const net = `<svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="7" height="6" rx="1.5"/><rect x="14.5" y="4" width="7" height="6" rx="1.5"/><rect x="8.5" y="15" width="7" height="6" rx="1.5"/><path d="M6 10v2.5h12V10M12 12.5V15"/></svg>`;
    return `<div class="ghost" id="s02-ghost">${m.html}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 290"><text x="960" y="222" text-anchor="middle">Lockstep Arena</text></svg></div>
<div class="dek" id="s02-dek">Up to four players, three drones, one shared physics world.</div>
<div class="tabs"><div class="tab" id="s02-game">${ball}<span class="t">A physics game</span><span class="n">I</span></div><div class="tab" id="s02-net">${net}<span class="t">Its lockstep netcode</span><span class="n">II</span></div></div>
<div class="stack" id="s02-stack">GODOT 4.7.2 · JOLT PHYSICS · A WEB BUILD</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the kickoff arrives as 01 left it, then sinks to a ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1, transformOrigin: "35% 50%" }, { opacity: 0.12, scale: 1.04, duration: 0.9, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { opacity: 0.12, scale: 1.04 }, { opacity: 0, scale: 1.06, duration: 0.9, ease: "power1.out", immediateRender: false }, S + 0.9);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "Lockstep");
    tl.fromTo(text, { strokeDashoffset: 1800, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" }, w0 - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.7);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.35);
    k.rise($("#s02-dek"), k.word(seg, "multiplayer") - 0.15, { y: 14, dur: 0.8 });
    k.rise($("#s02-game"), k.word(seg, "game") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-net"), k.word(seg, "netcode") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.fade($("#s02-stack"), k.word(seg, "netcode") + 0.45, 0.6);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("Lockstep") - 0.3, vol: 0.14 }];
  },
};
