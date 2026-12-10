// 01 · One command. The hook: the Analytics Dashboard page template, rendered live by the
// registry's docs at /preview/template-dashboard (11 Dec 2026), arrives at once, tight on its
// chart, and eases back to the whole page while ITEMS counts up to 880. The docs' own command
// for it types on "One command" (installation-page.tsx:201-209 gives it word for word); on
// "page" the file it becomes stamps on its corner: app/dashboard/page.tsx (the item's target
// in registry.json). The film did not run this install: the pill is labelled DOCS.

import { mount } from "./_mount.mjs";

export const CROP = { x: 0, y: 0, w: 1600, h: 850 };
export const M = { x: 360, y: 214, w: 1200 };
const CMD = "npx shadcn@latest add https://ui.quirq.dev/r/template-dashboard.json";

export default {
  id: "01",
  css: `
#s01 .live { position: absolute; left: 120px; top: 168px; display: flex; align-items: center; gap: 14px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s01 .live b { font-weight: 500; color: var(--link); }
#s01 .live i { display: block; width: 40px; height: 1.5px; background: var(--line); }
#s01 .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--link); }
#s01 .cmd { position: absolute; left: 50%; top: 816px; transform: translateX(-50%); display: flex; align-items: center; gap: 16px; height: 62px; padding: 0 30px 0 16px; border-radius: 14px; background: var(--ink); color: var(--bg); font: 400 24px/1 "JetBrains Mono", monospace; white-space: pre; box-shadow: 0 24px 50px -24px rgba(28,27,24,.6); }
#s01 .cmd .src { font: 500 14px/1 "JetBrains Mono", monospace; letter-spacing: 3px; padding: 8px 10px; border-radius: 7px; border: 1.5px solid color-mix(in oklab, var(--bg) 45%, transparent); color: color-mix(in oklab, var(--bg) 75%, transparent); }
#s01 .cmd .ps { color: color-mix(in oklab, var(--link) 55%, var(--bg)); }
#s01 .cmd .caret { display: inline-block; width: 12px; height: 26px; background: var(--bg); margin-left: 3px; vertical-align: -4px; }
#s01 .tag { position: absolute; right: 330px; top: 240px; display: flex; align-items: center; gap: 12px; padding: 12px 22px 12px 16px; border: 2px solid var(--link); border-radius: 999px; font: 500 24px/1 "JetBrains Mono", monospace; color: var(--ink); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -22px rgba(28,27,24,.45); }
#s01 .tag svg { width: 22px; height: 26px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linejoin: round; }
#s01 .tag em { font-style: normal; color: var(--link); }
`,
  html(ctx) {
    const m = mount(ctx, "rt-prev-template-dashboard@2x.png", CROP, M, { id: "s01-m" });
    const fileIcon = `<svg viewBox="0 0 22 26"><path d="M2 2h12l6 6v16H2z"/><path d="M14 2v6h6"/></svg>`;
    return `<div class="live" id="s01-live"><span class="dot"></span><b>LIVE PREVIEW</b><i></i><span>UI.QUIRQ.DEV · 11 DEC 2026</span></div>
${m.html}
<div class="cmd" id="s01-cmd"><span class="src">DOCS</span><span><span class="ps">$ </span><span id="s01-c" data-text="${ctx.esc(CMD)}">${ctx.esc(CMD)}</span><span class="caret" id="s01-caret"></span></span></div>
<div class="tag" id="s01-tag">${fileIcon}<span>app/<em>dashboard</em>/page.tsx</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-m"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.02);
    // tight on the chart, back to the whole page, then a slow drift
    const cam = $("#s01-m-cam");
    tl.fromTo(cam, { scale: 1.2, xPercent: 4, yPercent: 6, transformOrigin: "50% 20%" }, { scale: 1, xPercent: 0, yPercent: 0, duration: 3.0, ease: "power3.inOut" }, S);
    tl.fromTo(cam, { scale: 1 }, { scale: 1.03, duration: Math.max(0.2, T - 3.0), ease: "none", immediateRender: false }, S + 3.0);
    tl.fromTo($("#s01-live"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.15);
    const one = k.word(seg, "One");
    tl.fromTo($("#s01-cmd"), { opacity: 0, y: 18, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.45, ease: "power3.out" }, one - 0.35);
    k.typeOn($("#s01-c"), one - 0.05, 1.6);
    tl.fromTo($("#s01-caret"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "steps(1)", repeat: Math.max(1, Math.floor((T - 2.5) / 1.0)), yoyo: true }, one + 1.6);
    const page = k.word(seg, "page");
    tl.fromTo($("#s01-tag"), { opacity: 0, scale: 1.3, transformOrigin: "70% 50%" }, { opacity: 1, scale: 1, duration: 0.45, ease: "power4.out" }, page - 0.12);
    k.counter(S + 0.4, "ITEMS", 880, 2.6);
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [
      { name: "keys", at: ctx.word("One") - 0.05, vol: 0.3 },
      { name: "tick", at: S + 0.7, vol: 0.16 },
      { name: "tick", at: S + 1.7, vol: 0.16 },
      { name: "tick", at: S + 2.8, vol: 0.18 },
      { name: "seal", at: ctx.word("page") - 0.1, vol: 0.24 },
    ];
  },
};
