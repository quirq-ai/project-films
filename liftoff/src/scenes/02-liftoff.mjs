// 02 · Liftoff. The card from 01 sinks to a ghost; the name draws its outline on "Liftoff"
// and fills; the README's own first line sits under it (README:3); then the promise arrives
// on its words: the passwords kept encrypted on this computer (README:3, 160), and the
// sequence it runs, login, build and push, ending in the registry check, in the accent
// (README:3, 166-176).

import { hookCSS, hookHTML } from "./_hook.mjs";

export default {
  id: "02",
  css:
    hookCSS("02") +
    `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 150px; height: 300px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 250px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 462px; text-align: center; font: italic var(--serif-w) 40px/1.25 var(--serif); color: var(--ink2); }
#s02 .row { position: absolute; left: 0; right: 0; display: flex; justify-content: center; align-items: center; gap: 16px; }
#s02 .pill { height: 74px; display: flex; align-items: center; gap: 16px; padding: 0 32px 0 24px; background: var(--surface); border: 2px solid var(--line); border-radius: 37px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); white-space: nowrap; }
#s02 .pill svg { width: 32px; height: 32px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .pill .t { font: 400 29px/1 Inter, sans-serif; color: var(--ink); }
#s02 .pill .n { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s02 .pill.acc { border-color: var(--link); }
#s02 .pill.acc svg { stroke: var(--link); }
#s02 .pill.acc .t, #s02 .pill.acc .n { color: var(--link); }
#s02 .arr { width: 40px; height: 18px; stroke: var(--muted); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
`,
  html(ctx) {
    const lock = `<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><path d="M12 14.5v2.5"/></svg>`;
    const check = `<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.2 15.2L20 20"/><path d="M7.8 10.6l2 2 3.6-3.8"/></svg>`;
    const arr = (id) => `<svg class="arr" id="${id}" viewBox="0 0 40 18"><path d="M2 9h34M29 3l7 6-7 6"/></svg>`;
    const step = (id, n, t) => `<div class="pill" id="${id}"><span class="n">${n}</span><span class="t">${t}</span></div>`;
    return `<div class="ghost" id="s02-ghost" data-layout-ignore>${hookHTML(ctx, "02")}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">Liftoff</text></svg></div>
<div class="dek" id="s02-dek">A local deploy console for XO Launchpad docker apps.</div>
<div class="row" style="top:566px"><div class="pill" id="s02-enc">${lock}<span class="t">Passwords kept encrypted on your computer</span></div></div>
<div class="row" style="top:676px">${step("s02-s1", "1", "Login")}${arr("s02-a1")}${step("s02-s2", "2", "Build")}${arr("s02-a2")}${step("s02-s3", "3", "Push")}${arr("s02-a3")}<div class="pill acc" id="s02-s4">${check}<span class="n">4</span><span class="t">Check the registry</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the card from 01 arrives as it was left, then sinks to a ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1.015, transformOrigin: "50% 50%" }, { opacity: 0.1, scale: 1.08, duration: 1.3, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.08 }, { scale: 1.11, duration: Math.max(0.2, T - 1.3), ease: "none", immediateRender: false }, S + 1.3);
    // it gives way to the line under the name
    tl.fromTo($("#s02-ghost"), { opacity: 0.1 }, { opacity: 0, duration: 1.0, ease: "power1.inOut", immediateRender: false }, k.word(seg, "Liftoff") + 0.6);
    // the name: outline, then fill
    const w0 = k.word(seg, "Liftoff");
    const text = $("#s02-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w0 - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.35);
    k.rise($("#s02-dek"), w0 + 0.75, { y: 14, dur: 0.8 });
    // the promise, on its words
    k.rise($("#s02-enc"), k.word(seg, "encrypted") - 0.15, { y: 20, dur: 0.7 });
    k.rise($("#s02-s1"), k.word(seg, "login") - 0.15, { y: 20, dur: 0.6 });
    k.rise($("#s02-a1"), k.word(seg, "build") - 0.3, { y: 0, dur: 0.3 });
    k.rise($("#s02-s2"), k.word(seg, "build") - 0.15, { y: 20, dur: 0.6 });
    k.rise($("#s02-a2"), k.word(seg, "push") - 0.3, { y: 0, dur: 0.3 });
    k.rise($("#s02-s3"), k.word(seg, "push") - 0.15, { y: 20, dur: 0.6 });
    k.rise($("#s02-a3"), k.word(seg, "checks") - 0.3, { y: 0, dur: 0.3 });
    tl.fromTo($("#s02-s4"), { opacity: 0, scale: 1.2, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.5, ease: "power4.out" }, k.word(seg, "checks") - 0.1);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("Liftoff") - 0.3, vol: 0.14 },
      { name: "tick", at: ctx.word("login") - 0.1, vol: 0.12 },
      { name: "tick", at: ctx.word("build") - 0.1, vol: 0.12 },
      { name: "tick", at: ctx.word("push") - 0.1, vol: 0.12 },
      { name: "seal", at: ctx.word("checks") - 0.05, vol: 0.2 },
    ];
  },
};
