// 13 · Close. Dawn returns (the engine blends night back to paper) over the opening's rig:
// the gate plate and the LOCAL RUN page, as in 01. The account is ringed on "private", the
// two lists on "two", the page on "public". On "vercel-activity" the rig falls back to a
// ghost and the name draws its outline and fills; the repository's own description lands on
// "workspace's" (github.com/quirq-ai/vercel-activity, About); the address arrives on
// "deploys"; the maker's credit settles under it (Made by QuirqAI, with the quirq mark).
// Then stillness while the music resolves.

import { mount } from "./_mount.mjs";

const CROP = { x: 236, y: 30, w: 1128, h: 880 };
const M = { x: 1070, y: 262, w: 716 };

export default {
  id: "13",
  css: `
#s13 .rig { position: absolute; inset: 0; }
#s13 .pw { position: absolute; left: 160px; top: 80px; width: 1600px; height: 1000px; }
#s13 .plate-svg .K { color: var(--ink); }
#s13 .plate-svg .K text { fill: var(--ink2); }
#s13 .plate-svg .K-0, #s13 .plate-svg .K-3 { color: var(--link); }
#s13 .plate-svg .K-4 { color: var(--ink2); }
#s13 .plate-svg .K-0 text { fill: var(--link); }
#s13 .wm { position: absolute; left: 0; right: 0; top: 176px; height: 300px; }
#s13 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s13 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 220px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2800; paint-order: stroke; }
#s13 .tag { position: absolute; left: 0; right: 0; top: 494px; text-align: center; font: italic var(--serif-w) 42px/1.25 var(--serif); color: var(--ink2); }
#s13 .url { position: absolute; left: 50%; top: 640px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s13 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s13 .credit { position: absolute; left: 50%; top: 780px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s13 .credit svg { width: 30px; height: 30px; }
#s13 .credit .tile { fill: var(--ink); }
#s13 .credit .q { fill: var(--bg); }
#s13 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s13 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const m = mount(ctx, "local-home-tall@2x.png", CROP, M, { id: "s13-m" });
    const branch = `<svg viewBox="0 0 24 24"><circle cx="6" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="7" r="2.2"/><path d="M6 7.2v9.6M18 9.2c0 5-6 4.5-11 7.8"/></svg>`;
    return `<div class="rig" id="s13-rig">
  <div class="pw">${ctx.plate("gate")}</div>
  ${m.html}
  <svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
    <rect pathLength="100" id="s13-r1" x="182" y="170" width="460" height="690" rx="18"/>
    <rect pathLength="100" id="s13-r2" x="748" y="296" width="248" height="546" rx="18"/>
    <rect pathLength="100" id="s13-r3" x="1036" y="226" width="774" height="632" rx="20"/>
  </svg>
</div>
<div class="wm" id="s13-wm" data-layout-allow-overlap><svg viewBox="0 0 1920 300" data-layout-allow-overlap><text x="960" y="230" text-anchor="middle" data-layout-allow-overlap>vercel-activity</text></svg></div>
<div class="tag" id="s13-tag">Public dashboard of Vercel deployment activity<br>for the projects deployed from our workspace</div>
<div class="url" id="s13-url">${branch}github.com/quirq-ai/vercel-activity</div>
<div class="credit" id="s13-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s13-rig"), { opacity: 0, scale: 1.03, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 1.0, ease: "power2.out" }, S + 0.05);
    k.draw([$("#s13-r1")], k.word(seg, "private") - 0.2, 0.6, 0, "power2.inOut");
    k.draw([$("#s13-r2")], k.word(seg, "two") - 0.15, 0.55, 0, "power2.inOut");
    k.draw([$("#s13-r3")], k.word(seg, "public") - 0.2, 0.6, 0, "power2.inOut");
    const v = k.word(seg, "vercel-activity");
    tl.fromTo($("#s13-rig"), { opacity: 1, filter: "blur(0px)" }, { opacity: 0.08, filter: "blur(2px)", duration: 1.0, ease: "power2.inOut", immediateRender: false }, v - 0.45);
    tl.fromTo($("#s13-rig"), { scale: 1 }, { scale: 1.04, duration: Math.max(0.2, S + T - v), ease: "none", immediateRender: false }, v - 0.45);
    const text = $("#s13-wm text");
    tl.fromTo(text, { strokeDashoffset: 2800, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, v - 0.3);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, v + 0.6);
    tl.fromTo($("#s13-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, v - 0.3);
    k.rise($("#s13-tag"), k.word(seg, "workspace's") - 0.15, { y: 14, dur: 0.8 });
    const d = k.word(seg, "deploys");
    tl.fromTo($("#s13-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, d - 0.1);
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s13-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("vercel-activity") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.word("deploys") - 0.1, vol: 0.2 }];
  },
};
