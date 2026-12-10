// 12 · Close. The open's board returns on "Your move" (f1-seq-3, the club player's reply) and
// sinks to a ghost; the name draws its outline on "Notebook" and fills; the page's own line
// lands on "played"; the live address settles under it. No maker credit: neither the page nor
// its files name one (SERIES.md, FACTS.md). Then stillness while the music resolves.

import { mount } from "./_nc.mjs";

const CROP = { x: 0, y: 0, w: 1080, h: 740 };
const M = { x: 455, y: 166, w: 1010 };

export default {
  id: "12",
  css: `
#s12 .ghost { position: absolute; inset: 0; }
#s12 .wm { position: absolute; left: 0; right: 0; top: 196px; height: 300px; }
#s12 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s12 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 214px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s12 .tag { position: absolute; left: 0; right: 0; top: 500px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s12 .url { position: absolute; left: 50%; top: 628px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 25px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s12 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
`,
  html(ctx) {
    const m = mount(ctx, "f1-seq-3@2x.png", CROP, M, { id: "s12-g", iw: 1080 });
    const board = `<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="1.5"/><path d="M3.5 12h17M12 3.5v17"/><path d="M3.5 7.75h4.25V3.5M12 12h4.25v4.25h4.25M7.75 12v4.25H3.5M16.25 3.5v4.25H12"/></svg>`;
    return `<div class="ghost" id="s12-ghost">${m.html}</div>
<div class="wm" id="s12-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">Notebook Chess</text></svg></div>
<div class="tag" id="s12-tag">Chess played on the back page of a maths book.</div>
<div class="url" id="s12-url">${board}notebook-chess-xo-jw9nj8l.dev.apps.hello-xo.nl</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const nb = k.word(seg, "Notebook");
    // the open's board comes back as it was, then sinks to a ghost under the name
    tl.fromTo($("#s12-ghost"), { opacity: 0, scale: 1.03, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1.0, duration: 0.6, ease: "power2.out" }, S + 0.02);
    tl.fromTo($("#s12-ghost"), { opacity: 1 }, { opacity: 0.1, duration: 1.2, ease: "power2.inOut", immediateRender: false }, nb - 0.6);
    tl.fromTo($("#s12-g-cam"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.06, duration: T, ease: "none" }, S);
    const text = $("#s12-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, nb - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, nb + 0.6);
    tl.fromTo($("#s12-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, nb - 0.35);
    k.rise($("#s12-tag"), k.word(seg, "played") - 0.12, { y: 14, dur: 0.8 });
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s12-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.8, ease: "power3.out" }, end + 0.25);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("Notebook") - 0.3, vol: 0.14 }];
  },
};
