// 13 · Close. Dawn returns (the engine blends night back to paper). The name draws its
// outline on "Space" and fills; an orbit is engraved round it on "orbit"; the tagline lands on
// "Your"; the live address arrives on "device"; the maker's credit settles under it as the
// voice ends (MADE BY QuirqAI, with the quirq mark), because the live page names its maker:
// "A product by quirq.ai" (public/index.html:44). Then stillness while the music resolves.

export default {
  id: "13",
  css: `
#s13 .wm { position: absolute; left: 0; right: 0; top: 196px; height: 300px; }
#s13 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s13 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 236px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s13 .orb { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
#s13 .orb ellipse { stroke: var(--con); stroke-width: 1.6; fill: none; stroke-dasharray: 100 110; }
#s13 .orb circle { stroke: var(--link); stroke-width: 2.4; fill: var(--bg); stroke-dasharray: 100 110; }
#s13 .tag { position: absolute; left: 0; right: 0; top: 548px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s13 .url { position: absolute; left: 50%; top: 664px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 22px; border: 2px solid var(--link); border-radius: 999px; font: 500 26px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s13 .url svg { width: 26px; height: 26px; stroke: var(--link); stroke-width: 1.8; fill: none; stroke-linecap: round; }
#s13 .credit { position: absolute; left: 50%; top: 780px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s13 .credit svg { width: 30px; height: 30px; }
#s13 .credit .tile { fill: var(--ink); }
#s13 .credit .q { fill: var(--bg); }
#s13 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s13 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const planet = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6.5"/><ellipse cx="12" cy="12" rx="10.5" ry="3.6" transform="rotate(-18 12 12)"/></svg>`;
    return `<svg class="orb" viewBox="0 0 1920 1080" data-layout-ignore><ellipse pathLength="100" id="s13-orbit" cx="960" cy="356" rx="640" ry="118" transform="rotate(-6 960 356)"/><circle pathLength="100" id="s13-moon" cx="1596" cy="289" r="15"/></svg>
<div class="wm" id="s13-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">Space Drift</text></svg></div>
<div class="tag" id="s13-tag">Your files, in orbit, and still on your own device.</div>
<div class="url" id="s13-url">${planet}q-space-drift-xo-zxkzylx.dev.apps.hello-xo.nl</div>
<div class="credit" id="s13-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const b = k.word(seg, "Space");
    const text = $("#s13-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, b - 0.4);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, b + 0.55);
    tl.fromTo($("#s13-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, b - 0.4);
    // the orbit engraves round the name on "orbit"
    const o = k.word(seg, "orbit") - 0.45;
    k.draw([$("#s13-orbit")], o, 1.1, 0, "power2.inOut");
    k.draw([$("#s13-moon")], o + 0.85, 0.4, 0, "power2.out");
    tl.fromTo($("#s13-moon"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, o + 0.85);
    k.rise($("#s13-tag"), k.word(seg, "Your") - 0.12, { y: 14, dur: 0.8 });
    const d = k.word(seg, "device");
    tl.fromTo($("#s13-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, d - 0.05);
    // the maker's credit, as the voice ends
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s13-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("Space") - 0.35, vol: 0.14 }, { name: "seal", at: ctx.word("device") - 0.05, vol: 0.2 }];
  },
};
