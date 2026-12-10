// 06 · Ball tracker. The tracker for my inswinger, ball 0.1 of the full match, opened with T
// between balls on 10 Dec 2026 (tr02c@2x.png, whole frame). On "tracker" a loupe lifts its
// panel out large (Pitching Outside off, Impact Bat, Going on to Hitting, Delivery Inswinger
// 129 km/h, Swing 1.9 deg in; replay.gd:805 to :844). Numbered marks land on the words: the
// pitch mark on "pitched", the stumps it was going on to hit on "going", the Swing row on "swung".
// The path is drawn red and its projection pale (tracker_view.gd:7, :8).

import { still, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 120, y: 214, w: 1150 };
const P = (x) => Math.round(M.x + x * 0.71875), Q = (y) => Math.round(M.y + y * 0.71875); // page px
const LCROP = { x: 2725, y: 745, w: 450, h: 195 }; // the panel in tr02c@2x.png
const LP = { x: 1330, y: 300, w: 470 };
const ls = LP.w / LCROP.w;
const LY = (y2) => Math.round(LP.y + (y2 - LCROP.y) * ls), LX = (x2) => Math.round(LP.x + (x2 - LCROP.x) * ls);

export default {
  id: "06",
  css: CALLOUT_CSS("s06") + `
#s06 .callouts { position: absolute; left: 0; top: 0; overflow: visible; }
#s06 .onimg { filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.6)); }
#s06 .onimg .cl { stroke: #ffffff; stroke-width: 3; }
#s06 .ul { stroke: #b9cdff; stroke-width: 3; fill: none; stroke-linecap: round; stroke-dasharray: 100 110; }
#s06 .bd circle { fill: #14161c; stroke: #b9cdff; stroke-width: 2; }
#s06 .bd text { fill: #dfe7ff; font: 600 17px "JetBrains Mono", monospace; }
#s06 .lpm { outline-offset: 8px; }
#s06 .lpm::before, #s06 .lpm::after { width: 20px; height: 20px; }
#s06 .lpm::before { left: -10px; top: -10px; }
#s06 .lpm::after { right: -10px; bottom: -10px; }
#s06 .keys { position: absolute; left: ${LP.x}px; font: 400 16px/1.7 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s06 .mcap { left: ${M.x}px; top: ${M.y + 647 + 22}px; }
`,
  html(ctx) {
    const m = still(ctx, "tr02c@2x.png", { w: 3200, h: 1800 }, { x: 0, y: 0, w: 3200, h: 1800 }, M, { id: "s06-m" });
    const lp = still(ctx, "tr02c@2x.png", { w: 3200, h: 1800 }, LCROP, LP, { id: "s06-lp" }).html.replace('class="mount"', 'class="mount lpm"');
    // page px: the panel (1365 to 1585, 375 to 468); the pitch mark (930, 670); the stumps (695, 220 to 450)
    const pn = { x0: P(1365), y0: Q(375), x1: P(1585), y1: Q(468) };
    const pm = { x: P(930), y: Q(670) }, stp = { x: P(692), y: Q(338) };
    const rows = { pitched: 772, going: 842, swung: 916 };
    const ux0 = LX(2743) - 4, ux1 = LX(3118);
    const badge = (id, n, x, y) => `<g class="bd" id="${id}"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y + 6}" text-anchor="middle">${n}</text></g>`;
    const lph = Math.round(LCROP.h * ls);
    return `${ctx.fig(ctx.seg.fig, "BALL TRACKER · LIVE, 10 DEC 2026")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="cp" id="s06-x1" d="M${pn.x1} ${pn.y0}L${LP.x} ${LP.y}"/>
  <path pathLength="100" class="cp" id="s06-x2" d="M${pn.x1} ${pn.y1}L${LP.x} ${LP.y + lph}"/>
</svg>
<svg class="callouts onimg" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s06-x0" x="${pn.x0 - 5}" y="${pn.y0 - 5}" width="${pn.x1 - pn.x0 + 10}" height="${pn.y1 - pn.y0 + 10}" rx="6"/>
  <circle pathLength="100" class="cl" id="s06-c1" cx="${pm.x}" cy="${pm.y}" r="30"/>
  <ellipse pathLength="100" class="cl" id="s06-c2" cx="${stp.x}" cy="${stp.y}" rx="58" ry="104"/>
</svg>
${lp}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="ul" id="s06-u1" d="M${ux0} ${LY(rows.pitched) + 15}H${ux1}"/>
  <path pathLength="100" class="ul" id="s06-u2" d="M${ux0} ${LY(rows.going) + 15}H${ux1}"/>
  <path pathLength="100" class="ul" id="s06-u3" d="M${ux0} ${LY(rows.swung) + 15}H${ux1}"/>
  ${badge("s06-b1", 1, pm.x + 34, pm.y - 30)}
  ${badge("s06-b2", 2, stp.x + 62, stp.y - 80)}
  ${badge("s06-r1", 1, LP.x - 26, LY(rows.pitched))}
  ${badge("s06-r2", 2, LP.x - 26, LY(rows.going))}
  ${badge("s06-r3", 3, LP.x - 26, LY(rows.swung))}
</svg>
<div class="keys" id="s06-k1" style="top:${LP.y + lph + 34}px">T OPENS IT BETWEEN BALLS</div>
<div class="keys" id="s06-k2" style="top:${LP.y + lph + 72}px">MY INSWINGER, BALL 0.1</div>
<div class="mcap" id="s06-mcap">RED, THE BALL'S PATH · PALE, WHERE IT WAS GOING</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-m"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.04);
    k.rise($("#s06-mcap"), S + 0.5, { y: 6, dur: 0.5 });
    const tr = k.word(seg, "tracker") - 0.2;
    k.draw([$("#s06-x0")], tr, 0.4, 0, "power2.inOut");
    k.draw([$("#s06-x1"), $("#s06-x2")], tr + 0.3, 0.35, 0.05, "power2.out");
    tl.fromTo($("#s06-lp"), { opacity: 0, scale: 0.9, transformOrigin: "0% 50%" }, { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" }, tr + 0.5);
    k.rise([$("#s06-k1"), $("#s06-k2")], tr + 0.9, { y: 8, dur: 0.5, stagger: 0.15 });
    const beat = (w, n, ring) => {
      const t = k.word(seg, w) - 0.18;
      if (ring) k.draw([$(ring)], t, 0.45, 0, "power2.inOut");
      tl.fromTo([$(`#s06-b${n}`), $(`#s06-r${n}`)].filter(Boolean), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, t + 0.2);
      k.draw([$(`#s06-u${n}`)], t + 0.15, 0.4, 0, "power2.out");
    };
    beat("pitched", 1, "#s06-c1");
    beat("going", 2, "#s06-c2");
    beat("swung", 3, null);
  },
};
