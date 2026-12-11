// 02 · XO Space Docs. The page from 01 sinks to a ghost; the XO mark draws on "XO" and the
// name draws its outline and fills on "Docs"; the site's own description (src/app/page.tsx)
// sits under it; the two readers arrive as tabs on "people" and on the second "agents" (they
// are chapters I and II).

import { mount, OPEN, NAME, NAME_CSS, GHOST_CSS } from "./_kit.mjs";

export default {
  id: "02",
  css:
    NAME_CSS("#s02") +
    GHOST_CSS("#s02") +
    `
#s02 .dek { position: absolute; left: 0; right: 0; top: 486px; text-align: center; font: italic var(--serif-w) 38px/1.25 var(--serif); color: var(--ink2); }
#s02 .tabs { position: absolute; left: 0; right: 0; top: 612px; display: flex; justify-content: center; gap: 30px; }
#s02 .tab { height: 82px; display: flex; align-items: center; gap: 18px; padding: 0 34px 0 26px; background: var(--surface); border: 2px solid var(--line); border-radius: 41px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 18px 40px -22px rgba(28,27,24,.35); }
#s02 .tab svg { width: 34px; height: 34px; stroke: var(--ink2); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s02 .tab .t { font: 400 30px/1 Inter, sans-serif; color: var(--ink); }
#s02 .tab .n { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const g = mount(ctx, OPEN.file, OPEN.CROP, OPEN.M, { id: "s02-g" });
    const page = `<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>`;
    const md = `<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M6 15V9l2.5 3L11 9v6M15.5 9v6M13.5 13l2 2 2-2"/></svg>`;
    return `<div class="ghost" id="s02-ghost">${g.html}</div>
${NAME("s02-nm", 196)}
<div class="dek" id="s02-dek">Documentation for XO Space: the local control plane for AI coding agents.</div>
<div class="tabs"><div class="tab" id="s02-people">${page}<span class="t">Laid out for people</span><span class="n">I</span></div><div class="tab" id="s02-agents">${md}<span class="t">Readable by agents</span><span class="n">II</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    // the page from 01 arrives as it was left, then sinks to a ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1.02, transformOrigin: "62% 50%" }, { opacity: 0.06, scale: 1.07, duration: 1.4, ease: "power2.inOut" }, S);
    tl.fromTo($("#s02-ghost"), { scale: 1.07 }, { scale: 1.1, duration: Math.max(0.2, T - 1.4), ease: "none", immediateRender: false }, S + 1.4);
    const xo = k.word(seg, "XO");
    k.draw($$("#s02-nm polyline"), xo - 0.15, 0.6, 0.3, "power2.inOut");
    const text = $("#s02-nm text");
    const d = k.word(seg, "Space") - 0.1;
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, d);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, d + 0.9);
    tl.fromTo($("#s02-nm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, xo - 0.15);
    k.rise($("#s02-dek"), k.word(seg, "laid") - 0.1, { y: 14, dur: 0.8 });
    k.rise($("#s02-people"), k.word(seg, "people") - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
    k.rise($("#s02-agents"), k.word(seg, "agents", 1) - 0.15, { y: 22, dur: 0.7, ease: "back.out(1.6)" });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("Space") - 0.1, vol: 0.14 }];
  },
};
