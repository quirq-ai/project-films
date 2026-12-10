// 08 · Fight as a hero. Two real screens from the same Day 10 wave on 10 Dec 2026. First the
// strategy view moments before (strategy@1x.jpg, a peek from the capture session: the Kaurava foot massed at the head of the
// pass, the "Fight as a hero Enter" button top right, main.gd:639 to :640); on "Enter" the button
// is ringed. On "shoulder" it cuts to Enter's result (arjuna-a.mp4, 5 s, its last frame held as
// hero.mp4): over Arjuna's shoulder in his chariot, Bhima ahead beside the Naga Stambha. The
// entrance line runs in the ticker (hero_control.gd:34 to :35) and is ringed on "Krishna"; the
// panel's own hint "Left hold: draw Gandiva" is ringed on "Gandiva" (hero_control.gd:7 to :11).

import { still, clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 120, y: 214, w: 1150 }, H = 647; // 1600x900 at 0.71875
const X = (x) => Math.round(M.x + x * 0.71875), Y = (y) => Math.round(M.y + y * 0.71875);
const COL = 1330;
const CUT = 0.45 + 2.0; // on "shoulder" (lead 0.45 + its start in the line)

export default {
  id: "08",
  css: CALLOUT_CSS("s08") + `
#s08-ov .callouts { position: absolute; left: 0; top: 0; overflow: visible; }
#s08-ov .onimg { filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.6)); }
#s08-ov .onimg .cl { stroke: #ffffff; stroke-width: 3; }
#s08-ov .keys { position: absolute; left: ${COL}px; font: 400 16px/1.7 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s08 .mcap { left: ${M.x}px; top: ${M.y + H + 22}px; }
`,
  html(ctx) {
    // the strategy still sits under the clip and shows until the cut
    const m = still(ctx, "strategy@1x.jpg", { w: 1600, h: 900 }, { x: 0, y: 0, w: 1600, h: 900 }, M, { id: "s08-m" });
    return `${ctx.fig(ctx.seg.fig, "OVER THE SHOULDER · LIVE, 10 DEC 2026")}
${m.html}
<div class="mcap" id="s08-mcap">DAY 10, WAVE 1 · STRATEGY VIEW, THEN ENTER</div>`;
  },
  extra(ctx) {
    const S = ctx.seg.start;
    const c = clip(ctx, "hero.mp4", M, H, { id: "s08-c", start: S + CUT, dur: ctx.seg.dur - CUT });
    // the button "Fight as a hero  Enter" in the still (1446 to 1588, 33 to 58); in the clip the
    // ticker (10 to 445, 790 to 808) and the hint "Left hold: draw Gandiva" (628 to 768, 790 to 804)
    const bt = { x: X(1440), y: Y(28), w: X(1594) - X(1440), h: Y(63) - Y(28) };
    const tk = { x: X(4), y: Y(783), w: X(452) - X(4), h: Y(815) - Y(783) };
    const hn = { x: X(622), y: Y(783), w: X(774) - X(622), h: Y(811) - Y(783) };
    const edge = M.x + M.w;
    const y1 = 330, y2 = 540, y3 = 730;
    const inner = `<svg class="callouts onimg" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s08-c1" x="${bt.x}" y="${bt.y}" width="${bt.w}" height="${bt.h}" rx="6"/>
  <path pathLength="100" class="cl" id="s08-l1a" d="M${bt.x + bt.w / 2} ${bt.y + bt.h + 2}L${edge} ${y1}"/>
  <rect pathLength="100" class="cl" id="s08-c2" x="${tk.x}" y="${tk.y}" width="${tk.w}" height="${tk.h}" rx="6"/>
  <path pathLength="100" class="cl" id="s08-l2a" d="M${tk.x + tk.w * 0.7} ${tk.y - 2}L${edge} ${y2}"/>
  <rect pathLength="100" class="cl" id="s08-c3" x="${hn.x}" y="${hn.y}" width="${hn.w}" height="${hn.h}" rx="6"/>
  <path pathLength="100" class="cl" id="s08-l3a" d="M${hn.x + hn.w + 2} ${hn.y + 8}L${edge} ${y3}"/>
</svg>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="cp" id="s08-l1b" d="M${edge + 4} ${y1}H${COL - 12}"/>
  <path pathLength="100" class="cp" id="s08-l2b" d="M${edge + 4} ${y2}H${COL - 12}"/>
  <path pathLength="100" class="cp" id="s08-l3b" d="M${edge + 4} ${y3}H${COL - 12}"/>
</svg>
<div class="callout-label" id="s08-t1" style="left:${COL}px;top:${y1 - 19}px">Enter: fight as a hero</div>
<div class="keys" id="s08-k1" style="top:${y1 + 22}px">ESC GOES BACK TO STRATEGY</div>
<div class="callout-label" id="s08-t2" style="left:${COL}px;top:${y2 - 19}px">Krishna drives<br>Arjuna's chariot</div>
<div class="callout-label" id="s08-t3" style="left:${COL}px;top:${y3 - 19}px">hold the left mouse<br>to draw Gandiva</div>
<div class="keys" id="s08-k3" style="top:${y3 + 52}px">A FULL DRAW, 0.8 s:<br>THREE ARROWS</div>`;
    return `${c.video}\n${overlay("s08-ov", S, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const CUT = 0.45 + 2.0; // motion() is serialised into the page: it keeps its own copy
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s08-m"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.out" }, S);
    k.rise($("s08-mcap"), S + 0.5, { y: 6, dur: 0.5 });
    const e = k.word(seg, "Enter") - 0.2;
    k.draw([$("s08-c1")], e, 0.45, 0, "power2.inOut");
    k.draw([$("s08-l1a")], e + 0.3, 0.35, 0, "power2.out");
    k.draw([$("s08-l1b")], e + 0.62, 0.2, 0, "power2.out");
    k.rise([$("s08-t1"), $("s08-k1")], e + 0.66, { y: 10, dur: 0.5, stagger: 0.15 });
    // the button belongs to the strategy view: its ring and leader go with the cut
    tl.to([$("s08-c1"), $("s08-l1a")], { opacity: 0, duration: 0.2, ease: "power1.in" }, S + CUT - 0.1);
    const kr = Math.max(k.word(seg, "Krishna") - 0.15, S + CUT + 0.2);
    k.draw([$("s08-c2")], kr, 0.45, 0, "power2.inOut");
    k.draw([$("s08-l2a")], kr + 0.3, 0.4, 0, "power2.out");
    k.draw([$("s08-l2b")], kr + 0.66, 0.2, 0, "power2.out");
    k.rise($("s08-t2"), kr + 0.7, { y: 10, dur: 0.5 });
    const g = k.word(seg, "Gandiva") - 0.3;
    k.draw([$("s08-c3")], g, 0.45, 0, "power2.inOut");
    k.draw([$("s08-l3a")], g + 0.3, 0.35, 0, "power2.out");
    k.draw([$("s08-l3b")], g + 0.62, 0.2, 0, "power2.out");
    k.rise([$("s08-t3"), $("s08-k3")], g + 0.66, { y: 10, dur: 0.5, stagger: 0.18 });
  },
  sfx(ctx) {
    // the press of Enter, then the cut over the shoulder
    return [{ name: "keys", at: ctx.word("Enter") + 0.05, vol: 0.16 }, { name: "whoosh", at: ctx.seg.start + CUT - 0.15, vol: 0.14 }];
  },
};
