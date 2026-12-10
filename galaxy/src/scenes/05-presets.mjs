// 05 · Presets. Three of the app's presets as they load on the live site (10 Dec 2026): Binary,
// Cluster and Solo, each rising on its word while the HUD shows its star count (3,800,
// 3,360, 4,500; the app's stats pill). On "sliders" the real dock rises (Solo selected);
// speed, gravity and trails are ringed on their words with their ranges (App.tsx:344 to
// :346), and on "trails" both the galaxy and the dock change to the 100% capture.
// The preset stills are cropped clear of the dock, whose highlight lags in these captures.

import { still, CALLOUT_CSS } from "./_kit.mjs";

const SW = 520, SY = 214;
const STILLS = [
  { file: "crop-binary.png", x: 110, label: "BINARY · 2 × 1,900 STARS", word: "binary" },
  { file: "crop-cluster.png", x: 700, label: "CLUSTER · 6 × 560 STARS", word: "cluster" },
  { file: "crop-solo.png", x: 1290, label: "SOLO · 1 × 4,500 STARS", word: "one", alt: "crop-solo-trails100.png" },
];
// the dock: page x 455 to 1145, y 890 to 1002, shown 900 wide
const D = { x: 510, y: 650, w: 900 };
const DX = (x) => Math.round(D.x + (x - 455) * (900 / 690)), DY = (y) => Math.round(D.y + (y - 890) * (900 / 690));
const SLIDERS = [
  { x0: 478, x1: 682, range: "0.2 to 2.5x", word: "speed" },
  { x0: 692, x1: 900, range: "0.3 to 2.5x", word: "gravity" },
  { x0: 921, x1: 1120, range: "0 to 100%", word: "trails" },
];

export default {
  id: "05",
  css: CALLOUT_CSS("s05") + `
#s05 .sl { position: absolute; top: ${SY + 366}px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s05 .rg { position: absolute; top: 826px; width: 300px; margin-left: -150px; text-align: center; font: italic var(--serif-w) 27px/1.2 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const ms = STILLS.map((s, i) =>
      still(ctx, s.file, { w: 1080, h: 720 }, { x: 0, y: 0, w: 1080, h: 720 }, { x: s.x, y: SY, w: SW }, { id: `s05-m${i + 1}`, layers: s.alt ? [[s.alt, "alt"]] : [] }));
    const dock = still(ctx, "dock-solo.png", { w: 1380, h: 224 }, { x: 0, y: 0, w: 1380, h: 224 }, D, { id: "s05-dock", layers: [["dock-solo-trails100.png", "alt"]] });
    const rects = SLIDERS.map((s, i) => `<rect pathLength="100" class="cl" id="s05-r${i + 1}" x="${DX(s.x0)}" y="${DY(950)}" width="${DX(s.x1) - DX(s.x0)}" height="${DY(976) - DY(950)}" rx="8"/>`).join("\n  ");
    const ticks = SLIDERS.map((s, i) => `<path pathLength="100" class="cp" id="s05-k${i + 1}" d="M${Math.round((DX(s.x0) + DX(s.x1)) / 2)} ${D.y + dock.h + 4}V${D.y + dock.h + 22}"/>`).join("\n  ");
    return `${ctx.fig(2, "PRESETS AND SLIDERS · LIVE, 10 DEC 2026")}
${ms.map((m) => m.html).join("\n")}
${STILLS.map((s, i) => `<div class="sl" id="s05-l${i + 1}" style="left:${s.x}px">${s.label}</div>`).join("\n")}
${dock.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${rects}
  ${ticks}
</svg>
${SLIDERS.map((s, i) => `<div class="rg" id="s05-g${i + 1}" style="left:${Math.round((DX(s.x0) + DX(s.x1)) / 2)}px">${s.range}</div>`).join("\n")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the three presets, each on its word; the HUD follows the newest
    const at = [S + 0.05, k.word(seg, "cluster") - 0.25, k.word(seg, "one") - 0.25];
    at.forEach((t, i) => {
      tl.fromTo($(`#s05-m${i + 1}`), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, t);
      k.rise($(`#s05-l${i + 1}`), t + 0.3, { y: 8, dur: 0.5 });
    });
    k.counter(S + 0.05, "STARS", 3800, 0.9);
    k.counter(at[1] + 0.1, "STARS", 3360, 0.7);
    k.counter(at[2] + 0.1, "STARS", 4500, 0.7);
    // the dock, then each slider on its word
    tl.fromTo($("#s05-dock"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, k.word(seg, "sliders") - 0.35);
    ["speed", "gravity", "trails"].forEach((w, i) => {
      const t = k.word(seg, w) - 0.15;
      k.draw([$(`#s05-r${i + 1}`)], t, 0.45, 0, "power2.inOut");
      k.draw([$(`#s05-k${i + 1}`)], t + 0.3, 0.2, 0, "power2.out");
      k.rise($(`#s05-g${i + 1}`), t + 0.35, { y: 8, dur: 0.45 });
    });
    // trails to 100%: the galaxy and the dock change to that capture
    const tt = k.word(seg, "trails") + 0.05;
    tl.fromTo([$("#s05-m3 .alt"), $("#s05-dock .alt")], { opacity: 0 }, { opacity: 1, duration: 0.55, ease: "power1.inOut" }, tt);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("cluster") - 0.15, vol: 0.18 },
      { name: "tick", at: ctx.word("one") - 0.15, vol: 0.18 },
    ];
  },
};
