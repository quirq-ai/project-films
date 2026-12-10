// 02 · This is quirq.dev. The name draws its outline on "quirq.dev" and fills; under it the
// README's own description (README.md:9) rises on "home", and a pill names the organization
// and its count on "fifty-eight". On the right, the live Home window (10 Dec 2026): its
// summary reads 17 Live, 58 Apps, 58 Repos; a ring lands on the summary as the narrator says
// fifty-eight (the pill names them), and the HUD switches to REPOS and counts them.

import { still, CALLOUT_CSS } from "./_kit.mjs";

const IMG = { w: 3200, h: 2000 };
// the Home window: page x 200 to 1400, y 30 to 870 (capture home, 2x)
const CROP = { x: 400, y: 60, w: 2400, h: 1680 };
const M = { x: 830, y: 200, w: 950 };

export default {
  id: "02",
  css: CALLOUT_CSS("s02") + `
#s02 .wm { position: absolute; left: 106px; top: 236px; width: 660px; height: 150px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 128px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 2400; paint-order: stroke; }
#s02 .dek { position: absolute; left: 114px; top: 430px; width: 640px; font: italic var(--serif-w) 34px/1.32 var(--serif); color: var(--ink2); }
#s02 .src { position: absolute; left: 116px; top: 628px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s02 .pill { position: absolute; left: 114px; top: 690px; display: flex; align-items: center; gap: 12px; padding: 12px 22px; border: 1.5px solid var(--line); border-radius: 999px; background: var(--surface); font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--ink2); white-space: nowrap; }
#s02 .pill b { font-weight: 500; color: var(--ink); }
#s02 .pill svg { width: 22px; height: 22px; stroke: var(--ink2); stroke-width: 1.8; fill: none; stroke-linecap: round; stroke-linejoin: round; }
`,
  html(ctx) {
    const m = still(ctx, "home@2x.png", IMG, CROP, M, { id: "s02-m" });
    // the summary (17 Live, 58 Apps, 58 Repos) at page x 1085 to 1355, y 208 to 292
    const x = m.X(1085 * 2), y = m.Y(208 * 2), w = Math.round((1355 - 1085) * 2 * m.s), h = Math.round((292 - 208) * 2 * m.s);
    const repo = `<svg viewBox="0 0 24 24"><path d="M5 4h11l3 3v13H5z"/><path d="M9 9h6M9 13h6M9 17h4"/></svg>`;
    return `${ctx.fig(2, "THE HOME WINDOW · LIVE, 10 DEC 2026")}
<div class="wm" id="s02-wm"><svg viewBox="0 0 660 150"><text x="0" y="122">quirq.dev</text></svg></div>
<div class="dek" id="s02-dek">A desktop for the apps, experiments, tools, and open source projects in the quirq GitHub organization.</div>
<div class="src" id="s02-src">README.MD, LINE 9</div>
<div class="pill" id="s02-pill">${repo}<b>github.com/quirq-ai</b> · 58 public repositories</div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cp" id="s02-c1" x="${x - 10}" y="${y - 8}" width="${w + 20}" height="${h + 16}" rx="14"/>
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s02-m"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.05);
    const text = $("s02-wm").querySelector("text");
    const n = k.word(seg, "quirq.dev,");
    tl.fromTo(text, { strokeDashoffset: 2400, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, n - 0.3);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, n + 0.6);
    k.rise($("s02-dek"), k.word(seg, "home") - 0.15, { y: 14, dur: 0.7 });
    k.fade($("s02-src"), k.word(seg, "home") + 0.4, 0.5);
    const f = k.word(seg, "fifty-eight");
    k.rise($("s02-pill"), f - 0.1, { y: 12, dur: 0.6 });
    k.draw([$("s02-c1")], f - 0.1, 0.55, 0, "power2.out");
    // the HUD turns from the icons to the repositories, and counts them
    k.counter(f - 0.12, "REPOS", 0, 0.01);
    k.counter(f - 0.1, "REPOS", 58, 1.1);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("quirq.dev,") - 0.25, vol: 0.12 }, { name: "tick", at: ctx.word("fifty-eight") - 0.1, vol: 0.14 }];
  },
};
