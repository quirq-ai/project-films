// 06 · Sliders. The live controls and the live carbon flux at year 10, midday (10 Dec 2026),
// one slider moved at a time from the defaults: sunlight to 20 %, soil water to 10 %, climate
// +10 °C, CO₂ to 1200 ppm. Both crops change to each capture on its word; the moved slider is
// ringed and the GPP readout stays ringed. The table on the right keeps every result, with
// each one's ratio to the default (GPP 818.5 gC/d; for 1200 ppm GPP is NPP + respired,
// 996.2 + 112.1 = 1108.3 gC/d, which the app shows rounded as 1.1 kgC/d).

import { still, CALLOUT_CSS } from "./_kit.mjs";

const IMG = { w: 3200, h: 2000 };
const LAYERS = [["sl-sun@2x.png", "l1"], ["sl-water@2x.png", "l2"], ["sl-heat@2x.png", "l3"], ["sl-co2@2x.png", "l4"]];
// the slider row, page x 578 to 1166, y 76 to 114, shown at 2.4 px per page px
const A = { x: 130, y: 236, w: 1411 }, XA = (x) => Math.round(A.x + (x - 578) * 2.4), YA = (y) => Math.round(A.y + (y - 76) * 2.4);
// the live carbon flux, page x 1268 to 1596, y 292 to 372, same scale
const B = { x: 130, y: 420, w: 787 }, XB = (x) => Math.round(B.x + (x - 1268) * 2.4), YB = (y) => Math.round(B.y + (y - 292) * 2.4);
const SL = { sun: [582, 721], co2: [729, 867], water: [876, 1013], temp: [1023, 1161] };
const ROWS = [
  { set: "AS SET", v: "818.5 gC/d", r: "" },
  { set: "SUNLIGHT 20 %", v: "643.2 gC/d", r: "× 0.79", word: "sun", sl: "sun" },
  { set: "SOIL WATER 10 %", v: "109.1 gC/d", r: "× 0.13", word: "Dry", sl: "water" },
  { set: "CLIMATE +10 °C", v: "396.9 gC/d", r: "× 0.48", word: "heat", sl: "temp" },
  { set: "CO₂ 1200 PPM", v: "1.1 kgC/d", r: "× 1.35", word: "CO₂", sl: "co2" },
];
const TY = (i) => 452 + i * 66;

export default {
  id: "06",
  css: CALLOUT_CSS("s06") + `
#s06 .row { position: absolute; left: 1000px; width: 800px; height: 44px; }
#s06 .row .set { position: absolute; left: 0; top: 12px; font: 400 19px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s06 .row .v { position: absolute; left: 330px; top: 0; font: italic var(--serif-w) 34px/1.2 var(--serif); color: var(--ink); white-space: nowrap; }
#s06 .row .r { position: absolute; left: 610px; top: 0; font: italic var(--serif-w) 34px/1.2 var(--serif); color: var(--link); white-space: nowrap; }
#s06 .head { position: absolute; left: 1000px; top: 404px; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const a = still(ctx, "sl-base@2x.png", IMG, { x: 1156, y: 152, w: 1176, h: 76 }, A, { id: "s06-a", layers: LAYERS });
    const b = still(ctx, "sl-base@2x.png", IMG, { x: 2536, y: 584, w: 656, h: 160 }, B, { id: "s06-b", layers: LAYERS });
    const ring = (n) => `<rect pathLength="100" class="cl" id="s06-s-${n}" x="${XA(SL[n][0])}" y="${YA(79)}" width="${XA(SL[n][1]) - XA(SL[n][0])}" height="${YA(112) - YA(79)}" rx="12"/>`;
    return `<div class="fig" id="s06-fig"><span>LIVE</span><i></i><span>ONE SLIDER AT A TIME · YEAR 10, MIDDAY · 10 DEC 2026</span></div>
${a.html}
${b.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${Object.keys(SL).map(ring).join("\n  ")}
  <rect pathLength="100" class="cl" id="s06-g" x="${XB(1278)}" y="${YB(318)}" width="${XB(1380) - XB(1278)}" height="${YB(368) - YB(318)}" rx="12"/>
</svg>
<div class="head" id="s06-head">GPP IN, AS THE APP SHOWS IT</div>
${ROWS.map((r, i) => `<div class="row" id="s06-row${i}" style="top:${TY(i)}px"><span class="set">${r.set}</span><span class="v">${r.v}</span><span class="r">${r.r}</span></div>`).join("\n")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-a"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.03);
    tl.fromTo($("#s06-b"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.15);
    k.rise($("#s06-fig"), S + 0.1, { y: 8, dur: 0.5 });
    k.rise($("#s06-head"), S + 0.3, { y: 6, dur: 0.5 });
    k.rise($("#s06-row0"), S + 0.35, { y: 10, dur: 0.5 });
    // the GPP readout stays ringed from the first change
    const t0 = k.word(seg, "sun") - 0.25;
    k.draw([$("#s06-g")], t0 + 0.15, 0.5, 0, "power2.inOut");
    let prev = null;
    [{ word: "sun", sl: "sun" }, { word: "Dry", sl: "water" }, { word: "heat", sl: "temp" }, { word: "CO₂", sl: "co2" }].forEach((r, i) => {
      const t = k.word(seg, r.word) - 0.25;
      tl.fromTo([$(`#s06-a .l${i + 1}`), $(`#s06-b .l${i + 1}`)], { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.inOut" }, t);
      if (prev) tl.fromTo($(`#s06-s-${prev}`), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, t);
      k.draw([$(`#s06-s-${r.sl}`)], t + 0.05, 0.45, 0, "power2.inOut");
      k.rise($(`#s06-row${i + 1}`), t + 0.35, { y: 10, dur: 0.5 });
      prev = r.sl;
    });
  },
  sfx(ctx) {
    return ["sun", "Dry", "heat", "CO₂"].map((w) => ({ name: "tick", at: ctx.word(w) - 0.25, vol: 0.14 }));
  },
};
