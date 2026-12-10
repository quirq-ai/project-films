// 08 · Open and the dock. The repo's screenshot again, its lower half: the cards' Open buttons
// and the dock. On "Open" Innernet's Open button is ringed and its markup is shown above it
// (an ordinary <a> to the app's path, app/home/public/euler-home.js:211,247-250); the path
// turns to the accent on "path". On "dock" the dock is ringed (injected into every HTML page,
// app/home/src/dock.mjs); on "only the running apps" the local run's dock comes in beside it:
// with nothing running it holds only Home and the appearance button (FACTS.md, Open and the
// dock). The crop stops left of the screenshot's footer address, so no port number shows.

import { mount, source, SOURCE_CSS } from "./_mount.mjs";

// 1x pixels in repo-home.png: the Open buttons down to the dock, Instants' card cut at its icons.
const CROP = { x: 110, y: 630, w: 1066, h: 370 };
const M = { x: 374, y: 300, w: 1173 };
const OPEN = { x: 156, y: 660, w: 144, h: 39 };
const DOCK = { x: 535, y: 895, w: 357, h: 85 };
// 1x pixels in local-home.png: its dock (Home and the appearance button only).
const LCROP = { x: 636, y: 891, w: 168, h: 94 };
const LM = { x: 1600, y: 596, w: 185 };

export default {
  id: "08",
  css: `
${SOURCE_CSS("#s08")}
#s08 .code { position: absolute; left: 400px; top: 214px; padding: 12px 20px; background: var(--surface); border: 1.5px solid var(--line); border-radius: 12px; box-shadow: 0 16px 34px -24px rgba(28,27,24,.45); font: 400 23px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s08 .code .h { color: var(--ink); }
#s08 .ov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
#s08 .ov rect, #s08 .ov path { fill: none; stroke: var(--link); stroke-width: 3; stroke-linecap: round; stroke-dasharray: 100 110; }
#s08 .ov path.thin { stroke-width: 2; }
#s08 .lab { position: absolute; transform: translateX(-50%); font: 400 16px/1.6 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); text-align: center; white-space: nowrap; }
#s08 .lab b { font-weight: 500; color: var(--ink); }
`,
  html(ctx) {
    const m = mount(ctx, "repo-home.png", CROP, M, { id: "s08-m" });
    const lm = mount(ctx, "local-home@2x.png", LCROP, LM, { id: "s08-l" });
    const r = (o, pad, id) => `<rect id="${id}" pathLength="100" x="${m.X(o.x) - pad}" y="${m.Y(o.y) - pad}" width="${Math.round(o.w * m.s) + 2 * pad}" height="${Math.round(o.h * m.s) + 2 * pad}" rx="${16 + pad}"/>`;
    const bx = m.X(OPEN.x + OPEN.w / 2), by = m.Y(OPEN.y) - 8;
    const dx = m.X(DOCK.x + DOCK.w / 2);
    const ov = `<svg class="ov" viewBox="0 0 1920 1080">${r(OPEN, 6, "s08-ro")}${r(DOCK, 7, "s08-rd")}<path class="thin" id="s08-lead" pathLength="100" d="M${bx} 262L${bx} ${by - 4}"/></svg>`;
    return `${source("s08-src", "REPO SCREENSHOT", "3 OCT 2026")}
${m.html}
${lm.html}
${ov}
<div class="code" id="s08-code">&lt;a href=<span class="h" id="s08-href">"/app/innernet/"</span>&gt;Open&lt;/a&gt;</div>
<div class="lab" id="s08-l1" style="left:${dx}px;top:${m.Y(DOCK.y + DOCK.h) + 34}px"><b>THE DOCK</b> · ON EVERY PAGE</div>
<div class="lab" id="s08-l2" style="left:${dx}px;top:${m.Y(DOCK.y + DOCK.h) + 62}px">3 RUNNING: HOME + 3 APPS</div>
<div class="lab" id="s08-l3" style="left:${LM.x + LM.w / 2}px;top:${LM.y - 46}px"><b>LOCAL RUN</b></div>
<div class="lab" id="s08-l4" style="left:${LM.x + LM.w / 2}px;top:${m.Y(DOCK.y + DOCK.h) + 62}px">0 RUNNING: HOME</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s08-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s08-m-cam"), { scale: 1.02, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    tl.fromTo($("#s08-src"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.15);
    const op = k.word(seg, "open");
    k.draw([$("#s08-ro")], op - 0.05, 0.5, 0, "power2.inOut");
    k.rise($("#s08-code"), op + 0.3, { y: 12, dur: 0.6 });
    k.draw([$("#s08-lead")], op + 0.55, 0.4, 0, "power2.out");
    // the paper palette's ink and accent (src/themes/index.mjs); this chapter never turns to night
    tl.fromTo($("#s08-href"), { color: "rgb(28, 27, 24)" }, { color: "rgb(42, 82, 196)", duration: 0.4, ease: "none" }, k.word(seg, "path") - 0.3);
    const dk = k.word(seg, "dock");
    k.draw([$("#s08-rd")], dk - 0.2, 0.55, 0, "power2.inOut");
    k.rise($("#s08-l1"), dk - 0.05, { y: 10, dur: 0.5 });
    const on = k.word(seg, "only");
    k.rise($("#s08-l2"), on - 0.25, { y: 10, dur: 0.5 });
    k.rise($("#s08-l"), on - 0.1, { y: 18, dur: 0.7 });
    k.rise([$("#s08-l3"), $("#s08-l4")], on + 0.1, { y: 10, dur: 0.5, stagger: 0.1 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("open") - 0.02, vol: 0.12 },
      { name: "pencil", at: ctx.word("dock") - 0.2, vol: 0.12 },
    ];
  },
};
