// 10 · Predict (night). Two real stills of the live app at 1000x625, paused at Dec 10, 2026
// 04:26 UTC (10 Dec 2026): before and just after a click on "Predict next solar eclipse". The
// clock is ringed on "today", the button on "passes"; the HUD passes the January miss (9,868)
// and the result lands as the voice reaches "February": Feb 6, 2027, 15:52 UTC, central
// (total or annular), Moon lat −0.33° (page.tsx:201 to :232). "central" is underlined on
// its word. The labels under the mount keep the three steps.

import { still, CALLOUT_CSS } from "./_kit.mjs";

// the stills are the 1000x625 page at 2x; the mount shows page y 0 to 320
const M = { x: 110, y: 212, w: 1700 };
const CROP = { x: 0, y: 0, w: 2000, h: 640 };
const X = (x) => Math.round(M.x + x * 1.7), Y = (y) => Math.round(M.y + y * 1.7);

export default {
  id: "10",
  css: CALLOUT_CSS("s10") + `
#s10 .bd circle { fill: rgba(5, 6, 12, 0.6); stroke: #a9c2ff; stroke-width: 2; }
#s10 .bd text { fill: #c8d7ff; font: 600 17px "JetBrains Mono", monospace; }
#s10 .li { position: absolute; top: 800px; display: flex; gap: 12px; align-items: baseline; white-space: nowrap; }
#s10 .li b { font: 600 18px/1 "JetBrains Mono", monospace; color: var(--link); }
#s10 .li span { font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); }
#s10 .s10-after { opacity: 0; }
`,
  html(ctx) {
    const m = still(ctx, "predict-before@2x.png", { w: 2000, h: 1250 }, CROP, M, { id: "s10-m", layers: [["predict-after@2x.png", "s10-after"]] });
    // page px: the clock readout (33, 105) to (287, 165); the button (681, 99) to (966, 134);
    // the result date (694, 165) to (813, 183); "central (total or annular)" (759, 191) to (873, 205)
    const rd = { x: X(33) - 4, y: Y(105) - 4, w: X(287) - X(33) + 8, h: Y(165) - Y(105) + 8 };
    const bt = { x: X(681) - 5, y: Y(99) - 5, w: X(966) - X(681) + 10, h: Y(134) - Y(99) + 10 };
    const dt = { x: X(694) - 10, y: Y(165) - 8, w: X(813) - X(694) + 20, h: Y(183) - Y(165) + 16 };
    const ul = `M${X(759)} ${Y(207)}H${X(873)}`;
    const badge = (id, n, x, y) => `<g class="bd" id="${id}"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y + 6}" text-anchor="middle">${n}</text></g>`;
    const items = [["the clock, paused at today", 110], ["one click: Predict", 640], ["6 Feb 2027, central", 1170]];
    return `${ctx.fig(ctx.seg.fig, "PREDICT · LIVE, 10 DEC 2026")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s10-c1" x="${rd.x}" y="${rd.y}" width="${rd.w}" height="${rd.h}" rx="16"/>
  ${badge("s10-b1", 1, rd.x + rd.w + 2, rd.y + 4)}
  <rect pathLength="100" class="cl" id="s10-c2" x="${bt.x}" y="${bt.y}" width="${bt.w}" height="${bt.h}" rx="14"/>
  ${badge("s10-b2", 2, bt.x - 2, bt.y + 4)}
  <rect pathLength="100" class="cl" id="s10-c3" x="${dt.x}" y="${dt.y}" width="${dt.w}" height="${dt.h}" rx="10"/>
  ${badge("s10-b3", 3, dt.x + dt.w + 2, dt.y + 4)}
  <path pathLength="100" class="cl" id="s10-u" d="${ul}"/>
</svg>
${items.map(([t, x], i) => `<div class="li" id="s10-i${i + 1}" style="left:${x}px"><b>${i + 1}</b><span>${t}</span></div>`).join("\n")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s10-m"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    tl.fromTo($("#s10-m .shot"), { scale: 1, transformOrigin: "70% 30%" }, { scale: 1.02, duration: T, ease: "none" }, S);
    const pop = (id, t) => tl.fromTo($(id), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, t);
    const step = (i, t) => {
      k.draw([$(`#s10-c${i}`)], t, 0.5, 0, "power2.inOut");
      pop(`#s10-b${i}`, t + 0.3);
      k.rise($(`#s10-i${i}`), t + 0.25, { y: 10, dur: 0.45 });
    };
    step(1, k.word(seg, "today,") - 0.15);
    step(2, k.word(seg, "passes") - 0.15);
    // the result: the click lands between "stops" and "February"
    const tSwap = k.word(seg, "February") - 0.35;
    tl.fromTo($(".s10-after"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, tSwap);
    step(3, k.word(seg, "February") - 0.05);
    k.draw([$("#s10-u")], k.word(seg, "central") - 0.1, 0.45, 0, "power2.out");
    // the HUD follows the scan: today, the January miss, the hit
    k.counter(S, "DAYS SINCE J2000", 9839, 0.3);
    k.counter(k.word(seg, "January") - 0.1, "DAYS SINCE J2000", 9868, 0.5);
    k.counter(tSwap, "DAYS SINCE J2000", 9898, 0.6);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("February") - 0.35, vol: 0.22 }];
  },
};
