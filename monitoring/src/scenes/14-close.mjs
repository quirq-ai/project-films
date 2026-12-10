// 14 · Close. The overview from 01 comes back for the callback ("Fifty-eight repositories"), its
// "58 repos" ringed again, then sinks to a ghost; the name draws its outline on "Monitoring" and fills; the Calendar's own lead
// (app/(calendar)/page.tsx:44) lands on "what changed"; the live address arrives on "org"; the
// maker's credit settles under it (Made by QuirqAI, with the quirq mark), then stillness while
// the music resolves. The film ends on the URL.

import { mount } from "./_mount.mjs";

const CROP = { x: 224, y: 394, w: 1152, h: 634 };
const M = { x: 350, y: 208, w: 1220 };

export default {
  id: "14",
  css: `
#s14 .ghost { position: absolute; inset: 0; }
#s14 .wm { position: absolute; left: 0; right: 0; top: 186px; height: 300px; }
#s14 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s14 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 230px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s14 .tag { position: absolute; left: 0; right: 0; top: 506px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s14 .url { position: absolute; left: 50%; top: 628px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s14 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s14 .credit { position: absolute; left: 50%; top: 780px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s14 .credit svg { width: 30px; height: 30px; }
#s14 .credit .tile { fill: var(--ink); }
#s14 .credit .q { fill: var(--bg); }
#s14 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s14 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const sc = M.w / CROP.w, h = Math.round(CROP.h * sc);
    const lx = Math.round((345 - CROP.x) * sc), ly = Math.round((428 - CROP.y) * sc);
    const ring = `<svg class="callouts" viewBox="0 0 ${M.w} ${h}" width="${M.w}" height="${h}"><ellipse pathLength="100" id="s14-ring" cx="${lx}" cy="${ly}" rx="${Math.round(38 * sc)}" ry="${Math.round(17 * sc)}"/></svg>`;
    const m = mount(ctx, "raw-board@2x.png", CROP, M, { id: "s14-g", extra: ring });
    const cal = `<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h3M13 14h3M8 17h3"/></svg>`;
    return `<div class="ghost" id="s14-ghost">${m.html}</div>
<div class="wm" id="s14-wm"><svg viewBox="0 0 1920 300"><text x="960" y="230" text-anchor="middle">Monitoring</text></svg></div>
<div class="tag" id="s14-tag">What changed across the org, one day at a time.</div>
<div class="url" id="s14-url">${cal}monitoring-lac-chi.vercel.app</div>
<div class="credit" id="s14-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the overview from 01 returns for the callback, ringed again, then sinks to a ghost
    const b = k.word(seg, "Monitoring:");
    tl.fromTo($("#s14-ghost"), { opacity: 0, scale: 1.04, transformOrigin: "50% 50%" }, { opacity: 0.9, scale: 1.02, duration: 1.0, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s14-ghost"), { scale: 1.02 }, { scale: 1, duration: Math.max(0.2, T - 1.1), ease: "none", immediateRender: false }, S + 1.1);
    tl.fromTo($("#s14-ghost"), { opacity: 0.9 }, { opacity: 0.1, duration: 1.1, ease: "power2.inOut", immediateRender: false }, b - 1.0);
    k.draw([$("#s14-ring")], k.word(seg, "Fifty-eight") - 0.05, 0.8, 0, "power2.inOut");
    const text = $("#s14-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, b - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, b + 0.6);
    tl.fromTo($("#s14-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, b - 0.35);
    k.rise($("#s14-tag"), k.word(seg, "what") - 0.12, { y: 14, dur: 0.8 });
    tl.fromTo($("#s14-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, k.word(seg, "org,") - 0.1);
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s14-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("Monitoring:") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.word("org,") - 0.05, vol: 0.2 }];
  },
};
