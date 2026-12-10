// 04 · The leaf. The live leaf panel at year 10, noon (recorded frame by frame, 10 Dec 2026),
// beside the page's own equation from its header. On the words: the light reactions box and
// the water and light terms on "Light"/"water"; the O₂ out readout and 6 O₂ on "O₂"; the
// Calvin cycle box on "Calvin"; the CO₂ in readout and 6 CO₂ on "CO₂"; the sugar readout and
// C₆H₁₂O₆ on "sugar". The sugar readout is cut off at the panel's edge by the app itself.

import { clip, overlay, still, CALLOUT_CSS } from "./_kit.mjs";

// leaf-panel.mp4 is page x 0 to 352, y 128 to 815, shown 330 wide
const M = { x: 560, y: 214, w: 330 }, SC = 330 / 352, H = Math.round(687 * SC);
const X = (x) => Math.round(M.x + x * SC), Y = (y) => Math.round(M.y + (y - 128) * SC);
// the equation pill in the header of app-y10@2x.png: file x 716 to 1386, y 26 to 98
const E = { x: 960, y: 300, w: 820 }, ES = 820 / 670;
const EX = (fx) => Math.round(E.x + (fx - 716) * ES);
const EU = Math.round(E.y + (74 - 26) * ES) + 6; // just under the glyphs
const TERMS = { co2: [751, 823], h2o: [871, 945], light: [994, 1066], sugar: [1142, 1245], o2: [1292, 1350] };

// rings on the panel (page px) and where each label sits
const RING = {
  co2: { x0: 4, x1: 124, y0: 660, y1: 698 },
  o2: { x0: 130, x1: 250, y0: 660, y1: 698 },
  sug: { x0: 258, x1: 350, y0: 660, y1: 698 },
  light: { x0: 10, x1: 173, y0: 712, y1: 806 },
  calvin: { x0: 179, x1: 341, y0: 712, y1: 806 },
};

export default {
  id: "04",
  css: CALLOUT_CSS("s04") + `
#s04-ov .callout-label.r, #s04 .callout-label.r { text-align: right; }
#s04 .emc { position: absolute; left: ${E.x}px; top: ${E.y + 102}px; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const m = clip(ctx, "leaf-panel.mp4", M, H, { id: "s04-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const eq = still(ctx, "app-y10@2x.png", { w: 3200, h: 2000 }, { x: 716, y: 26, w: 670, h: 72 }, E, { id: "s04-eq" });
    return `<div class="fig" id="s04-fig"><span>LIVE</span><i></i><span>THE LEAF PANEL · YEAR 10 · 11:55, DAY 173 · 10 DEC 2026</span></div>
${m.frame}
${eq.html}
<div class="emc" id="s04-emc">THE EQUATION IN THE PAGE'S HEADER</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${Object.entries(TERMS).map(([n, [a, b]]) => `<path pathLength="100" class="cl" id="s04-u-${n}" d="M${EX(a)} ${EU}H${EX(b)}"/>`).join("\n  ")}
</svg>`;
  },
  extra(ctx) {
    const m = clip(ctx, "leaf-panel.mp4", M, H, { id: "s04-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const r = (n) => {
      const q = RING[n];
      return { x: X(q.x0), y: Y(q.y0), w: X(q.x1) - X(q.x0), h: Y(q.y1) - Y(q.y0), cy: Math.round((Y(q.y0) + Y(q.y1)) / 2) };
    };
    const rect = (n, rx = 8) => {
      const q = r(n);
      return `<rect pathLength="100" class="cl" id="s04-r-${n}" x="${q.x}" y="${q.y}" width="${q.w}" height="${q.h}" rx="${rx}"/>`;
    };
    const L = M.x - 14, RX = M.x + M.w + 14; // leaders cross the mount edge to the labels
    const co2 = r("co2"), o2 = r("o2"), sug = r("sug"), li = r("light"), ca = r("calvin");
    const o2x = o2.x + Math.round(o2.w / 2), o2y = 676;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${rect("light", 10)}
  <path pathLength="100" class="cp" id="s04-l-light" d="M${li.x - 6} ${li.cy}H${L - 18}"/>
  ${rect("o2")}
  <path pathLength="100" class="cl" id="s04-l-o2a" d="M${o2x} ${o2.y - 6}V${o2y}H${RX}"/>
  <path pathLength="100" class="cp" id="s04-l-o2b" d="M${RX + 6} ${o2y}H${RX + 24}"/>
  ${rect("calvin", 10)}
  <path pathLength="100" class="cp" id="s04-l-calvin" d="M${ca.x + ca.w + 6} ${ca.cy}H${RX + 24}"/>
  ${rect("co2")}
  <path pathLength="100" class="cp" id="s04-l-co2" d="M${co2.x - 6} ${co2.cy}H${L - 18}"/>
  ${rect("sug")}
  <path pathLength="100" class="cp" id="s04-l-sug" d="M${sug.x + sug.w + 6} ${sug.cy}H${RX + 24}"/>
</svg>
<div class="callout-label r" id="s04-t-light" style="right:${1920 - (L - 28)}px;top:${li.cy - 19}px">the light reactions</div>
<div class="callout-label" id="s04-t-o2" style="left:${RX + 34}px;top:${o2y - 19}px">O₂ out</div>
<div class="callout-label" id="s04-t-calvin" style="left:${RX + 34}px;top:${ca.cy - 19}px">the Calvin cycle</div>
<div class="callout-label r" id="s04-t-co2" style="right:${1920 - (L - 28)}px;top:${co2.cy - 19}px">CO₂ in</div>
<div class="callout-label" id="s04-t-sug" style="left:${RX + 34}px;top:${sug.cy - 19}px">sugar</div>`;
    return `${m.video}\n${overlay("s04-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s04-m"), $("s04-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    k.rise($("s04-fig"), S + 0.1, { y: 8, dur: 0.5 });
    tl.fromTo($("s04-eq"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.3);
    k.rise($("s04-emc"), S + 0.55, { y: 6, dur: 0.5 });
    const beat = (t, ring, leaders, label, terms) => {
      k.draw([$("s04-r-" + ring)], t, 0.45, 0, "power2.inOut");
      leaders.forEach((id, i) => k.draw([$(id)], t + 0.3 + i * 0.22, 0.22, 0, "power2.out"));
      k.rise($(label), t + 0.38 + leaders.length * 0.12, { y: 8, dur: 0.45 });
      terms.forEach((n, i) => k.draw([$("s04-u-" + n)], t + 0.1 + i * 0.35, 0.4, 0, "power2.out"));
    };
    beat(k.word(seg, "Light") - 0.15, "light", ["s04-l-light"], "s04-t-light", ["light"]);
    k.draw([$("s04-u-h2o")], k.word(seg, "water") - 0.1, 0.4, 0, "power2.out");
    beat(k.word(seg, "O₂") - 0.15, "o2", ["s04-l-o2a", "s04-l-o2b"], "s04-t-o2", ["o2"]);
    beat(k.word(seg, "Calvin") - 0.15, "calvin", ["s04-l-calvin"], "s04-t-calvin", []);
    beat(k.word(seg, "CO₂") - 0.15, "co2", ["s04-l-co2"], "s04-t-co2", ["co2"]);
    beat(k.word(seg, "sugar") - 0.15, "sug", ["s04-l-sug"], "s04-t-sug", ["sugar"]);
  },
};
