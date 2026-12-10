// 12 · Close (paper). The callback: the home view the film opened on (home-wide, live, a fresh
// profile) returns in a band mount above the name. "XO Earth" engraves its outline on "XO"
// and fills; the app's own line, "A real place. A new perspective." (index @237254), lands on
// "real" and "new"; the live address arrives as the line ends; the credit from projects.json
// settles under it, then the map providers the app itself names in its settings dialog (the
// globe's own small credit row is cropped out of every frame). No maker credit: the app names
// none. Then stillness while the music resolves.

import { still } from "./_kit.mjs";

const CROP = { x: 460, y: 70, w: 830, h: 260 };
const B = { x: 550, y: 156, w: 820 };

export default {
  id: "12",
  css: `
#s12 .mcap { position: absolute; left: ${B.x}px; top: 425px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s12 .wm { position: absolute; left: 0; right: 0; top: 450px; height: 150px; }
#s12 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s12 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 124px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 2600; paint-order: stroke; }
#s12 .tag { position: absolute; left: 0; right: 0; top: 592px; display: flex; justify-content: center; gap: 22px; font: italic var(--serif-w) 42px/1.2 var(--serif); color: var(--ink2); }
#s12 .tag .dot { color: var(--muted); font-style: normal; }
#s12 .row { position: absolute; left: 0; right: 0; display: flex; justify-content: center; }
#s12 .url { display: inline-flex; align-items: center; gap: 14px; padding: 11px 26px 11px 22px; border: 2px solid var(--link); border-radius: 999px; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s12 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; }
#s12 .credit { display: inline-flex; align-items: baseline; gap: 16px; white-space: nowrap; }
#s12 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s12 .credit .name { font: italic var(--serif-w) 26px/1.3 var(--serif); color: var(--ink); text-align: left; }
`,
  html(ctx) {
    const m = still(ctx, "home-wide", CROP, B, { id: "s12-m" });
    const icon = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>`;
    return `${m.html}
<div class="mcap" id="s12-mcap">THE HOME VIEW, AGAIN · LIVE</div>
<div class="wm" id="s12-wm"><svg viewBox="0 0 1920 150"><text x="960" y="112" text-anchor="middle">XO Earth</text></svg></div>
<div class="tag"><span id="s12-w1">a real place</span><span class="dot" id="s12-d1">·</span><span id="s12-w2">a new perspective</span></div>
<div class="row" style="top:668px"><div class="url" id="s12-url">${icon}earth-xo-ninqr1a.dev.apps.hello-xo.nl</div></div>
<div class="row" style="top:742px"><div class="credit" id="s12-credit"><span class="by">CREDIT</span><span class="name">Globe imagery: NASA Blue Marble (NASA GSFC, Reto Stockli and Robert Simmon).<br>Destination photos from Pexels.</span></div></div>
<div class="row" style="top:830px"><div class="credit" id="s12-maps"><span class="by">MAPS</span><span class="name">Imagery, street maps and elevation by Esri · built with CesiumJS</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s12-m"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s12-m-cam"), { scale: 1.06, transformOrigin: "50% 80%" }, { scale: 1, duration: T, ease: "power1.out" }, S);
    k.rise($("#s12-mcap"), S + 0.6, { y: 6, dur: 0.5 });
    const g = k.word(seg, "XO");
    const text = $("#s12-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, g - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, g + 0.6);
    tl.fromTo($("#s12-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, g - 0.35);
    k.rise($("#s12-w1"), k.word(seg, "real") - 0.15, { y: 14, dur: 0.6 });
    k.rise([$("#s12-d1"), $("#s12-w2")], k.word(seg, "new") - 0.15, { y: 14, dur: 0.6, stagger: 0.06 });
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s12-url"), end - 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s12-credit"), end + 0.5, { y: 12, dur: 0.9, ease: "power2.out" });
    k.rise($("#s12-maps"), end + 0.9, { y: 10, dur: 0.8, ease: "power2.out" });
  },
  sfx(ctx) {
    const end = ctx.seg.voStart + ctx.seg.vo.duration;
    return [{ name: "pencil", at: ctx.word("XO") - 0.3, vol: 0.14 }, { name: "seal", at: end + 0.55, vol: 0.22 }];
  },
};
