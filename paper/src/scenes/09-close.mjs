// 09 · Close. The page as the session left it (a8-final) on "a blank page that remembers",
// sinking to a ghost; the name draws its outline on "Paper" and fills; the app's own caption,
// "A little room to think" (index.html:42), lands on "little"; the live address settles under
// it. No maker credit: no file the app serves names one (SERIES.md, FACTS.md). Then stillness
// while the music resolves.

import { mount } from "./_kit.mjs";

const CROP = { x: 372, y: 186, w: 1000, h: 600 };
const M = { x: 460, y: 196, w: 1000 };

export default {
  id: "09",
  css: `
#s09 .ghost { position: absolute; inset: 0; }
#s09 .wm { position: absolute; left: 0; right: 0; top: 212px; height: 300px; }
#s09 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s09 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 230px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s09 .tag { position: absolute; left: 0; right: 0; top: 520px; text-align: center; font: italic var(--serif-w) 48px/1.2 var(--serif); color: var(--ink2); }
#s09 .url { position: absolute; left: 50%; top: 652px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 25px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s09 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
`,
  html(ctx) {
    const m = mount(ctx, "a8-final@2x.png", CROP, M, { id: "s09-g" });
    const pen = `<svg viewBox="0 0 24 24"><path d="M4 20l1.2-4.6L15.8 4.8a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8z"/><path d="M13.8 6.8l3.4 3.4"/></svg>`;
    return `<div class="ghost" id="s09-ghost">${m.html}</div>
<div class="wm" id="s09-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">Paper</text></svg></div>
<div class="tag" id="s09-tag">a little room to think</div>
<div class="url" id="s09-url">${pen}paper-xo-xxmewqe.dev.apps.hello-xo.nl</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const name = k.word(seg, "Paper");
    tl.fromTo($("#s09-ghost"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, S + 0.02);
    tl.fromTo($("#s09-ghost"), { opacity: 1 }, { opacity: 0.07, duration: 1.2, ease: "power2.inOut", immediateRender: false }, name - 0.6);
    tl.fromTo($("#s09-g-cam"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.06, duration: T, ease: "none" }, S);
    const text = $("#s09-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, name - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, name + 0.6);
    tl.fromTo($("#s09-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, name - 0.35);
    k.rise($("#s09-tag"), k.word(seg, "little") - 0.12, { y: 14, dur: 0.8 });
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s09-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.8, ease: "power3.out" }, end + 0.2);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("Paper") - 0.3, vol: 0.14 }];
  },
};
