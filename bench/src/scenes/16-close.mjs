// 16 · Close. Dawn returns over the opening plate, engraved again as a ghost (the nine models
// and the one card). The product's lockup (the quirq wordmark and "bench", as the site sets
// it) draws its outline and fills on "One graphics card"; the address lands on "record"; the
// site's own question lands on "which model serves it best"; the maker's credit settles under
// it (Made by QuirqAI, with the quirq mark). Then stillness while the music resolves.

import { plateBox } from "./_mount.mjs";

export default {
  id: "16",
  css: `
#s16 .ghost { position: absolute; inset: 0; opacity: 0.12; }
#s16 .ghost .pw { ${plateBox(210, 80)} }
#s16 .plate-svg .X-tags, #s16 .plate-svg .X-tagtxt { color: var(--ink); }
#s16 .plate-svg .X-lines { color: var(--ink2); }
#s16 .lock { position: absolute; left: 50%; top: 236px; transform: translateX(-50%); display: flex; align-items: center; gap: 50px; white-space: nowrap; }
#s16 .lock .wordmark { height: 130px; width: auto; margin-top: 30px; color: var(--ink); }
#s16 .lock .wordmark path { stroke: currentColor; stroke-width: 1.2; stroke-dasharray: 100 110; }
#s16 .lock .name { font: 600 95px/110px Inter, ui-sans-serif, sans-serif; letter-spacing: -0.02em; color: var(--ink); padding-left: 45px; border-left: 5px solid var(--line); }
#s16 .tag { position: absolute; left: 0; right: 0; top: 478px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s16 .url { position: absolute; left: 50%; top: 596px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s16 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s16 .credit { position: absolute; left: 50%; top: 760px; transform: translateX(-50%); display: flex; justify-content: center; align-items: center; gap: 14px; padding: 8px 24px 8px 12px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s16 .credit svg { width: 30px; height: 30px; }
#s16 .credit .tile { fill: var(--ink); }
#s16 .credit .q { fill: var(--bg); }
#s16 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s16 .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`,
  html(ctx) {
    const wm = ctx.wordmark("wm16").replace(/<path /g, '<path pathLength="100" ');
    const chip = `<svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="2.5"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>`;
    return `<div class="ghost" id="s16-ghost"><div class="pw">${ctx.plate("gpu")}</div></div>
<div class="lock" id="s16-lock">${wm}<span class="name" id="s16-name">bench</span></div>
<div class="tag" id="s16-tag">Which open model serves best on one GPU?</div>
<div class="url" id="s16-url">${chip}bench.quirq.dev</div>
<div class="credit" id="s16-credit"><svg viewBox="0 0 64 64" aria-hidden="true"><rect class="tile" width="64" height="64" rx="14"/><path class="q" transform="translate(15,9) scale(0.34)" d="M50 0A50 50 0 0 1 100 50V118A14 14 0 0 1 86 132A14 14 0 0 1 72 118V94.87A50 50 0 1 1 50 0ZM50 33A17 17 0 1 0 50 67A17 17 0 1 0 50 33Z"/></svg><span class="by">MADE BY</span><span class="name">QuirqAI</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const svg = $(".plate-svg");
    // the opening plate, engraved again as a ghost
    k.drawPlate(svg, S, 3.2, { acc: S + 1.6, lbl: 0.8, mainSpread: 0.12, detSpread: 0.2, accSpread: 0.3 });
    k.draw(Array.from(svg.querySelectorAll(".X-tags " + SH.split(",").join(", .X-tags "))), S + 0.1, 0.5, 1.0, "power2.out");
    tl.fromTo(Array.from(svg.querySelectorAll(".X-tagtxt text")), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.06 }, S + 0.3);
    k.draw(Array.from(svg.querySelectorAll(".X-lines path")), S + 1.2, 0.8, 0.5, "power2.inOut");
    tl.fromTo($("#s16-ghost"), { scale: 1.04, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "power1.out" }, S);
    // the lockup on "One graphics card"
    const tOne = k.word(seg, "one");
    const paths = Array.from(el.querySelectorAll("#s16-lock .wordmark path"));
    tl.fromTo(paths, { strokeDashoffset: 110, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut", stagger: 0.08 }, tOne - 0.4);
    tl.fromTo(paths, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, tOne + 0.7);
    tl.fromTo($("#s16-name"), { opacity: 0, x: -18 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, tOne + 0.5);
    tl.fromTo($("#s16-lock"), { scale: 1.04, y: 10, xPercent: -50, x: 0 }, { scale: 1, y: 0, xPercent: -50, x: 0, duration: 2.2, ease: "expo.out" }, tOne - 0.4);
    k.pulseMeter(k.word(seg, "graphics"), 2.2);
    // the address on "record"
    const tRec = k.word(seg, "record");
    tl.fromTo($("#s16-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, tRec - 0.15);
    // the site's own question on "which model serves it best"
    k.rise($("#s16-tag"), k.word(seg, "which") - 0.12, { y: 14, dur: 0.8 });
    // the maker's credit, after the line
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s16-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.4);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("one") - 0.4, vol: 0.14 }, { name: "seal", at: ctx.word("record") - 0.1, vol: 0.2 }];
  },
};
