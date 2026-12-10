// 06 · Does the work. The site's demo page (/demo, LOCAL RUN, 11 Dec 2026): two outcomes run
// in this browser tab, the first with the worker switch on "Does the work", the second on
// "Only says it did". The first passes its check and mints its whole $400 budget (ringed on
// "400", and the HUD counts it); the second fails its check and mints 0.00 (on "nothing").
// The run's hashes are the local ledger's own.

import { still, CALLOUT_CSS } from "./_kit.mjs";

const CROP = { x: 655, y: 385, w: 705, h: 495 };
const M = { x: 190, y: 222, w: 900 };

export default {
  id: "06",
  css: CALLOUT_CSS("s06") + `
#s06 .callout-label.r { left: 1116px; }
`,
  html(ctx) {
    const m = still(ctx, "demo-run-both@2x.png", CROP, M, { id: "s06-m" });
    const { X, Y } = m;
    // capture pixels (1x): row 1 "400.00 / MINTED" x 1259 to 1320, y 536 to 568; its "pass"
    // line x 695 to 932 (y 608 to 617); row 2 "0.00 / MINTED" x 1279 to 1320, y 696 to 728;
    // its "FAIL" line x 695 to 972 (y 768 to 775)
    const r1 = { x0: X(1247), y0: Y(525), x1: X(1331), y1: Y(577) };
    const r2 = { x0: X(1267), y0: Y(685), x1: X(1331), y1: Y(737) };
    const pass = { x0: X(695), x1: X(932), y: Y(621) };
    const fail = { x0: X(695), x1: X(972), y: Y(779) };
    const c1 = Math.round((r1.y0 + r1.y1) / 2), c2 = Math.round((r2.y0 + r2.y1) / 2);
    return `${ctx.fig(4, "/demo · LOCAL RUN, 11 DEC 2026")}
<div class="rig" id="s06-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="cl" id="s06-u1" d="M${pass.x0} ${pass.y}L${pass.x1} ${pass.y}"/>
  <rect pathLength="100" class="cl" id="s06-c1" x="${r1.x0}" y="${r1.y0}" width="${r1.x1 - r1.x0}" height="${r1.y1 - r1.y0}" rx="10"/>
  <path pathLength="100" class="cp" id="s06-l1" d="M${r1.x1 + 4} ${c1}L1104 ${c1}"/>
  <path pathLength="100" class="cl" id="s06-u2" d="M${fail.x0} ${fail.y}L${fail.x1} ${fail.y}"/>
  <rect pathLength="100" class="cl" id="s06-c2" x="${r2.x0}" y="${r2.y0}" width="${r2.x1 - r2.x0}" height="${r2.y1 - r2.y0}" rx="10"/>
  <path pathLength="100" class="cp" id="s06-l2" d="M${r2.x1 + 4} ${c2}L1104 ${c2}"/>
</svg>
<div class="callout-label r" id="s06-t1" style="top:${c1 - 19}px">does the work: 400.00 minted</div>
<div class="callout-label r" id="s06-t2" style="top:${c2 - 19}px">only says it did: 0.00</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s06-rig"), { scale: 1, transformOrigin: "40% 20%" }, { scale: 1.02, duration: T, ease: "none" }, S);
    k.draw([$("#s06-u1")], k.word(seg, "work") - 0.1, 0.55, 0, "power2.inOut");
    const f = k.word(seg, "400") - 0.15;
    k.draw([$("#s06-c1")], f, 0.55, 0, "power2.inOut");
    k.draw([$("#s06-l1")], f + 0.4, 0.3, 0, "power2.out");
    k.rise($("#s06-t1"), f + 0.5, { y: 10, dur: 0.5 });
    k.counter(f + 0.15, "QUIRQS MINTED", 400, 1.0);
    k.draw([$("#s06-u2")], k.word(seg, "only") - 0.1, 0.55, 0, "power2.inOut");
    const n = k.word(seg, "nothing") - 0.15;
    k.draw([$("#s06-c2")], n, 0.55, 0, "power2.inOut");
    k.draw([$("#s06-l2")], n + 0.4, 0.3, 0, "power2.out");
    k.rise($("#s06-t2"), n + 0.5, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("400"), vol: 0.22 }];
  },
};
