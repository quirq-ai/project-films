// 01 · A column of light. The open: the portfolio screenshot (the game at the camp, 16:32,
// facing north). On "light" a loupe lifts the summit out of it, 2.94 times: beacon 1's light
// column on the 228 m summit (FACTS.md, "The real screen": the pillar at x 525 is beacon 1).
// On "twelve" a ring finds the game's own count in its HUD, "Beacons 0 / 12".

import { still, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 120, y: 214, w: 1100 };
const LOUPE = { crop: { x: 455, y: 0, w: 140, h: 140 }, m: { x: 1310, y: 262, w: 470 } };

export default {
  id: "01",
  css: CALLOUT_CSS("s01") + `
#s01 .callouts { position: absolute; left: 0; top: 0; overflow: visible; }
#s01 .mcap { left: ${M.x}px; top: 856px; }
#s01 .lcap { left: ${LOUPE.m.x}px; top: 754px; }
#s01 .lbl1 { left: ${LOUPE.m.x}px; top: 782px; }
#s01 .lbl2 { left: ${LOUPE.m.x}px; top: 214px; }
`,
  html(ctx) {
    const m = still(ctx, { x: 0, y: 0, w: 1000, h: 563 }, M, { id: "s01-m" });
    const l = still(ctx, LOUPE.crop, LOUPE.m, { id: "s01-l" });
    // the pillar: x 525, from the top of the frame down to the peak at y 40
    const px = m.X(525), py0 = m.Y(0), py1 = m.Y(41);
    // the HUD count "Beacons 0 / 12": x 913 to 992, y 11 to 27
    const hx0 = m.X(911), hx1 = m.X(994), hy0 = m.Y(9), hy1 = m.Y(29);
    const edge = M.x + M.w;
    // the same column inside the loupe, bracketed
    const bx = l.X(525) - 22, by0 = l.Y(1), by1 = l.Y(41);
    return `${ctx.fig(1, "THE CAMP · THE PORTFOLIO SCREENSHOT")}
${m.html}
${l.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cw" id="s01-c1" x="${px - 9}" y="${py0 - 2}" width="18" height="${py1 - py0 + 6}" rx="9"/>
  <path pathLength="100" class="cw" id="s01-l1" d="M${px + 9} ${py1 + 2}L${px + 60} ${m.Y(62)}H${edge}"/>
  <path pathLength="100" class="cp" id="s01-l1b" d="M${edge} ${m.Y(62)}H${LOUPE.m.x - 20}"/>
  <path pathLength="100" class="cw" id="s01-b1" d="M${bx + 10} ${by0}H${bx}V${by1}H${bx + 10}"/>
  <rect pathLength="100" class="cp" id="s01-c2" x="${hx0}" y="${hy0}" width="${hx1 - hx0}" height="${hy1 - hy0}" rx="8"/>
  <path pathLength="100" class="cp" id="s01-l2" d="M${hx1} ${(hy0 + hy1) / 2}H${LOUPE.m.x - 20}"/>
</svg>
<div class="mcap" id="s01-mcap">THE GAME AT THE CAMP · 16:32 · FACING NORTH</div>
<div class="mcap lcap" id="s01-lcap">THE SUMMIT, ENLARGED</div>
<div class="callout-label lbl1" id="s01-t1">a beacon's light column,<br>on the highest summit</div>
<div class="callout-label lbl2" id="s01-t2">the game's own count</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s01-m"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.out" }, S);
    tl.fromTo($("s01-m-cam"), { scale: 1.035, transformOrigin: "52.5% 0%" }, { scale: 1, duration: 0.9, ease: "power2.out" }, S);
    k.rise($("s01-mcap"), S + 0.5, { y: 6, dur: 0.5 });
    const light = k.word(seg, "light");
    k.draw([$("s01-c1")], light - 0.35, 0.45, 0, "power2.inOut");
    k.draw([$("s01-l1"), $("s01-l1b")], light - 0.05, 0.5, 0.25, "power2.out");
    tl.fromTo($("s01-l"), { opacity: 0, scale: 0.94, transformOrigin: "0% 30%" }, { opacity: 1, scale: 1, duration: 0.7, ease: "power3.out" }, light + 0.25);
    tl.fromTo($("s01-l-cam"), { scale: 1.08, transformOrigin: "50% 25%" }, { scale: 1, duration: T - (light + 0.25 - S), ease: "none" }, light + 0.25);
    k.rise($("s01-lcap"), light + 0.6, { y: 6, dur: 0.5 });
    k.draw([$("s01-b1")], light + 0.85, 0.5, 0, "power2.inOut");
    k.rise($("s01-t1"), k.word(seg, "summit") - 0.1, { y: 10, dur: 0.6 });
    const twelve = k.word(seg, "twelve");
    k.draw([$("s01-c2")], twelve - 0.2, 0.45, 0, "power2.inOut");
    k.draw([$("s01-l2")], twelve + 0.15, 0.3, 0, "power2.out");
    k.rise($("s01-t2"), twelve + 0.35, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("light") + 0.25, vol: 0.16 }];
  },
};
