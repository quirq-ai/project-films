// 05 · The paths behind the guess. A live capture (10 Dec 2026): xo-space main focused, its
// eight section labels on the factory, and the Exchange section selected. The app's panel
// reads "Routes, endpoints and service connections", 59 files, "Inferred from these paths"
// (routers/__init__.py, routers/auth/__init__.py, routers/auth/auth.py) and "Sections are
// inferred from file names and folders." On "section" a ring finds the EXCHANGE label on the
// factory; on "Exchange" a line carries it to the panel; on "inferred" the path list is boxed.
// The callouts sit inside the camera wrapper, so they move with the shot. The caption block
// keeps the rule in the app's words.

import { still, CALLOUT_CSS } from "./_kit.mjs";

const IMG = { w: 3200, h: 2000 };
// crop in page px (1600x1000), scaled to the 2x file
const C = { x: 440, y: 150, w: 1160, h: 620 };
const CROP = { x: C.x * 2, y: C.y * 2, w: C.w * 2, h: C.h * 2 };
const M = { x: 600, y: 216, w: 1210 };
const s = M.w / CROP.w;
const x = (px) => Math.round((px * 2 - CROP.x) * s), y = (py) => Math.round((py * 2 - CROP.y) * s);
const MH = Math.round(CROP.h * s);

// the EXCHANGE label on the factory, the panel's title and its path list (page px)
const lab = { x: x(645), y: y(272) };
const t = { x1: x(1312), y1: y(204), x2: x(1412), y2: y(242) };
const list = { x1: x(1312), y1: y(350), x2: x(1552), y2: y(450) };
const link = `M${lab.x + 64} ${lab.y - 8}C${lab.x + 290} ${lab.y - 96} ${t.x1 - 190} ${t.y1 - 30} ${t.x1 - 16} ${(t.y1 + t.y2) / 2}`;
const CALLOUTS = `<svg class="callouts" viewBox="0 0 ${M.w} ${MH}" width="${M.w}" height="${MH}" style="position:absolute;left:0;top:0;overflow:visible">
  <ellipse pathLength="100" class="cp" id="s05-c1" cx="${lab.x}" cy="${lab.y}" rx="62" ry="24"/>
  <path pathLength="100" class="cp" id="s05-c2" d="${link}"/>
  <rect pathLength="100" class="cp" id="s05-c3" x="${t.x1 - 10}" y="${t.y1 - 8}" width="${t.x2 - t.x1 + 20}" height="${t.y2 - t.y1 + 16}" rx="10"/>
  <rect pathLength="100" class="cp" id="s05-c4" x="${list.x1 - 10}" y="${list.y1 - 8}" width="${list.x2 - list.x1 + 20}" height="${list.y2 - list.y1 + 16}" rx="10"/>
</svg>`;

export default {
  id: "05",
  css: CALLOUT_CSS("s05") + `
#s05 .cap { width: 430px; bottom: 214px; }
#s05 .cap-line { max-width: 430px; }
`,
  html(ctx) {
    const m = still(ctx, "section-exchange@2x.png", IMG, CROP, M, { id: "s05-m", inner: CALLOUTS });
    return `${ctx.fig(4, "XO-SPACE, MAIN · A SECTION SELECTED · LIVE")}
${m.html}
${ctx.cap("s05c", { big: "8", unit: "sections", title: "Inferred", line: "from file names and folders" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (q) => el.querySelector(q);
    tl.fromTo($("#s05-m"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S);
    k.camera($("#s05-m-cam"), S, T, { from: { scale: 1.03, x: 0, y: 6 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1.03, x: -14, y: -4 }, settle: 1.2 });
    k.capBlock("s05c", S + 0.2);
    k.draw([$("#s05-c1")], k.word(seg, "section") - 0.1, 0.5, 0, "power2.out");
    const ex = k.word(seg, "Exchange");
    k.draw([$("#s05-c2")], ex - 0.2, 0.6, 0, "power2.inOut");
    k.draw([$("#s05-c3")], ex + 0.3, 0.45, 0, "power2.out");
    k.draw([$("#s05-c4")], k.word(seg, "inferred") - 0.25, 0.5, 0, "power2.out");
  },
};
