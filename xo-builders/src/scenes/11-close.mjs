// 11 · Close. Book's finished factory from 01 returns as a ghost, drifting back; the app's own
// headline ("Every repository has a building story.", the connect dialog) lands on "Every";
// the name draws its outline on "XO" and fills; the live address arrives on "watch". No
// maker credit: the served app names none. The HUD counts Book's files once more, the
// callback to the open. Then stillness while the music resolves.

import { still } from "./_kit.mjs";

const IMG = { w: 2000, h: 1250 };
const CROP = { x: 330, y: 300, w: 1340, h: 754 };
const M = { x: 400, y: 200, w: 1200 };

export default {
  id: "11",
  css: `
#s11 .ghost { position: absolute; inset: 0; }
#s11 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s11 .ghost .mount::before, #s11 .ghost .mount::after { display: none; }
#s11 .wm { position: absolute; left: 0; right: 0; top: 214px; height: 240px; }
#s11 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s11 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 200px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s11 .tag { position: absolute; left: 0; right: 0; top: 500px; text-align: center; font: italic var(--serif-w) 48px/1.2 var(--serif); color: var(--ink2); }
#s11 .url { position: absolute; left: 50%; top: 624px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 25px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s11 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
`,
  html(ctx) {
    const g = still(ctx, "book-end-z@1x.png", IMG, CROP, M, { id: "s11-g" });
    const globe = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/></svg>`;
    return `<div class="ghost" id="s11-ghost">${g.html}</div>
<div class="wm" id="s11-wm"><svg viewBox="0 0 1920 240"><text x="960" y="186" text-anchor="middle">XO Builders</text></svg></div>
<div class="tag" id="s11-tag">Every repository has a building story.</div>
<div class="url" id="s11-url">${globe}xo-builders-xo-vzvb4vc.dev.apps.hello-xo.nl</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s11-ghost"), { opacity: 0, scale: 1.08, transformOrigin: "50% 50%" }, { opacity: 0.12, scale: 1.03, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s11-ghost"), { scale: 1.03 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    k.rise($("#s11-tag"), k.word(seg, "Every") - 0.12, { y: 14, dur: 0.8 });
    const xo = k.word(seg, "XO");
    const text = $("#s11-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, xo - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, xo + 0.6);
    tl.fromTo($("#s11-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, xo - 0.35);
    const w = k.word(seg, "watch");
    tl.fromTo($("#s11-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, w - 0.15);
    k.counter(S + 0.4, "FILES", 0, 0.01);
    k.counter(S + 0.5, "FILES", 34, 1.6);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("XO") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.word("watch") - 0.1, vol: 0.2 }];
  },
};
