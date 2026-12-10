// 12 · Close. Dawn returns over a replay of the hook: the same live run from the 14:00
// ignition to midnight, large at first, then settling above the name as the HUD counts the
// acres again (0 to 2,248, the clip's own "Area burned"). The name draws its outline on
// "Wildfire" and fills; the tagline lands on "fire's"; the address arrives after the last
// word. No maker credit (the app's site names none). Then stillness while the music resolves.

import { clip, overlay } from "./_kit.mjs";

const M = { x: 400, y: 200, w: 1120 }, H = 650; // close.mp4, the hook's crop at its own size
const SC = 0.5; // the mount settles to half size, anchored at its top centre

export default {
  id: "12",
  css: `
#s12 .wm { position: absolute; left: 0; right: 0; top: ${M.y + Math.round(H * SC) + 22}px; height: 180px; }
#s12 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s12 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 150px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 2600; paint-order: stroke; }
#s12 .tag { position: absolute; left: 0; right: 0; top: ${M.y + Math.round(H * SC) + 206}px; text-align: center; font: italic var(--serif-w) 44px/1.2 var(--serif); color: var(--ink2); }
#s12 .url { position: absolute; left: 50%; top: ${M.y + Math.round(H * SC) + 286}px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 12px 26px 12px 22px; border: 2px solid var(--link); border-radius: 999px; font: 500 25px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s12 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
`,
  html(ctx) {
    const m = clip(ctx, "close.mp4", M, H, { id: "s12-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const globe = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/></svg>`;
    return `${m.frame}
<div class="wm" id="s12-wm"><svg viewBox="0 0 1920 180"><text x="960" y="140" text-anchor="middle">Wildfire Spread</text></svg></div>
<div class="tag" id="s12-tag">A fire's spread, hour by hour.</div>
<div class="url" id="s12-url">${globe}wildfire-spread-xo-ed8mhh9.dev.apps.hello-xo.nl</div>`;
  },
  extra(ctx) {
    const m = clip(ctx, "close.mp4", M, H, { id: "s12-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return m.video;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const mv = [$("s12-m"), $("s12-m-vw")];
    tl.fromTo(mv, { opacity: 0, y: 18, scale: 1, transformOrigin: "50% 0%" }, { opacity: 1, y: 0, scale: 1, transformOrigin: "50% 0%", duration: 0.8, ease: "power3.out" }, S + 0.02);
    // the replay settles above the name as the name begins
    const w = k.word(seg, "Wildfire");
    tl.fromTo(mv, { scale: 1 }, { scale: 0.5, transformOrigin: "50% 0%", duration: 1.1, ease: "power3.inOut", immediateRender: false }, w - 0.75);
    const text = el.querySelector("#s12-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w - 0.3);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, w + 0.65);
    tl.fromTo($("s12-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, w - 0.3);
    k.rise($("s12-tag"), k.word(seg, "fire's") - 0.12, { y: 14, dur: 0.8 });
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("s12-url"), { opacity: 0, y: 14, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.8, ease: "power3.out" }, end + 0.4);
    for (const [t, v, d] of seg.cnt) k.counter(S + t, "ACRES BURNED", v, d);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("Wildfire") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.seg.voStart + ctx.seg.vo.duration + 0.35, vol: 0.18 }];
  },
};
