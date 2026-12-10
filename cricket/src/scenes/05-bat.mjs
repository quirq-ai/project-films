// 05 · Bat. My own innings on 10 Dec 2026 (chaseA1.mp4 0.6 to 4.65 s, then its last frame held
// 3.3 s; cut as bat.mp4): the run up, my Space press about 1.6 s in, the edge, "OUT! T. Ashdown
// caught by L. Penhallow". A key cap lands on "Space" (Space plays, hud.gd:358; 0.22 s to
// contact, batter.gd:14). On "early" a ring picks out the game's verdict at the foot of the
// frame and a loupe of the held frame (bat-freeze.png) shows it large, read out beneath; on "late" the
// thresholds (match.gd:518 to :524). The verdict's own hyphen is product text inside the capture.

import { clip, still, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 120, y: 214, w: 1150 }, H = 647;
const X = (x) => Math.round(M.x + x * 0.71875), Y = (y) => Math.round(M.y + y * 0.71875);
const COL = 1330;
const LP = { x: COL, y: 616, w: 480 };
const LCROP = { x: 700, y: 816, w: 200, h: 36 };

export default {
  id: "05",
  css: CALLOUT_CSS("s05") + `
#s05-ov .callouts { position: absolute; left: 0; top: 0; overflow: visible; }
#s05-ov .onimg { filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.6)); }
#s05-ov .onimg .cl { stroke: #ffffff; stroke-width: 3; }
#s05-ov .key { position: absolute; left: ${COL}px; top: 236px; display: inline-flex; align-items: center; justify-content: center; width: 220px; height: 54px; border: 2px solid var(--ink); border-radius: 10px; background: var(--surface); box-shadow: 0 5px 0 var(--ink); font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 6px; color: var(--ink); }
#s05-ov .keys { position: absolute; left: ${COL}px; font: 400 16px/1.7 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s05-ov .mount { outline-offset: 8px; }
#s05-ov .mount::before, #s05-ov .mount::after { width: 20px; height: 20px; }
#s05-ov .mount::before { left: -10px; top: -10px; }
#s05-ov .mount::after { right: -10px; bottom: -10px; }
#s05 .mcap { left: ${M.x}px; top: ${M.y + H + 22}px; }
`,
  html(ctx) {
    const m = clip(ctx, "bat.mp4", M, H, { id: "s05-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(ctx.seg.fig, "BATTING · LIVE, 10 DEC 2026")}
${m.frame}
<div class="mcap" id="s05-mcap">MY INNINGS · SEAM 134 km/h · EDGED, CAUGHT</div>`;
  },
  extra(ctx) {
    const m = clip(ctx, "bat.mp4", M, H, { id: "s05-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const lp = still(ctx, "bat-freeze.png", { w: 1600, h: 900 }, LCROP, LP, { id: "s05-lp" });
    // the verdict, page (724 to 874, 822 to 846)
    const r = { x: X(724), y: Y(822), w: X(874) - X(724), h: Y(846) - Y(822) };
    const edge = M.x + M.w, ly = r.y + r.h / 2, lpy = LP.y + lp.h / 2;
    const inner = `<svg class="callouts onimg" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s05-c1" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="6"/>
  <path pathLength="100" class="cl" id="s05-l1a" d="M${r.x + r.w + 2} ${ly}H${edge}"/>
</svg>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="cp" id="s05-l1b" d="M${edge + 4} ${ly}H${COL - 34}V${lpy}H${COL - 14}"/>
</svg>
<div class="key" id="s05-key">SPACE</div>
<div class="callout-label" id="s05-t1" style="left:${COL + 244}px;top:244px">plays the shot</div>
<div class="keys" id="s05-k1" style="top:318px">0.22 s FROM SPACE TO CONTACT</div>
<div class="callout-label" id="s05-t2" style="left:${COL}px;top:${LP.y - 64}px">how early or late you were</div>
${lp.html}
<div class="keys" id="s05-k3" style="top:${LP.y + lp.h + 22}px;color:var(--ink)">EARLY BY 137 ms · EDGED</div>
<div class="keys" id="s05-k2" style="top:${LP.y + lp.h + 72}px">PERFECT WITHIN 20 ms<br>GOOD WITHIN 45 ms</div>`;
    return `${m.video}\n${overlay("s05-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s05-m"), $("s05-m-vw")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    k.rise($("s05-mcap"), S + 0.5, { y: 6, dur: 0.5 });
    const sp = k.word(seg, "Space");
    k.pop($("s05-key"), sp - 0.15, { from: 0.8, dur: 0.45 });
    tl.fromTo($("s05-key"), { y: 0, boxShadow: "0 5px 0 #1c1b18" }, { y: 4, boxShadow: "0 1px 0 #1c1b18", duration: 0.08, ease: "power1.in", yoyo: true, repeat: 1, immediateRender: false }, sp + 0.3);
    k.rise($("s05-t1"), sp + 0.15, { y: 8, dur: 0.5 });
    k.rise($("s05-k1"), sp + 0.45, { y: 8, dur: 0.5 });
    const e = k.word(seg, "early") - 0.25;
    k.draw([$("s05-c1")], e, 0.4, 0, "power2.inOut");
    k.draw([$("s05-l1a")], e + 0.25, 0.35, 0, "power2.out");
    k.draw([$("s05-l1b")], e + 0.55, 0.3, 0, "power2.out");
    k.rise($("s05-t2"), e + 0.2, { y: 8, dur: 0.5 });
    tl.fromTo($("s05-lp"), { opacity: 0, scale: 0.92, transformOrigin: "0% 50%" }, { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" }, e + 0.7);
    k.rise($("s05-k3"), e + 1.0, { y: 6, dur: 0.5 });
    k.rise($("s05-k2"), k.word(seg, "late") + 0.1, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("Space") + 0.28, vol: 0.2 }];
  },
};
