// 13 · Close (dawn). The callback: the live molecule from 02 returns large and centred (the
// bundled example top-down, playing, 10 Dec 2026) for "Fifty commits, one molecule", then
// recedes into a small mount at the top as the name draws its outline on "Quirqy" and
// fills; the tagline lands on "repository"; the live address arrives after "3D"; the maker's
// credit settles under it (Made by QuirqAI, with the quirq mark) as the voice ends. Then
// stillness while the music resolves.

import { still, IMG } from "./_kit.mjs";

const CROP = { x: 300, y: 250, w: 1120, h: 361 };
const M = { x: 560, y: 156, w: 800 };

export default {
  id: "13",
  css: `
#s13 .rig { position: absolute; inset: 0; }
#s13 .mc { position: absolute; left: ${M.x}px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s13 .wm { position: absolute; left: 0; right: 0; top: 476px; height: 170px; }
#s13 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s13 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 150px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 2600; paint-order: stroke; }
#s13 .tag { position: absolute; left: 0; right: 0; top: 652px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s13 .row { position: absolute; left: 0; right: 0; display: flex; justify-content: center; }
#s13 .url { display: inline-flex; align-items: center; gap: 14px; padding: 12px 26px 12px 22px; border: 2px solid var(--link); border-radius: 999px; font: 500 24px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s13 .url svg { width: 26px; height: 26px; stroke: var(--link); stroke-width: 1.8; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s13 .credit { display: inline-flex; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; white-space: nowrap; }
#s13 .credit svg { width: 30px; height: 30px; }
#s13 .credit .tile { fill: var(--ink); }
#s13 .credit .q { fill: var(--bg); }
#s13 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s13 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const m = still(ctx, "live-top-c18@2x.png", IMG, CROP, M, { id: "s13-m" });
    // a small molecule: one carbon bonded to two atoms
    const mol = `<svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="7.5" r="3.6"/><circle cx="6.5" cy="19" r="3"/><circle cx="19.5" cy="19" r="3"/><path d="M11.2 10.6L8 16.4M14.8 10.6L18 16.4"/></svg>`;
    // the rig scales about the mount's centre: large and centred first, then back to M
    return `<div class="rig" id="s13-rig" data-ox="${M.x + M.w / 2}" data-oy="${(M.y + m.h / 2).toFixed(1)}">${m.html}
<div class="mc" id="s13-mc" style="top:${(M.y + m.h + 18).toFixed(1)}px">LIVE · QUIRQ-AI/XO-SPACE</div></div>
<div class="wm" id="s13-wm"><svg viewBox="0 0 1920 170"><text x="960" y="130" text-anchor="middle">Quirqy</text></svg></div>
<div class="tag" id="s13-tag">Explore a repository, its history and the people around it, in 3D.</div>
<div class="row" style="top:748px"><div class="url" id="s13-url">${mol}quirqy.vercel.app</div></div>
<div class="row" style="top:822px"><div class="credit" id="s13-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const q = k.word(seg, "Quirqy");
    const rig = $("#s13-rig");
    const origin = `${rig.dataset.ox}px ${rig.dataset.oy}px`;
    const back = q - 1.2; // the molecule recedes on "molecule", clear before the name draws
    tl.fromTo($("#s13-m"), { opacity: 0 }, { opacity: 1, duration: 0.9, ease: "power2.out" }, S + 0.05);
    tl.fromTo(rig, { scale: 1.5, y: 200, transformOrigin: origin }, { scale: 1.54, y: 200, transformOrigin: origin, duration: back - S, ease: "none" }, S);
    tl.fromTo(rig, { scale: 1.54, y: 200, transformOrigin: origin }, { scale: 1, y: 0, transformOrigin: origin, duration: 0.9, ease: "power3.inOut", immediateRender: false }, back);
    k.rise($("#s13-mc"), S + 0.5, { y: 8, dur: 0.6 });
    const text = $("#s13-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, q - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, q + 0.6);
    tl.fromTo($("#s13-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, q - 0.35);
    k.rise($("#s13-tag"), k.word(seg, "repository") - 0.12, { y: 14, dur: 0.8 });
    const u = k.word(seg, "3D") + 0.3;
    k.rise($("#s13-url"), u, { y: 16, dur: 0.7 });
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s13-credit"), Math.max(end + 0.4, u + 0.6), { y: 12, dur: 0.9, ease: "power2.out" });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("Quirqy") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.word("3D") + 0.3, vol: 0.2 }];
  },
};
