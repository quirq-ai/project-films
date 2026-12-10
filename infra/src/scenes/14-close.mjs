// 14 · Close. The callback: the open's terminal returns with its answer, and the commit is
// underlined on "pull request", the generation on "installed release". On "record" it sinks
// to a ghost; the tagline lands on "record", the docs address on "read", and the name draws
// its outline on "quirq" and fills. The maker's credit (MADE BY QuirqAI, with the q mark)
// settles under it after the line, then the frame holds while the music resolves.

import { termCss } from "./_kit.mjs";

const CMD = "qqinstall resolve --repo xo-space --channel canary";
const HASH = "1d902511201b73f0a1dcd87587945c182107abe3";

export default {
  id: "14",
  css: `
${termCss("#s14", { size: 25, lh: 50 })}
#s14 .ghost { position: absolute; inset: 0; }
#s14 .tg { position: relative; }
#s14 .tg u { position: absolute; left: 0; right: 0; bottom: -5px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s14 .term { left: 315px; top: 300px; width: 1290px; box-shadow: none; }
#s14 .wm { position: absolute; left: 0; right: 0; top: 196px; height: 260px; }
#s14 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s14 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 200px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 2400; paint-order: stroke; }
#s14 .tag { position: absolute; left: 0; right: 0; top: 516px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s14 .url { position: absolute; left: 50%; top: 630px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s14 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s14 .credit { position: absolute; left: 50%; top: 782px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s14 .credit svg { width: 30px; height: 30px; }
#s14 .credit .tile { fill: var(--ink); }
#s14 .credit .q { fill: var(--bg); }
#s14 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s14 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const e = ctx.esc;
    const book = `<svg viewBox="0 0 24 24"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/></svg>`;
    return `<div class="ghost" id="s14-ghost" data-layout-allow-overlap><div class="term"><div class="bar"><i></i><i></i><i></i><span>NO ACCOUNT · HOME IN A SCRATCH FOLDER · 20:24 UTC</span></div><div class="body">
<div class="ln"><span class="ps">$ </span>${e(CMD)}</div>
<div class="gap"></div>
<div class="ln o">xo-space canary: commit <span class="tg">${HASH}<u id="s14-u1"></u></span></div>
<div class="ln o">digest sha256:5c27f946915a0bd5a5615e9e4e1f4466c78e18c353765b25b105d32e793cc787</div>
<div class="ln o"><span class="tg">(generation 15)<u id="s14-u2"></u></span></div>
</div></div></div>
<div class="wm" id="s14-wm" data-layout-allow-overlap><svg viewBox="0 0 1920 260"><text x="960" y="196" text-anchor="middle" data-layout-allow-overlap>quirq infra</text></svg></div>
<div class="tag" id="s14-tag" data-layout-allow-overlap>Every step leaves a public record.</div>
<div class="url" id="s14-url">${book}docs.quirq.dev</div>
<div class="credit" id="s14-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const g = $("#s14-ghost"), rec = k.word(seg, "record");
    tl.fromTo(g, { opacity: 0, y: 18, scale: 1, transformOrigin: "50% 45%" }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.1);
    k.strike($("#s14-u1"), k.word(seg, "request") - 0.15, 0.55, 0);
    k.strike($("#s14-u2"), k.word(seg, "installed") - 0.05, 0.5, 0);
    tl.fromTo(g, { opacity: 1, scale: 1 }, { opacity: 0.1, scale: 0.98, duration: 1.0, ease: "power2.inOut", immediateRender: false }, rec - 0.9);
    k.rise($("#s14-tag"), k.word(seg, "record") - 0.12, { y: 14, dur: 0.8 });
    tl.fromTo($("#s14-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, k.word(seg, "read") - 0.15);
    const q = k.word(seg, "quirq");
    const text = $("#s14-wm text");
    tl.fromTo(text, { strokeDashoffset: 2400, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, q - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, q + 0.6);
    tl.fromTo($("#s14-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, q - 0.35);
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s14-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("read") - 0.1, vol: 0.2 },
      { name: "pencil", at: ctx.word("quirq") - 0.3, vol: 0.14 },
    ];
  },
};
