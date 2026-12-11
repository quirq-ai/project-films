// 11 · Close (dawn). The opening page returns as a ghost; the XO mark draws on "XO" and the
// name on "Space Docs"; the guides' own line about themselves, "The home for your AI Agent
// Team." (content/docs/index.mdx, the first line of llms.txt), rises on "home"; the two
// readers from 02 come back on "people" and "agents", and the address settles last. No maker
// credit: neither the README nor the site's footer names one.

import { mount, OPEN, NAME, NAME_CSS, GHOST_CSS } from "./_kit.mjs";

export default {
  id: "11",
  css:
    NAME_CSS("#s11") +
    GHOST_CSS("#s11") +
    `
#s11 .tag { position: absolute; left: 0; right: 0; top: 486px; text-align: center; font: italic var(--serif-w) 44px/1.2 var(--serif); color: var(--ink2); }
#s11 .tabs { position: absolute; left: 0; right: 0; top: 600px; display: flex; justify-content: center; gap: 30px; }
#s11 .tab { height: 82px; display: flex; align-items: center; gap: 18px; padding: 0 34px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 41px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s11 .tab svg { width: 34px; height: 34px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s11 .tab .t { font: 400 30px/1 Inter, sans-serif; color: var(--ink); }
#s11 .tab .n { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s11 .urlrow { position: absolute; left: 0; right: 0; top: 752px; display: flex; justify-content: center; }
#s11 .url { display: flex; align-items: center; gap: 14px; height: 60px; padding: 0 28px 0 22px; border: 2px solid var(--ink); border-radius: 30px; background: var(--surface); font: 500 25px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink); }
#s11 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; flex: none; }
`,
  html(ctx) {
    const g = mount(ctx, OPEN.file, OPEN.CROP, OPEN.M, { id: "s11-g" });
    const page = `<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>`;
    const md = `<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M6 15V9l2.5 3L11 9v6M15.5 9v6M13.5 13l2 2 2-2"/></svg>`;
    const globe = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>`;
    return `<div class="ghost" id="s11-ghost">${g.html}</div>
${NAME("s11-nm", 196)}
<div class="tag" id="s11-tag">The home for your AI Agent Team.</div>
<div class="tabs"><div class="tab" id="s11-people">${page}<span class="t">Laid out for people</span><span class="n">I</span></div><div class="tab" id="s11-agents">${md}<span class="t">Readable by agents</span><span class="n">II</span></div></div>
<div class="urlrow"><div class="url" id="s11-url">${globe}<span>docs.xo.builders</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    tl.fromTo($("#s11-ghost"), { opacity: 0, scale: 1.1, transformOrigin: "62% 50%" }, { opacity: 0.06, scale: 1.06, duration: 1.6, ease: "power2.out" }, S + 0.05);
    tl.fromTo($("#s11-ghost"), { scale: 1.06 }, { scale: 1.04, duration: Math.max(0.2, T - 1.65), ease: "none", immediateRender: false }, S + 1.65);
    const xo = k.word(seg, "XO");
    k.draw($$("#s11-nm polyline"), xo - 0.15, 0.6, 0.3, "power2.inOut");
    const text = $("#s11-nm text");
    const d = k.word(seg, "Space") - 0.1;
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, d);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, d + 0.9);
    tl.fromTo($("#s11-nm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, xo - 0.15);
    k.rise($("#s11-tag"), k.word(seg, "home") - 0.15, { y: 14, dur: 0.8 });
    k.rise($("#s11-people"), k.word(seg, "people") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s11-agents"), k.word(seg, "agents") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s11-url"), k.word(seg, "read") - 0.1, { y: 16, dur: 0.7 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("Space") - 0.1, vol: 0.12 },
      { name: "seal", at: ctx.word("read") + 0.1, vol: 0.16 },
    ];
  },
};
