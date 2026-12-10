// 07 · The account page (LOCAL RUN). /account, from the made-up account. "Example Team" is
// ringed on "name"; the domains table on "domains"; the Used by cell of example.com
// ("example-site, example-docs") on "only", the workspace project chips on "workspace",
// and on "projects" the empty Used by cell of example.net: its only project, example-blog,
// is off the list (activity.ts:330-339). That cell's dash is the product's own text.

import { mount } from "./_mount.mjs";

const CROP = { x: 236, y: 150, w: 1128, h: 410 };
const M = { x: 330, y: 262, w: 1200 };

export default {
  id: "07",
  css: `
#s07 .lab { position: absolute; left: ${M.x}px; top: ${M.y - 50}px; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s07 .lab b { font-weight: 500; color: var(--ink); }
#s07 .callout-label.l { text-align: right; }
`,
  html(ctx) {
    const m = mount(ctx, "local-account@2x.png", CROP, M, { id: "s07-m" });
    const { X, Y } = m;
    const name = { x: X(254), y: Y(203), w: X(433) - X(254), h: Y(236) - Y(203) };
    const tab = { x: X(242), y: Y(331), w: X(1358) - X(242), h: Y(457) - Y(331) };
    const used = { cx: X(903), cy: Y(392), rx: 96, ry: 18 };
    const none = { cx: X(832), cy: Y(433), rx: 24, ry: 16 };
    const chips = { x: X(240), y: Y(513), w: X(588) - X(240), h: Y(553) - Y(513) };
    return `${ctx.fig(4, "THE ACCOUNT PAGE · LOCAL RUN")}
<div class="lab" id="s07-lab"><b>/account</b> · ACCOUNT &amp; DOMAINS</div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s07-c1" x="${name.x}" y="${name.y}" width="${name.w}" height="${name.h}" rx="8"/>
  <path pathLength="100" id="s07-l1" d="M${name.x - 3} ${Math.round(name.y + name.h / 2)}L292 ${Math.round(name.y + name.h / 2)}"/>
  <rect pathLength="100" id="s07-c2" x="${tab.x}" y="${tab.y}" width="${tab.w}" height="${tab.h}" rx="12"/>
  <path pathLength="100" id="s07-l2" d="M${tab.x + tab.w + 3} ${Math.round(tab.y + tab.h / 2)}L1572 ${Math.round(tab.y + tab.h / 2)}"/>
  <ellipse pathLength="100" id="s07-c3" cx="${used.cx}" cy="${used.cy}" rx="${used.rx}" ry="${used.ry}"/>
  <rect pathLength="100" id="s07-c4" x="${chips.x}" y="${chips.y}" width="${chips.w}" height="${chips.h}" rx="10"/>
  <ellipse pathLength="100" id="s07-c5" cx="${none.cx}" cy="${none.cy}" rx="${none.rx}" ry="${none.ry}"/>
  <path pathLength="100" id="s07-l5" d="M${none.cx} ${none.cy + none.ry + 3}L${none.cx} 728"/>
</svg>
<div class="callout-label l" id="s07-t1" style="right:${1920 - 282}px;top:${Math.round(name.y + name.h / 2) - 18}px">its name</div>
<div class="callout-label" id="s07-t2" style="left:1584px;top:${Math.round(tab.y + tab.h / 2) - 18}px">its domains</div>
<div class="callout-label" id="s07-t5" style="left:${none.cx - 230}px;top:738px">example.net's only project is off the list</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s07-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s07-m-cam"), { scale: 1.02, transformOrigin: "40% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.rise($("#s07-lab"), S + 0.3, { y: 8, dur: 0.5 });
    const n = k.word(seg, "name") - 0.2;
    k.draw([$("#s07-c1")], n, 0.5, 0, "power2.inOut");
    k.draw([$("#s07-l1")], n + 0.3, 0.3, 0, "power2.out");
    k.rise($("#s07-t1"), n + 0.4, { y: 8, dur: 0.45 });
    const d = k.word(seg, "domains") - 0.2;
    k.draw([$("#s07-c2")], d, 0.6, 0, "power2.inOut");
    k.draw([$("#s07-l2")], d + 0.4, 0.3, 0, "power2.out");
    k.rise($("#s07-t2"), d + 0.5, { y: 8, dur: 0.45 });
    k.draw([$("#s07-c3")], k.word(seg, "only") - 0.15, 0.5, 0, "power2.inOut");
    k.draw([$("#s07-c4")], k.word(seg, "workspace") - 0.1, 0.5, 0, "power2.inOut");
    const p = k.word(seg, "projects") - 0.15;
    k.draw([$("#s07-c5")], p, 0.45, 0, "power2.inOut");
    k.draw([$("#s07-l5")], p + 0.25, 0.35, 0, "power2.out");
    k.rise($("#s07-t5"), p + 0.45, { y: 8, dur: 0.45 });
  },
};
