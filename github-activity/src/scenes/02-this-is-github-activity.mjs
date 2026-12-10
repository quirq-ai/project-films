// 02 · This is GitHub activity. The dashboard from 01 sinks to a blurred ghost; the name draws its
// outline on "GitHub" and fills (there is no logo file, so the name is typeset); the README's
// own list sits under it on "dashboard" (README:3-5); the two owners the page reads by default
// (src/lib/github.ts:5) arrive on "quirq's", with their public repositories on
// 10 Dec 2026, 21:38 UTC: 59 and 6, the 65 of 01 (FACTS.md).

import { mount } from "./_mount.mjs";

const CROP = { x: 230, y: 0, w: 1140, h: 612 };
const M = { x: 350, y: 215, w: 1220 };

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s02 .ghost .mount::before, #s02 .ghost .mount::after { display: none; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 206px; height: 260px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 196px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 1800; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 494px; text-align: center; font: italic var(--serif-w) 40px/1.25 var(--serif); color: var(--ink2); }
#s02 .owners { position: absolute; left: 0; right: 0; top: 612px; display: flex; justify-content: center; gap: 30px; }
#s02 .own { height: 82px; display: flex; align-items: center; gap: 18px; padding: 0 34px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 41px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .own svg { width: 34px; height: 34px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .own .t { font: 400 30px/1 Inter, sans-serif; color: var(--ink); }
#s02 .own .n { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const m = mount(ctx, "local-home-tall@2x.png", CROP, M, { id: "s02-g" });
    const org = `<svg viewBox="0 0 24 24"><rect x="4" y="3.5" width="11" height="17" rx="1.5"/><path d="M15 9h4.5a.5.5 0 0 1 .5.5V20.5H15M7.5 7.5h1.5M10.5 7.5H12M7.5 11h1.5M10.5 11H12M7.5 14.5h1.5M10.5 14.5H12M8.5 20.5v-2.5h3v2.5"/></svg>`;
    const user = `<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/></svg>`;
    return `<div class="ghost" id="s02-ghost">${m.html}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 260"><text x="960" y="196" text-anchor="middle">GitHub activity</text></svg></div>
<div class="dek" id="s02-dek">Commits per week, a live event feed, and a card per repo.</div>
<div class="owners"><div class="own" id="s02-o1">${org}<span class="t">quirq-ai</span><span class="n">59 PUBLIC</span></div><div class="own" id="s02-o2">${user}<span class="t">quirq-gates</span><span class="n">6 PUBLIC</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the page arrives as 01 left it, then sinks to a ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1.025, transformOrigin: "50% 50%", filter: "blur(0px)" }, { opacity: 0.07, scale: 1.08, filter: "blur(6px)", duration: 1.4, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.08 }, { scale: 1.11, duration: Math.max(0.2, T - 1.4), ease: "none", immediateRender: false }, S + 1.4);
    const text = $("#s02-wm text");
    const w0 = k.word(seg, "GitHub");
    tl.fromTo(text, { strokeDashoffset: 1800, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" }, w0 - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, w0 + 0.7);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, w0 - 0.35);
    k.rise($("#s02-dek"), k.word(seg, "dashboard") - 0.1, { y: 14, dur: 0.8 });
    k.rise($("#s02-o1"), k.word(seg, "quirq's") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-o2"), k.word(seg, "quirq's") + 0.1, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("GitHub") - 0.3, vol: 0.14 }];
  },
};
