// 13 · Close. Dawn returns, and FIG. 6 (one frame in, the same world out on every machine)
// comes back as a faint engraving behind the name, labels off. The callback first: "inputs,
// not positions", struck again on "positions"; the name draws its outline on "Lockstep" and
// fills; the tagline lands on "same"; the live address settles under it as the line ends. No
// maker credit: the served game names none. Then stillness while the music resolves.

export default {
  id: "13",
  css: `
#s13 .gp { position: absolute; left: 0; top: 79px; width: 1440px; height: 900px; transform-origin: 66% 40%; }
#s13 .gp .L-lbl, #s13 .gp .L-con, #s13 .gp text, #s13 .gp .K-2 path { display: none; }
#s13 .gp .plate-svg .L-acc, #s13 .gp .plate-svg .K { color: var(--ink); }
#s13 .cb { position: absolute; left: 0; right: 0; top: 258px; text-align: center; font: italic var(--serif-w) 40px/1.2 var(--serif); color: var(--ink2); }
#s13 .cb .in { color: var(--link); }
#s13 .cb .po { position: relative; }
#s13 .cb .po i { position: absolute; left: -4px; right: -4px; top: 56%; height: 3px; background: var(--ink); transform-origin: 0 50%; }
#s13 .wm { position: absolute; left: 0; right: 0; top: 306px; height: 290px; }
#s13 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s13 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 218px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 1800; paint-order: stroke; }
#s13 .tag { position: absolute; left: 0; right: 0; top: 610px; text-align: center; font: italic var(--serif-w) 48px/1.2 var(--serif); color: var(--ink2); }
#s13 .url { position: absolute; left: 50%; top: 724px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 25px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s13 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
`,
  html(ctx) {
    const ball = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M5.2 7.5c4 1.6 9.6 1.6 13.6 0M5.2 16.5c4-1.6 9.6-1.6 13.6 0"/></svg>`;
    return `<div class="gp" id="s13-gp">${ctx.plate("same")}</div>
<div class="cb" id="s13-cb"><span class="in">inputs</span>, not <span class="po">positions<i id="s13-x"></i></span></div>
<div class="wm" id="s13-wm"><svg viewBox="0 0 1920 290"><text x="960" y="222" text-anchor="middle">Lockstep Arena</text></svg></div>
<div class="tag" id="s13-tag">Same inputs, same world.</div>
<div class="url" id="s13-url">${ball}lockstep-arena-xo-iu7g6z7.dev.apps.hello-xo.nl</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the same-world engraving surfaces with the dawn and settles
    tl.fromTo($("#s13-gp"), { opacity: 0, scale: 1.04 }, { opacity: 0.13, scale: 1.01, duration: 1.8, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s13-gp"), { scale: 1.01 }, { scale: 1, duration: Math.max(0.2, T - 1.9), ease: "none", immediateRender: false }, S + 1.9);
    const inp = k.word(seg, "Inputs");
    k.rise($("#s13-cb"), inp - 0.12, { y: 12, dur: 0.6 });
    k.strike($("#s13-x"), k.word(seg, "positions") + 0.1, 0.45, 0);
    k.pulseMeter(inp - 0.1, 2.4);
    const b = k.word(seg, "Lockstep");
    const text = $("#s13-wm text");
    tl.fromTo(text, { strokeDashoffset: 1800, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" }, b - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, b + 0.7);
    tl.fromTo($("#s13-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, b - 0.35);
    k.rise($("#s13-tag"), k.word(seg, "same") - 0.12, { y: 14, dur: 0.8 });
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s13-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.8, ease: "power3.out" }, end + 0.25);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("positions") + 0.08, vol: 0.16 },
      { name: "pencil", at: ctx.word("Lockstep") - 0.3, vol: 0.14 },
      { name: "seal", at: ctx.seg.voStart + ctx.seg.vo.duration + 0.2, vol: 0.2 },
    ];
  },
};
