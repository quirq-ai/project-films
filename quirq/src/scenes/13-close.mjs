// 13 · Close. Dawn returns (the engine blends night back to paper) over the simulator from
// the open, a ghost this time; the name draws its outline on "quirq" and fills; the three
// things every channel has (README.md:3) land as chips on "owner", "input" and "output"; the
// address on "hub"; the maker's credit settles under it (Made by QuirqAI, with the quirq
// mark). Then stillness while the music resolves.

import { mount, SIM } from "./_mount.mjs";

export default {
  id: "13",
  css: `
#s13 .ghost { position: absolute; inset: 0; }
#s13 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s13 .ghost .mount::before, #s13 .ghost .mount::after { display: none; }
#s13 .wm { position: absolute; left: 0; right: 0; top: 176px; height: 300px; }
#s13 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s13 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 250px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s13 .chips { position: absolute; left: 0; right: 0; top: 512px; display: flex; justify-content: center; align-items: center; gap: 22px; }
#s13 .chip { height: 66px; padding: 0 28px; border: 2px solid var(--ink); border-radius: 33px; display: flex; align-items: center; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink); background: var(--surface); }
#s13 .chips .plus { font: 400 24px/1 "JetBrains Mono", monospace; color: var(--muted); }
#s13 .url { position: absolute; left: 50%; top: 638px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s13 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s13 .credit { position: absolute; left: 50%; top: 780px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s13 .credit svg { width: 30px; height: 30px; }
#s13 .credit .tile { fill: var(--ink); }
#s13 .credit .q { fill: var(--bg); }
#s13 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s13 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const m = mount(ctx, "sim-storm-855.png", SIM.CROP, SIM.M, { id: "s13-g", IW: 1920 });
    const hash = `<svg viewBox="0 0 24 24"><path d="M9 3.5L7 20.5M17 3.5l-2 17M4 9h16.5M3.5 15H20"/></svg>`;
    return `<div class="ghost" id="s13-ghost">${m.html}</div>
<div class="wm" id="s13-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">quirq</text></svg></div>
<div class="chips"><span class="chip" id="s13-c1">an owner</span><span class="plus" id="s13-p1">+</span><span class="chip" id="s13-c2">an input</span><span class="plus" id="s13-p2">+</span><span class="chip" id="s13-c3">one delivered output</span></div>
<div class="url" id="s13-url">${hash}hub.quirq.dev/quirq/quirq</div>
<div class="credit" id="s13-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the simulator from the open returns as a ghost, centred under the name, drifting back
    tl.fromTo($("#s13-ghost"), { opacity: 0, x: 0, scale: 1.1, transformOrigin: "50% 40%" }, { opacity: 0.1, x: 0, scale: 1.04, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s13-ghost"), { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    const q = k.word(seg, "quirq");
    const text = $("#s13-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, q - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, q + 0.6);
    tl.fromTo($("#s13-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, q - 0.35);
    k.rise($("#s13-c1"), k.word(seg, "owner") - 0.15, { y: 16, dur: 0.6, ease: "back.out(1.6)" });
    k.fade($("#s13-p1"), k.word(seg, "input") - 0.3, 0.3);
    k.rise($("#s13-c2"), k.word(seg, "input") - 0.15, { y: 16, dur: 0.6, ease: "back.out(1.6)" });
    k.fade($("#s13-p2"), k.word(seg, "delivered") - 0.3, 0.3);
    k.rise($("#s13-c3"), k.word(seg, "delivered") - 0.1, { y: 16, dur: 0.6, ease: "back.out(1.6)" });
    const hub = k.word(seg, "hub");
    tl.fromTo($("#s13-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, hub - 0.3);
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s13-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("quirq") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.word("hub") - 0.2, vol: 0.2 }];
  },
};
