// 13 · Close. Dawn returns (the engine blends night back to paper) over the Main Page from 01,
// framed as the film opened, tight on its three numbers, with the 57 underlined again on
// "Fifty-seven"; on "read again each day" it pulls back and sinks to a ghost; the wiki's globe
// draws itself on and the name draws its outline on "Quirq" and fills; the site's own line,
// "Built from the source. Open for everyone.", lands on "built"; the address on "open"; the
// maker's credit settles under it (Made by QuirqAI, with the quirq mark). Then stillness while
// the music resolves.

import { mount } from "./_mount.mjs";
import { HOME_CROP, HOME_M, homeTight, globe, GLOBE_CSS } from "./_wiki.mjs";

export default {
  id: "13",
  css: `
#s13 .ghost { position: absolute; inset: 0; }
#s13 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s13 .ghost .mount::before, #s13 .ghost .mount::after { display: none; }
#s13 .co { position: absolute; left: 0; top: 0; overflow: visible; }
#s13 .co path { fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linecap: round; stroke-dasharray: 100 110; }
${GLOBE_CSS("#s13")}
#s13 .globe { left: 895px; top: 176px; width: 130px; height: 130px; }
#s13 .wm { position: absolute; left: 0; right: 0; top: 290px; height: 240px; }
#s13 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s13 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 190px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s13 .tag { position: absolute; left: 0; right: 0; top: 552px; text-align: center; font: italic var(--serif-w) 44px/1.2 var(--serif); color: var(--ink2); }
#s13 .url { position: absolute; left: 50%; top: 646px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s13 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s13 .credit { position: absolute; left: 50%; top: 776px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s13 .credit svg { width: 30px; height: 30px; }
#s13 .credit .tile { fill: var(--ink); }
#s13 .credit .q { fill: var(--bg); }
#s13 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s13 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const t = homeTight();
    const co = `<svg class="co" width="${HOME_M.w}" height="${t.h}" viewBox="0 0 ${HOME_M.w} ${t.h}"><path pathLength="100" id="s13-u1" d="M${t.lx(1043)} ${t.ly(366)}L${t.lx(1101)} ${t.ly(366)}"/></svg>`;
    const m = mount(ctx, "home@2x.png", HOME_CROP, HOME_M, { id: "s13-g", extra: co });
    const pin = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.6 2.6 14.4 0 17M12 3.5c-2.6 2.6-2.6 14.4 0 17"/></svg>`;
    return `<i id="s13-cfg" hidden data-z="${t.Z}" data-tx="${t.tx}" data-ty="${t.ty}" data-o="${t.o}"></i>
<div class="ghost" id="s13-ghost">${m.html}</div>
${globe("s13-globe")}
<div class="wm" id="s13-wm"><svg viewBox="0 0 1920 240"><text x="960" y="190" text-anchor="middle">Quirq Wiki</text></svg></div>
<div class="tag" id="s13-tag">Built from the source. Open for everyone.</div>
<div class="url" id="s13-url">${pin}wiki.quirq.dev</div>
<div class="credit" id="s13-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (q) => el.querySelector(q);
    const w = (x) => k.word(seg, x);
    const cfg = $("#s13-cfg").dataset;
    const Z = +cfg.z, tx = +cfg.tx, ty = +cfg.ty;
    // the Main Page as the film opened: tight on its numbers, the 57 underlined again
    const g = $("#s13-ghost"), cam = $("#s13-g-cam");
    tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.9, ease: "power2.out" }, S);
    tl.fromTo(cam, { scale: Z, x: tx, y: ty, transformOrigin: cfg.o }, { scale: Z * 1.02, x: tx, y: ty, duration: w("read") - S, ease: "none" }, S);
    k.draw([$("#s13-u1")], w("fifty-seven") + 0.1, 0.55, 0, "power2.out");
    // read again each day: it pulls back and sinks to a ghost
    const back = w("read") - 0.1;
    tl.fromTo(cam, { scale: Z * 1.02, x: tx, y: ty }, { scale: 1, x: 0, y: 0, duration: 1.4, ease: "power3.inOut", immediateRender: false }, back);
    tl.fromTo(g, { opacity: 1, scale: 1, transformOrigin: "50% 50%" }, { opacity: 0.07, scale: 1.05, duration: 1.6, ease: "power2.inOut", immediateRender: false }, back + 0.3);
    tl.fromTo(g, { scale: 1.05 }, { scale: 1.08, duration: Math.max(0.2, S + T - back - 1.9), ease: "none", immediateRender: false }, back + 1.9);
    // the globe and the name
    const q = w("Quirq");
    const gl = $("#s13-globe");
    k.draw(Array.from(gl.querySelectorAll(".g-ring")), q - 0.75, 1.1, 0, "power2.inOut");
    k.draw(Array.from(gl.querySelectorAll(".g-seam")), q - 0.4, 0.7, 0.6, "power1.inOut");
    tl.fromTo(gl.querySelectorAll(".g-gl text"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.1 }, q + 0.05);
    const text = $("#s13-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, q - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, q + 0.6);
    tl.fromTo($("#s13-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, q - 0.35);
    // the site's own line, then the address, then the credit
    k.rise($("#s13-tag"), w("built") - 0.12, { y: 14, dur: 0.8 });
    tl.fromTo($("#s13-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, w("open") - 0.1);
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s13-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("fifty-seven") + 0.15, vol: 0.16 },
      { name: "pencil", at: ctx.word("Quirq") - 0.4, vol: 0.14 },
      { name: "seal", at: ctx.seg.voStart + ctx.seg.vo.duration + 0.45, vol: 0.2 },
    ];
  },
};
