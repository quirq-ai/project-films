// 11 · Close. Dawn returns over a ghost of the home page from the open (home-a, a live
// capture of 10 Dec 2026). On "blue" the open's ring finds the Work globe again and its 51
// returns on "fifty-one"; both leave on "underneath". The name draws its outline on "quirq"
// and fills; the open's promise returns under it; the live address arrives on "live"; the
// maker's credit settles under it (Made by QuirqAI, with the quirq mark). Then stillness
// while the music resolves.

import { still } from "./_kit.mjs";

const FULL = { x: 0, y: 0, w: 1600, h: 1000 };
const M = { x: 448, y: 224, w: 1024 };

export default {
  id: "11",
  css: `
#s11 .ghost { position: absolute; inset: 0; }
#s11 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s11 .ghost .mount::before, #s11 .ghost .mount::after { display: none; }
#s11 .callouts .thick { stroke-width: 3; }
#s11 .n51 { position: absolute; white-space: nowrap; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--link); }
#s11 .n51 b { font: var(--display-w) 64px/1 var(--display); letter-spacing: 0; color: var(--link); margin-right: 12px; vertical-align: -6px; }
#s11 .wm { position: absolute; left: 0; right: 0; top: 186px; height: 300px; }
#s11 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s11 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 250px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s11 .tag { position: absolute; left: 0; right: 0; top: 510px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s11 .url { position: absolute; left: 50%; top: 628px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s11 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s11 .credit { position: absolute; left: 50%; top: 780px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s11 .credit svg { width: 30px; height: 30px; }
#s11 .credit .tile { fill: var(--ink); }
#s11 .credit .q { fill: var(--bg); }
#s11 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s11 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const m = still(ctx, "home-a@2x.png", FULL, M, { id: "s11-g" });
    // the Work globe in home-a (page centre 1277, 500)
    const c = { x: m.X(1277), y: m.Y(500) }, r = Math.round(120 * m.s);
    // a globe on its orbit: the address mark
    const orb = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10.5" ry="4.2" transform="rotate(-18 12 12)"/></svg>`;
    return `<div class="ghost" id="s11-ghost">${m.html}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080"><circle pathLength="100" class="thick" id="s11-ring" cx="${c.x}" cy="${c.y}" r="${r}"/></svg>
<div class="n51" id="s11-51" style="left:${c.x + r + 22}px;top:${c.y - 22}px"><b>51</b>REPOSITORIES</div>
<div class="wm" id="s11-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">quirq orbit</text></svg></div>
<div class="tag" id="s11-tag">quirq's agency site as an orbit of globes.</div>
<div class="url" id="s11-url">${orb}quirq-orbit-xo-y24ube8.dev.apps.hello-xo.nl</div>
<div class="credit" id="s11-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const W = (w) => k.word(seg, w);
    // the open's home page returns as a ghost, drifting back
    tl.fromTo($("#s11-ghost"), { opacity: 0, scale: 1.1, transformOrigin: "50% 50%" }, { opacity: 0.1, scale: 1.04, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s11-ghost"), { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    // it steps back further once the name arrives
    tl.fromTo($("#s11-ghost"), { opacity: 0.1 }, { opacity: 0.045, duration: 1.2, ease: "power1.inOut", immediateRender: false }, W("underneath"));
    // and leaves with the address, so the last frame is only the name, the address and the credit
    tl.fromTo($("#s11-ghost"), { opacity: 0.045 }, { opacity: 0, duration: 0.9, ease: "power1.in", immediateRender: false }, W("live") - 0.15);
    // the open's ring and its count, once more
    k.draw([$("#s11-ring")], W("blue") - 0.15, 0.6, 0, "power2.out");
    k.rise($("#s11-51"), W("fifty-one") - 0.1, { y: 10, dur: 0.5 });
    tl.fromTo([$("#s11-ring"), $("#s11-51")], { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, W("underneath") + 0.1);
    // the name, the promise, the address, the maker
    const q = W("quirq");
    const text = $("#s11-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, q - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, q + 0.6);
    tl.fromTo($("#s11-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, q - 0.35);
    k.rise($("#s11-tag"), W("orbit") + 0.2, { y: 14, dur: 0.8 });
    tl.fromTo($("#s11-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, W("live") - 0.15);
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s11-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("quirq") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.word("live") - 0.1, vol: 0.2 }];
  },
};
