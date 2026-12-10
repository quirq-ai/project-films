// 13 · Close. Dawn returns over a ghost of the open's transcripts plate. The product's own
// mark (assets/logo.svg at 24328e6, copied as a capture) settles on "Argus" while the name
// draws its outline and fills; the tagline, the site's own words, lands on "local-first";
// the address follows the last word, then the maker's credit from the LICENSE and
// pyproject.toml, and the fork it is. Then stillness while the music resolves.

export default {
  id: "13",
  css: `
#s13 .ghost { position: absolute; left: 108px; top: 114px; width: 1440px; height: 900px; opacity: 0; }
#s13 .mark { position: absolute; left: 50%; top: 196px; width: 104px; height: 104px; margin-left: -52px; border-radius: 24px; box-shadow: 0 18px 40px -20px rgba(28,27,24,.45); }
#s13 .wm { position: absolute; left: 0; right: 0; top: 296px; height: 240px; }
#s13 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s13 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 210px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s13 .tag { position: absolute; left: 0; right: 0; top: 548px; text-align: center; font: italic var(--serif-w) 44px/1.2 var(--serif); color: var(--ink2); }
#s13 .url { position: absolute; left: 50%; top: 646px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 12px 28px 12px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 26px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s13 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s13 .credit { position: absolute; left: 50%; top: 752px; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 10px 28px; border-radius: 22px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s13 .credit .row { display: flex; align-items: baseline; gap: 14px; }
#s13 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s13 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
#s13 .credit .fork { font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); }
`,
  html(ctx) {
    const eye = `<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`;
    return `<div class="ghost" id="s13-ghost">${ctx.plate("transcripts")}</div>
<img class="mark" id="s13-mark" src="${ctx.capture("argus-logo.svg")}" alt="">
<div class="wm" id="s13-wm"><svg viewBox="0 0 1920 240"><text x="960" y="196" text-anchor="middle">Argus</text></svg></div>
<div class="tag" id="s13-tag">Local-first, permanent, and honest about cost.</div>
<div class="url" id="s13-url">${eye}krishbhimani.github.io/argus</div>
<div class="credit" id="s13-credit"><div class="row"><span class="by">BY</span><span class="name">Krish Bhimani</span><span class="by">· MIT</span></div><div class="fork">quirq-ai/argus-code is a fork of KrishBhimani/argus-code</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the open's plate returns as a ghost, drawn, drifting back
    tl.fromTo($("#s13-ghost"), { opacity: 0, scale: 1.08, transformOrigin: "40% 50%" }, { opacity: 0.3, scale: 1.03, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s13-ghost"), { scale: 1.03 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    const a = k.word(seg, "Argus");
    // it recedes as the name arrives, so the close ends clean
    tl.fromTo($("#s13-ghost"), { opacity: 0.3 }, { opacity: 0.07, duration: 0.9, ease: "power2.inOut", immediateRender: false }, a - 0.7);
    tl.fromTo($("#s13-mark"), { opacity: 0, scale: 0.7, y: 10 }, { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: "back.out(1.6)" }, a - 0.45);
    const text = $("#s13-wm text");
    // the name is held out of the frame until its outline starts to draw
    tl.fromTo($("#s13-wm"), { opacity: 0 }, { opacity: 1, duration: 0.01, ease: "none" }, a - 0.35);
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, a - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, a + 0.6);
    tl.fromTo($("#s13-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, a - 0.35);
    k.rise($("#s13-tag"), k.word(seg, "local-first") - 0.12, { y: 14, dur: 0.8 });
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s13-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, end + 0.1);
    tl.fromTo($("#s13-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.7);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("Argus") - 0.3, vol: 0.14 },
      { name: "seal", at: ctx.seg.voStart + ctx.seg.vo.duration + 0.1, vol: 0.18 },
    ];
  },
};
