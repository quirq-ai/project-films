// 02 · Grovesong. The app's front door, live (intro@2x.png, 10 Dec 2026, before Begin): the
// name, "by quirq", its line A TINY PLANET · 230 TREES · 230 NOTES (index.html:173) and the
// Begin button. The scene credit at the foot of that page is cropped out (its title carries an
// en dash; the close shows the credit). 230 TREES is underlined on "230", 230 NOTES on
// "alike"; the caption block holds the claim: 230 trees, no two alike (tools/facts.mjs: 230
// distinct instrument and note pairs).

import { still, CALLOUT_CSS } from "./_kit.mjs";

const IMG = { w: 2560, h: 1600 };
const CROP = { x: 560, y: 380, w: 1440, h: 860 };
const M = { x: 670, y: 204, w: 1100 };

export default {
  id: "02",
  css: CALLOUT_CSS("s02") + `
#s02 .cap { width: 500px; }
#s02 .cap-unit { white-space: nowrap; }
`,
  html(ctx) {
    const m = still(ctx, "intro@2x.png", IMG, CROP, M, { id: "s02-m" });
    const ul = (id, x1, x2, y) => `<path pathLength="100" class="cl" id="${id}" d="M${m.X(x1)} ${m.Y(y)}C${m.X(x1 + (x2 - x1) * 0.35)} ${m.Y(y) + 3} ${m.X(x1 + (x2 - x1) * 0.7)} ${m.Y(y) - 2} ${m.X(x2)} ${m.Y(y) + 1}"/>`;
    return `<div class="fig" id="s02-fig"><span>THE FRONT DOOR</span><i></i><span>LIVE, 10 DEC 2026</span></div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${ul("s02-u1", 1224, 1404, 842)}
  ${ul("s02-u2", 1434, 1622, 842)}
</svg>
${ctx.cap("s02c", { big: "230", unit: "TREES", title: "No two alike", line: "each one plays a note of its own" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s02-m"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    k.camera($("#s02-m-cam"), S, T, { from: { scale: 1.05, x: 0, y: 8 }, mid: { scale: 1.0, x: 0, y: 0 }, to: { scale: 1.03, x: 0, y: -4 }, settle: 1.4 });
    k.fade($("#s02-fig"), S + 0.3, 0.5);
    const n = k.word(seg, "230");
    tl.fromTo("#s02c-big", { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, n - 0.1);
    tl.fromTo("#s02c-unit", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, n + 0.2);
    tl.fromTo("#s02c-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "expo.inOut" }, n + 0.05);
    k.draw([$("#s02-u1")], n, 0.5, 0, "power2.out");
    const a = k.word(seg, "alike");
    tl.fromTo("#s02c-title", { opacity: 0, y: 24, clipPath: "inset(0 0 100% 0)" }, { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.55, ease: "power3.out" }, k.word(seg, "no") - 0.05);
    k.draw([$("#s02-u2")], k.word(seg, "no"), 0.5, 0, "power2.out");
    tl.fromTo("#s02c-line", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, a + 0.1);
  },
};
