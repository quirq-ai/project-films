// 06 · Page templates. Four of the 55, each as the registry's docs render it live at
// /preview/template-<id> (11 Dec 2026): Project Status Dashboard (its two charts), Kanban
// Board, AI Chat Landing and Checkout Wizard. PAGE TEMPLATES counts up on "fifty-five"; each
// view is ringed as the narrator names its kind; on "installed" the route each one becomes
// stamps under it, app/<id>/page.tsx (every template's target in registry.json). The names
// and items inside are the templates' own sample data.

import { mount } from "./_mount.mjs";

const W0 = 770;
const COLS = [150, 1000];
const ROWS = [216, 554];
const VIEWS = [
  { id: "a", file: "live-prev-template-dashboard-progress@2x.png", crop: { x: 80, y: 586, w: 960, h: 362 }, route: "dashboard-progress", word: "dashboards" },
  { id: "b", file: "live-prev-template-kanban-board@2x.png", crop: { x: 0, y: 0, w: 1280, h: 482 }, route: "kanban-board", word: "kanban" },
  { id: "c", file: "live-prev-template-ai-chat-landing@2x.png", crop: { x: 400, y: 10, w: 800, h: 301 }, route: "ai-chat-landing", word: "chat" },
  { id: "d", file: "live-prev-template-checkout-wizard@2x.png", crop: { x: 300, y: 10, w: 1000, h: 377 }, route: "checkout-wizard", word: "checkout" },
];

export default {
  id: "06",
  css: `
#s06 .route { position: absolute; display: flex; align-items: center; gap: 10px; padding: 9px 18px 9px 13px; border: 2px solid var(--link); border-radius: 999px; font: 500 19px/1 "JetBrains Mono", monospace; color: var(--ink); background: var(--surface); white-space: nowrap; box-shadow: 0 14px 30px -18px rgba(28,27,24,.45); }
#s06 .route svg { width: 17px; height: 20px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linejoin: round; }
#s06 .route em { font-style: normal; color: var(--link); }
`,
  html(ctx) {
    const fileIcon = `<svg viewBox="0 0 22 26"><path d="M2 2h12l6 6v16H2z"/><path d="M14 2v6h6"/></svg>`;
    let mounts = "", rings = "", routes = "";
    VIEWS.forEach((v, i) => {
      const x = COLS[i % 2], y = ROWS[Math.floor(i / 2)];
      const m = mount(ctx, v.file, v.crop, { x, y, w: W0 }, { id: `s06-${v.id}` });
      mounts += m.html;
      rings += `<rect pathLength="100" id="s06-r${v.id}" x="${x - 14}" y="${y - 14}" width="${W0 + 28}" height="${m.h + 28}" rx="2"/>`;
      routes += `<div class="route" id="s06-p${v.id}" style="left:${x + 24}px;top:${y + m.h - 22}px">${fileIcon}<span>app/<em>${ctx.esc(v.route)}</em>/page.tsx</span></div>`;
    });
    return `${ctx.fig(3, "PAGE TEMPLATES · LIVE PREVIEWS, 11 DEC 2026")}
<div class="rig" id="s06-rig" style="position:absolute;inset:0">
${mounts}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${rings}</svg>
${routes}
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const ids = ["a", "b", "c", "d"];
    const words = ["dashboards", "kanban", "chat", "checkout"];
    ids.forEach((id, i) => {
      tl.fromTo($(`#s06-${id}`), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.08 + i * 0.14);
      k.draw([$(`#s06-r${id}`)], k.word(seg, words[i]) - 0.12, 0.6, 0, "power2.inOut");
    });
    tl.fromTo($("#s06-rig"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.02, duration: T, ease: "none" }, S);
    k.counter(S, "PAGE TEMPLATES", 0, 0.01);
    k.counter(k.word(seg, "fifty-five") - 0.1, "PAGE TEMPLATES", 55, 1.1);
    const inst = k.word(seg, "installed");
    tl.fromTo(ids.map((id) => $(`#s06-p${id}`)), { opacity: 0, scale: 1.25, transformOrigin: "20% 50%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "power4.out", stagger: 0.32 }, inst - 0.1);
  },
  sfx(ctx) {
    const inst = ctx.word("installed");
    return [
      { name: "tick", at: ctx.word("fifty-five") + 0.3, vol: 0.16 },
      ...[0, 1, 2, 3].map((i) => ({ name: "seal", at: inst - 0.1 + i * 0.32, vol: 0.13 })),
    ];
  },
};
