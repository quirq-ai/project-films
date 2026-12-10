// 13 · Close. Back to paper over Acme's overview (the LOCAL RUN), a ghost this time; the name
// draws its outline on "team" and fills; the README's second line lands on "Push"
// (README:3-4); the repository arrives on "every"; the maker's credit settles under it (MADE BY
// QuirqAI, with the quirq mark). Then stillness while the music resolves.

import { mount } from "./_mount.mjs";

const CROP = { x: 256, y: 0, w: 1024, h: 520 };
const M = { x: 370, y: 200, w: 1180 };

export default {
  id: "13",
  css: `
#s13 .ghost { position: absolute; inset: 0; }
#s13 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s13 .ghost .mount::before, #s13 .ghost .mount::after { display: none; }
#s13 .wm { position: absolute; left: 0; right: 0; top: 186px; height: 300px; }
#s13 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s13 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 250px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s13 .tag { position: absolute; left: 0; right: 0; top: 510px; text-align: center; font: italic var(--serif-w) 44px/1.2 var(--serif); color: var(--ink2); }
#s13 .url { position: absolute; left: 50%; top: 628px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s13 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s13 .credit { position: absolute; left: 50%; top: 780px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s13 .credit svg { width: 30px; height: 30px; }
#s13 .credit .tile { fill: var(--ink); }
#s13 .credit .q { fill: var(--bg); }
#s13 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s13 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const m = mount(ctx, "local-hub@2x.png", CROP, M, { id: "s13-g" });
    const git = `<svg viewBox="0 0 24 24"><circle cx="6" cy="5.5" r="2.2"/><circle cx="6" cy="18.5" r="2.2"/><circle cx="18" cy="9" r="2.2"/><path d="M6 7.7v8.6M18 11.2c0 4-5 3.5-10.6 6"/></svg>`;
    return `<div class="ghost" id="s13-ghost">${m.html}</div>
<div class="wm" id="s13-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">hub</text></svg></div>
<div class="tag" id="s13-tag">Push with plain git, and every connected copy gets the change within seconds.</div>
<div class="url" id="s13-url">${git}github.com/quirq-ai/hub</div>
<div class="credit" id="s13-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s13-ghost"), { opacity: 0, scale: 1.1, transformOrigin: "50% 50%" }, { opacity: 0.07, scale: 1.04, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s13-ghost"), { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    const b = k.word(seg, "team");
    const text = $("#s13-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, b - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, b + 0.6);
    tl.fromTo($("#s13-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, b - 0.35);
    k.rise($("#s13-tag"), k.word(seg, "Push") - 0.12, { y: 14, dur: 0.8 });
    const ev = k.word(seg, "every");
    tl.fromTo($("#s13-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, ev - 0.1);
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s13-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("team") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.word("every") - 0.05, vol: 0.2 }];
  },
};
