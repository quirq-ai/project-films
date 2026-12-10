// 11 · Three trees. The live app's tree, ten years from seed at noon, picked as each of its
// three types (10 Dec 2026): deciduous 181 kg, evergreen 354 kg, redwood 58 g (the app's dry
// biomass readout for each). Each rises on its word; "slow" rings the redwood sapling;
// "twenty" adds the code's reason it can grow on: its leaf ceiling is twenty times
// the deciduous one (index.html:519 to :521, LmaxF 20 against 1.0).

import { still, CALLOUT_CSS } from "./_kit.mjs";

const IMG = { w: 3200, h: 2000 };
// the tree canvas, page x 353 to 1263, y 160 to 815 (file x 706, y 320, 1820 x 1310), 500 wide
const CROP = { x: 706, y: 320, w: 1820, h: 1310 };
const MW = 500, MY = 300, SC = MW / 910;
const TREES = [
  { file: "app-y10@2x.png", x: 135, name: "Deciduous", mass: "181 kg", word: "deciduous" },
  { file: "sp-evergreen-y10@2x.png", x: 710, name: "Evergreen", mass: "354 kg", word: "evergreen" },
  { file: "sp-redwood-y10@2x.png", x: 1285, name: "Redwood", mass: "58 g", word: "redwood" },
];
const MH = Math.round(CROP.h * (MW / CROP.w));
// the redwood sapling stands at page x 790 to 830, y 565 to 705
const SX = (x) => Math.round(TREES[2].x + (x - 353) * SC), SY = (y) => Math.round(MY + (y - 160) * SC);

export default {
  id: "11",
  css: CALLOUT_CSS("s11") + `
#s11 .nm { position: absolute; top: ${MY - 74}px; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s11 .ms { position: absolute; top: ${MY + MH + 34}px; font: var(--display-w) 64px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s11 .mu { position: absolute; top: ${MY + MH + 110}px; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s11 .lc { position: absolute; left: ${TREES[2].x + 190}px; top: ${MY + MH + 44}px; font: italic var(--serif-w) 29px/1.25 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const ms = TREES.map((t, i) => still(ctx, t.file, IMG, CROP, { x: t.x, y: MY, w: MW }, { id: `s11-m${i + 1}` }));
    const ring = { cx: SX(810), cy: SY(635), rx: 34, ry: 62 };
    return `<div class="fig" id="s11-fig"><span>LIVE</span><i></i><span>TREE TYPE · YEAR 10 FROM SEED · 10 DEC 2026</span></div>
${ms.map((m) => m.html).join("\n")}
${TREES.map((t, i) => `<div class="nm" id="s11-n${i + 1}" style="left:${t.x}px">${t.name}</div>
<div class="ms" id="s11-v${i + 1}" style="left:${t.x}px">${t.mass}</div>
<div class="mu" id="s11-u${i + 1}" style="left:${t.x + 2}px">DRY BIOMASS</div>`).join("\n")}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" class="cl" id="s11-c1" cx="${ring.cx}" cy="${ring.cy}" rx="${ring.rx}" ry="${ring.ry}"/>
</svg>
<div class="lc" id="s11-lc">leaf ceiling: 20 ×<br>the deciduous tree's</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    k.rise($("#s11-fig"), S + 0.05, { y: 8, dur: 0.5 });
    ["deciduous", "evergreen", "redwood"].forEach((word, i) => {
      const w = k.word(seg, word, 0);
      const at = Math.max(S + 0.04, w - 0.3);
      tl.fromTo($(`#s11-m${i + 1}`), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, at);
      k.rise($(`#s11-n${i + 1}`), at + 0.15, { y: 10, dur: 0.5 });
      k.rise([$(`#s11-v${i + 1}`), $(`#s11-u${i + 1}`)], at + 0.35, { y: 10, dur: 0.5, stagger: 0.08 });
    });
    // "starts slow": the sapling
    const ts = k.word(seg, "slow") - 0.3;
    k.draw([$("#s11-c1")], ts, 0.5, 0, "power2.inOut");
    // "twenty times the leaves"
    k.rise($("#s11-lc"), k.word(seg, "twenty") - 0.1, { y: 10, dur: 0.55 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("evergreen") - 0.3, vol: 0.14 },
      { name: "tick", at: ctx.word("redwood") - 0.3, vol: 0.14 },
    ];
  },
};
