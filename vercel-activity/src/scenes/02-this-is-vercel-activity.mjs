// 02 · This is vercel-activity. The name draws its outline on "vercel-activity" and fills;
// under it the LOCAL RUN's page, large: header, the page's own line, the four numbers and
// the chart. "Projects 3" is ringed on "projects"; the page's own words "deployed from our
// workspace" are underlined as the narrator says them.

import { mount } from "./_mount.mjs";

const CROP = { x: 236, y: 30, w: 1128, h: 540 };
const M = { x: 460, y: 386, w: 1000 };

export default {
  id: "02",
  css: `
#s02 .wm { position: absolute; left: 0; right: 0; top: 136px; height: 190px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 150px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 1900; paint-order: stroke; }
#s02 .lab { position: absolute; left: ${M.x}px; top: ${M.y - 44}px; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s02 .lab b { font-weight: 500; color: var(--ink); }
`,
  html(ctx) {
    const m = mount(ctx, "local-home-tall@2x.png", CROP, M, { id: "s02-m" });
    const { X, Y } = m;
    const p = { x: X(245) - 7, y: Y(167) - 7, w: X(512) - X(245) + 14, h: Y(269) - Y(167) + 14 };
    // "deployed from our workspace." in the page's own line (1x 516..711, baseline 130)
    const u = { x1: X(516), x2: X(712), y: Y(138) };
    return `<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 190"><text x="960" y="148" text-anchor="middle">vercel-activity</text></svg></div>
<div class="lab" id="s02-lab"><b>/</b> · LOCAL RUN, MADE-UP DATA</div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s02-c1" x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="10"/>
  <path pathLength="100" id="s02-c2" d="M${u.x1} ${u.y}L${u.x2} ${u.y}" style="stroke-width:3"/>
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s02-m"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, S + 0.1);
    tl.fromTo($("#s02-m-cam"), { scale: 1.03, transformOrigin: "40% 30%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.rise($("#s02-lab"), S + 0.5, { y: 8, dur: 0.5 });
    const n = k.word(seg, "vercel-activity");
    const text = $("#s02-wm text");
    tl.fromTo(text, { strokeDashoffset: 1900, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, n - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, n + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 8 }, { scale: 1, y: 0, duration: 2.0, ease: "expo.out" }, n - 0.35);
    k.draw([$("#s02-c1")], k.word(seg, "projects") - 0.15, 0.6, 0, "power2.inOut");
    k.draw([$("#s02-c2")], k.word(seg, "deployed") - 0.05, 1.0, 0, "power1.inOut");
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("vercel-activity") - 0.3, vol: 0.14 }];
  },
};
