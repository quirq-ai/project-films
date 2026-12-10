// 15 · Close. Dawn returns (the engine blends night back to paper) over the four cards of the
// hub's live home page, a ghost this time. The three chapters return as small tabs on "goal", "side" and
// "sync"; the name draws its outline on "spacehub" and fills; the home page's own headline
// lands on "where"; the address follows; the maker's credit settles under it (Made by
// QuirqAI, with the quirq mark). Then stillness while the music resolves.

import { mount } from "./_mount.mjs";

// the home page's four cards (a goal, chat, agents as teammates, plain git kept in sync)
const CROP = { x: 316, y: 404, w: 904, h: 316 };
const M = { x: 240, y: 230, w: 1440 };

export default {
  id: "15",
  css: `
#s15 .ghost { position: absolute; inset: 0; }
#s15 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s15 .ghost .mount::before, #s15 .ghost .mount::after { display: none; }
#s15 .wm { position: absolute; left: 0; right: 0; top: 160px; height: 300px; }
#s15 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s15 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 230px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s15 .tag { position: absolute; left: 0; right: 0; top: 486px; text-align: center; font: italic var(--serif-w) 44px/1.2 var(--serif); color: var(--ink2); }
#s15 .chips { position: absolute; left: 0; right: 0; top: 584px; display: flex; justify-content: center; gap: 18px; }
#s15 .chip { display: flex; align-items: center; gap: 12px; padding: 10px 22px; border: 1.5px solid var(--line); border-radius: 999px; background: var(--surface); font: 400 24px/1 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
#s15 .chip b { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s15 .url { position: absolute; left: 50%; top: 668px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s15 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s15 .credit { position: absolute; left: 50%; top: 782px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s15 .credit svg { width: 30px; height: 30px; }
#s15 .credit .tile { fill: var(--ink); }
#s15 .credit .q { fill: var(--bg); }
#s15 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s15 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const m = mount(ctx, "live-home@2x.png", CROP, M, { id: "s15-g" });
    const link = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9s1.3-6.3 3.9-9z"/></svg>`;
    return `<div class="ghost" id="s15-ghost">${m.html}</div>
<div class="wm" id="s15-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">spacehub</text></svg></div>
<div class="tag" id="s15-tag">Where people and AI agents work on the same projects.</div>
<div class="chips"><span class="chip" id="s15-c1"><b>I</b>A goal</span><span class="chip" id="s15-c2"><b>II</b>Side by side</span><span class="chip" id="s15-c3"><b>III</b>In sync</span></div>
<div class="url" id="s15-url">${link}hub.quirq.dev</div>
<div class="credit" id="s15-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the home page returns as a ghost, drifting back
    tl.fromTo($("#s15-ghost"), { opacity: 0, scale: 1.1, transformOrigin: "50% 50%" }, { opacity: 0.08, scale: 1.04, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s15-ghost"), { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    k.rise($("#s15-c1"), k.word(seg, "goal") - 0.15, { y: 14, dur: 0.6, ease: "back.out(1.6)" });
    k.rise($("#s15-c2"), k.word(seg, "side") - 0.15, { y: 14, dur: 0.6, ease: "back.out(1.6)" });
    k.rise($("#s15-c3"), k.word(seg, "sync") - 0.15, { y: 14, dur: 0.6, ease: "back.out(1.6)" });
    const b = k.word(seg, "spacehub");
    const text = $("#s15-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, b - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, b + 0.6);
    tl.fromTo($("#s15-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, b - 0.35);
    k.rise($("#s15-tag"), k.word(seg, "where") - 0.12, { y: 14, dur: 0.8 });
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s15-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, k.word(seg, "projects") + 0.1);
    tl.fromTo($("#s15-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.5);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("spacehub") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.word("projects") + 0.05, vol: 0.18 }];
  },
};
