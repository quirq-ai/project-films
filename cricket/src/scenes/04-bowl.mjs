// 04 · Bowl. My own bowling view on 10 Dec 2026 (bowl-aim-inswing@2x.png, ball 0.1 of the full
// match), whole frame. Callouts on the words: the yellow target spot on "target" (WASD steers
// it), the chosen delivery at top right on "five" (keys 1 to 5, bowling.gd:7 to :9), and
// "Space: bowl" in the help line on "Space" (hud.gd:360). The help line's own hyphens are
// product text inside the capture.

import { still, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 120, y: 214, w: 1150 };
const CROP = { x: 0, y: 0, w: 3200, h: 1800 };
const P = (x) => Math.round(M.x + x * 0.71875), Q = (y) => Math.round(M.y + y * 0.71875); // page px (1600x900)
const COL = 1330;

export default {
  id: "04",
  css: CALLOUT_CSS("s04") + `
#s04 .callouts { position: absolute; left: 0; top: 0; overflow: visible; }
#s04 .onimg { filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.6)); }
#s04 .onimg .cl { stroke: #ffffff; stroke-width: 3; }
#s04 .keys { position: absolute; left: ${COL}px; font: 400 16px/1.7 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s04 .mcap { left: ${M.x}px; top: ${M.y + 647 + 22}px; }
`,
  html(ctx) {
    const m = still(ctx, "bowl-aim-inswing@2x.png", { w: 3200, h: 1800 }, CROP, M, { id: "s04-m" });
    // page px: the spot (792, 440); "Inswinger (1-5 to change)" (1485 to 1590, 15); "Space: bowl" (9 to 52, 886)
    const sp = { x: P(792), y: Q(440) };
    const dl = { x: P(1480), y: Q(6), w: P(1594) - P(1480), h: Q(25) - Q(6) };
    const sb = { x: P(5), y: Q(879), w: P(55) - P(5), h: Q(893) - Q(879) };
    const y1 = sp.y, y2 = 262, y3 = 800;
    const edge = M.x + M.w;
    return `${ctx.fig(ctx.seg.fig, "BOWLING · LIVE, 10 DEC 2026")}
${m.html}
<svg class="callouts onimg" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" class="cl" id="s04-c1" cx="${sp.x}" cy="${sp.y}" rx="44" ry="20"/>
  <path pathLength="100" class="cl" id="s04-l1a" d="M${sp.x + 46} ${y1}H${edge}"/>
  <rect pathLength="100" class="cl" id="s04-c2" x="${dl.x}" y="${dl.y}" width="${dl.w}" height="${dl.h}" rx="5"/>
  <path pathLength="100" class="cl" id="s04-l2a" d="M${dl.x + dl.w / 2} ${dl.y + dl.h}V${y2}H${edge}"/>
  <rect pathLength="100" class="cl" id="s04-c3" x="${sb.x}" y="${sb.y}" width="${sb.w}" height="${sb.h}" rx="4"/>
  <path pathLength="100" class="cl" id="s04-l3a" d="M${sb.x + sb.w + 2} ${sb.y + 2}L${sb.x + sb.w + 60} ${y3}H${edge}"/>
</svg>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="cp" id="s04-l1b" d="M${edge + 4} ${y1}H${COL - 12}"/>
  <path pathLength="100" class="cp" id="s04-l2b" d="M${edge + 4} ${y2}H${COL - 12}"/>
  <path pathLength="100" class="cp" id="s04-l3b" d="M${edge + 4} ${y3}H${COL - 12}"/>
</svg>
<div class="callout-label" id="s04-t1" style="left:${COL}px;top:${y1 - 19}px">the target spot,<br>steered with WASD</div>
<div class="callout-label" id="s04-t2" style="left:${COL}px;top:${y2 - 19}px">five deliveries,<br>on keys 1 to 5</div>
<div class="keys" id="s04-k2" style="top:${y2 + 62}px">1 SEAM · 2 OUTSWING<br>3 INSWING · 4 OFF-SPIN<br>5 LEG-SPIN</div>
<div class="callout-label" id="s04-t3" style="left:${COL}px;top:${y3 - 19}px">Space bowls it</div>
<div class="mcap" id="s04-mcap">MY INSWINGER, BALL 0.1 OF A FULL MATCH</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-m"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.04);
    k.rise($("#s04-mcap"), S + 0.5, { y: 6, dur: 0.5 });
    const beats = [["target", 1], ["five", 2], ["Space", 3]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - 0.18;
      k.draw([$(`#s04-c${i}`)], t, 0.45, 0, "power2.inOut");
      k.draw([$(`#s04-l${i}a`)], t + 0.3, 0.4, 0, "power2.out");
      k.draw([$(`#s04-l${i}b`)], t + 0.66, 0.2, 0, "power2.out");
      k.rise($(`#s04-t${i}`), t + 0.7, { y: 10, dur: 0.5 });
    }
    k.rise($("#s04-k2"), k.word(seg, "deliveries") + 0.35, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("Space") - 0.02, vol: 0.2 }];
  },
};
