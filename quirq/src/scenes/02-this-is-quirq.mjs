// 02 · This is quirq. The simulator from 01 (its frame at the cut, where 01 left it) sinks to
// a ghost; the name draws its outline on "quirq" and fills; the address and README.md:5's
// promise land on "open"; who works here lands on "people" and "agents" (the hub's own
// list, 10 Dec 2026: owner sharmasuraj0123 and six members; agents euler, jobs, liftoff).

import { mount, SIM } from "./_mount.mjs";

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s02 .ghost .mount::before, #s02 .ghost .mount::after { display: none; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 176px; height: 300px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 250px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 514px; text-align: center; font: 400 30px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s02 .dek i { font: italic var(--serif-w) 38px/1 var(--serif); color: var(--ink2); margin-left: 14px; }
#s02 .tabs { position: absolute; left: 0; right: 0; top: 622px; display: flex; justify-content: center; gap: 30px; }
#s02 .tab { height: 82px; display: flex; align-items: center; gap: 18px; padding: 0 34px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 41px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .tab svg { width: 34px; height: 34px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .tab .t { font: 400 30px/1 Inter, sans-serif; color: var(--ink); }
#s02 .tab .n { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const m = mount(ctx, "sim-storm-855.png", SIM.CROP, SIM.M, { id: "s02-g", IW: 1920 });
    const people = `<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c0-3.4 2.7-5.6 6-5.6s6 2.2 6 5.6"/><circle cx="17" cy="9" r="2.5"/><path d="M15.8 14.1c2.9.1 5.2 2 5.2 5"/></svg>`;
    const agent = `<svg viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 7V4"/><circle cx="12" cy="3.2" r="1"/><circle cx="9" cy="13" r="1.2"/><circle cx="15" cy="13" r="1.2"/><path d="M2 12v3M22 12v3"/></svg>`;
    return `<div class="ghost" id="s02-ghost">${m.html}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">quirq</text></svg></div>
<div class="dek" id="s02-dek">hub.quirq.dev/quirq/quirq<i>no sign-in needed to look around</i></div>
<div class="tabs"><div class="tab" id="s02-people">${people}<span class="n">PEOPLE</span><span class="t">an owner and six members</span></div><div class="tab" id="s02-agents">${agent}<span class="n">AGENTS</span><span class="t">euler, jobs and liftoff</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the simulator arrives as 01 left it (pulled back to 0.8 from its corner), then sinks
    tl.fromTo($("#s02-g"), { scale: 0.8, transformOrigin: "0 0" }, { scale: 0.8, transformOrigin: "0 0", duration: 0.1 }, S);
    // and drifts to the centre under the name (the mount's centre is 159 px left of it)
    tl.fromTo($("#s02-ghost"), { opacity: 1, x: 0, scale: 1, transformOrigin: "50% 40%" }, { opacity: 0.1, x: 159, scale: 1.06, duration: 1.4, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.06 }, { scale: 1.09, duration: Math.max(0.2, T - 1.4), ease: "none", immediateRender: false }, S + 1.4);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "quirq");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.35);
    k.rise($("#s02-dek"), k.word(seg, "open") - 0.15, { y: 14, dur: 0.8 });
    k.rise($("#s02-people"), k.word(seg, "people") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-agents"), k.word(seg, "agents") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
  },
};
