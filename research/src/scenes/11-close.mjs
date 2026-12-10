// 11 · Close. Dawn returns over the hook's finding, softer this time: the 39 ringed again
// on "finding", its Source boxed on "source", its Verified date on "checked"; then it sinks
// to a ghost as the name draws its outline on "quirq" and fills; the address arrives on "hub"; the hub's own tagline lands
// on "research, verified" with the second word in the accent, as on the live page; the
// maker's credit settles under it (Made by QuirqAI, with the quirq mark). Then stillness
// while the music resolves.

import { mount } from "./_mount.mjs";

const CROP = { x: 200, y: 1968, w: 700, h: 360 };
const M = { x: 330, y: 214, w: 1260 };
// measured on the live page at 1600 px, as in 01 and 06
const N39 = [516, 2092, 537, 2118];
const SRC = [291, 2185, 665, 2219]; // "Source: summary/users.csv, samples.csv."
const VER = [670, 2189, 849, 2215]; // "Verified: 2026-12-07."

export default {
  id: "11",
  css: `
#s11 .ghost { position: absolute; inset: 0; }
#s11 .callouts path, #s11 .callouts rect, #s11 .callouts ellipse { stroke-width: 3; }
#s11 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s11 .ghost .mount::before, #s11 .ghost .mount::after { display: none; }
#s11 .wm { position: absolute; left: 0; right: 0; top: 176px; height: 300px; }
#s11 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s11 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 220px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 3400; paint-order: stroke; }
#s11 .tag { position: absolute; left: 0; right: 0; top: 500px; text-align: center; font: italic var(--serif-w) 52px/1.2 var(--serif); color: var(--ink2); }
#s11 .tag em { color: var(--link); }
#s11 .url { position: absolute; left: 50%; top: 630px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s11 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s11 .credit { position: absolute; left: 50%; top: 780px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s11 .credit svg { width: 30px; height: 30px; }
#s11 .credit .tile { fill: var(--ink); }
#s11 .credit .q { fill: var(--bg); }
#s11 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s11 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const s = M.w / CROP.w;
    const lx = (x) => +((x - CROP.x) * s).toFixed(1), ly = (y) => +((y - CROP.y) * s).toFixed(1);
    const box = (b, id, px, py) => `<rect pathLength="100" id="${id}" x="${lx(b[0]) - px}" y="${ly(b[1]) - py}" width="${+((b[2] - b[0]) * s).toFixed(1) + 2 * px}" height="${+((b[3] - b[1]) * s).toFixed(1) + 2 * py}" rx="12"/>`;
    const svg = `<svg class="callouts" viewBox="0 0 ${M.w} ${Math.round(CROP.h * s)}" width="${M.w}" height="${Math.round(CROP.h * s)}">
  <ellipse pathLength="100" id="s11-c39" cx="${(lx(N39[0]) + lx(N39[2])) / 2}" cy="${(ly(N39[1]) + ly(N39[3])) / 2}" rx="${((N39[2] - N39[0]) * s) / 2 + 16}" ry="${((N39[3] - N39[1]) * s) / 2 + 10}"/>
  ${box(SRC, "s11-src", 4, 6)}
  ${box(VER, "s11-ver", 3, 6)}
</svg>`;
    const m = mount(ctx, "live-topic-tall@2x.png", CROP, M, { id: "s11-g", extra: svg });
    const doc = `<svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>`;
    return `<div class="ghost" id="s11-ghost">${m.html}</div>
<div class="wm" id="s11-wm"><svg viewBox="0 0 1920 300"><text x="960" y="226" text-anchor="middle">Research hub</text></svg></div>
<div class="tag" id="s11-tag">Research, <em id="s11-em">verified.</em></div>
<div class="url" id="s11-url">${doc}research.quirq.dev</div>
<div class="credit" id="s11-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the hook's finding returns, softer, and is marked once more: finding, source, date
    const ghost = $("#s11-ghost");
    const q = k.word(seg, "quirq");
    tl.fromTo(ghost, { opacity: 0, scale: 1.08, filter: "blur(0px)", transformOrigin: "50% 50%" }, { opacity: 0.6, scale: 1.04, duration: 1.2, ease: "power2.out" }, S);
    tl.fromTo(ghost, { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 1.2), ease: "none", immediateRender: false }, S + 1.2);
    k.draw([$("#s11-c39")], k.word(seg, "finding") - 0.1, 0.6, 0, "power2.inOut");
    k.draw([$("#s11-src")], k.word(seg, "source") - 0.15, 0.7, 0, "power2.inOut");
    k.draw([$("#s11-ver")], k.word(seg, "checked") - 0.25, 0.6, 0, "power2.inOut");
    // then it sinks to a ghost under the name
    tl.to(ghost, { opacity: 0.05, filter: "blur(1.5px)", duration: 1.1, ease: "power2.inOut" }, q - 0.75);
    const text = $("#s11-wm text");
    tl.fromTo(text, { strokeDashoffset: 3400, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, q - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, q + 0.6);
    tl.fromTo($("#s11-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, q - 0.35);
    const hub = k.word(seg, "hub");
    tl.fromTo($("#s11-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, hub - 0.1);
    k.rise($("#s11-tag"), k.word(seg, "research", 1) - 0.12, { y: 14, dur: 0.8 });
    tl.fromTo($("#s11-em"), { opacity: 0.25 }, { opacity: 1, duration: 0.5, ease: "none" }, k.word(seg, "verified") - 0.05);
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s11-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("finding") - 0.1, vol: 0.12 },
      { name: "pencil", at: ctx.word("checked") - 0.25, vol: 0.12 },
      { name: "pencil", at: ctx.word("quirq") - 0.3, vol: 0.14 },
      { name: "seal", at: ctx.word("hub") - 0.1, vol: 0.2 },
    ];
  },
};
