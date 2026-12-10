// 13 · Close. Dawn returns over the hook's card, a ghost now (the same live capture as 01). On
// "folders" and "swipe" the open's two ends come back as small tabs (a folder, a post); the name
// draws its outline on "Instants" and fills; the portfolio's line lands on "team"; the address
// follows; the maker's credit settles under it (Made by QuirqAI, with the quirq mark). Then
// stillness while the music resolves.

import { mount } from "./_mount.mjs";

const CARD = { x: 568, y: 327, w: 696, h: 941 };
const M = { x: 715, y: 196, w: 490 };

export default {
  id: "13",
  css: `
#s13 .ghost { position: absolute; inset: 0; filter: blur(3px); }
#s13 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s13 .ghost .mount::before, #s13 .ghost .mount::after { display: none; }
#s13 .wm { position: absolute; left: 0; right: 0; top: 176px; height: 300px; }
#s13 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s13 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 230px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s13 .tag { position: absolute; left: 0; right: 0; top: 500px; text-align: center; font: italic var(--serif-w) 44px/1.2 var(--serif); color: var(--ink2); }
#s13 .chips { position: absolute; left: 0; right: 0; top: 590px; display: flex; justify-content: center; align-items: center; gap: 18px; }
#s13 .chip { display: flex; align-items: center; gap: 12px; padding: 10px 22px; border: 1.5px solid var(--line); border-radius: 999px; background: var(--surface); font: 400 22px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink); white-space: nowrap; }
#s13 .chip svg { width: 22px; height: 22px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s13 .to { font: 400 22px/1 "JetBrains Mono", monospace; color: var(--muted); }
#s13 .url { position: absolute; left: 50%; top: 668px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s13 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s13 .credit { position: absolute; left: 50%; top: 782px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s13 .credit svg { width: 30px; height: 30px; }
#s13 .credit .tile { fill: var(--ink); }
#s13 .credit .q { fill: var(--bg); }
#s13 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s13 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const m = mount(ctx, "feed-sci-1@2x.png", CARD, M, { id: "s13-g" });
    const fold = `<svg viewBox="0 0 24 24"><path d="M3 7.5V19h18V8.5h-9.5L9.5 6H4.2Q3 6 3 7.2z"/></svg>`;
    const card = `<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 15h8M8 18h5"/></svg>`;
    const link = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9s1.3-6.3 3.9-9z"/></svg>`;
    return `<div class="ghost" id="s13-ghost">${m.html}</div>
<div class="wm" id="s13-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">Instants</text></svg></div>
<div class="tag" id="s13-tag">A team library of research posts and videos.</div>
<div class="chips"><span class="chip" id="s13-c1">${fold}folders</span><span class="to" id="s13-to">to</span><span class="chip" id="s13-c2">${card}posts you can swipe</span></div>
<div class="url" id="s13-url">${link}instants.quirq.dev</div>
<div class="credit" id="s13-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s13-ghost"), { opacity: 0, scale: 1.16, transformOrigin: "50% 50%" }, { opacity: 0.05, scale: 1.08, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s13-ghost"), { scale: 1.08 }, { scale: 1.03, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    k.rise($("#s13-c1"), k.word(seg, "folders") - 0.15, { y: 14, dur: 0.6, ease: "back.out(1.6)" });
    k.fade($("#s13-to"), k.word(seg, "to") - 0.05, 0.4);
    k.rise($("#s13-c2"), k.word(seg, "posts") - 0.12, { y: 14, dur: 0.6, ease: "back.out(1.6)" });
    const b = k.word(seg, "instants");
    const text = $("#s13-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, b - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, b + 0.6);
    tl.fromTo($("#s13-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, b - 0.35);
    k.rise($("#s13-tag"), k.word(seg, "team") - 0.25, { y: 14, dur: 0.8 });
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s13-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, k.word(seg, "videos") + 0.15);
    tl.fromTo($("#s13-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.5);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("instants") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.word("videos") + 0.1, vol: 0.18 }];
  },
};
