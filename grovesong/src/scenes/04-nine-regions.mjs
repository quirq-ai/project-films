// 04 · Nine regions. The app's own map of the planet, live (map-heard@2x.png, 10 Dec 2026,
// after the three clicks of 01): nine regions with their borders and every tree as a dot.
// On "Nine" each region's name is underlined in turn; on "twenty-five" each gets its tree count
// (tools/facts.mjs: 26 26 26 26 26 and 25 25 25 25, 230 in all) and on "plays" its instrument
// (app.pretty.js:1 to :11, one instrument per region). Label points were read off the capture.

import { still, CALLOUT_CSS } from "./_kit.mjs";

const IMG = { w: 2560, h: 1600 };
const CROP = { x: 90, y: 170, w: 2380, h: 1280 };
const M = { x: 348, y: 214, w: 1224 };
// region label centres and half widths on the capture (2x px), trees, instrument
const R = [
  { name: "Handpan Heath", x: 692, y: 382, hw: 95, n: 26, v: "handpan" },
  { name: "Kalimba Copse", x: 1924, y: 572, hw: 90, n: 26, v: "kalimba" },
  { name: "Choir Crest", x: 2323, y: 763, hw: 74, n: 25, v: "choir" },
  { name: "Bell Hollow", x: 1230, y: 844, hw: 76, n: 26, v: "bells" },
  { name: "Glass Glade", x: 1706, y: 848, hw: 78, n: 25, v: "glass" },
  { name: "Harp Hill", x: 596, y: 932, hw: 58, n: 26, v: "harp" },
  { name: "Flute Fen", x: 213, y: 1070, hw: 60, n: 25, v: "flute", dx: 26 },
  { name: "Koto Grove", x: 1664, y: 1266, hw: 71, n: 26, v: "koto" },
  { name: "Marimba Wood", x: 1200, y: 1294, hw: 92, n: 25, v: "marimba" },
];

export default {
  id: "04",
  css: CALLOUT_CSS("s04") + `
#s04 .pill { position: absolute; transform: translateX(-50%); padding: 5px 13px 6px; border-radius: 999px; background: rgba(8, 10, 8, 0.78); border: 1px solid rgba(220, 230, 255, 0.32); white-space: nowrap; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: #e6edf9; }
#s04 .cnt { position: absolute; width: 34px; height: 34px; margin: -17px 0 0 -17px; border-radius: 50%; background: rgba(8, 10, 8, 0.78); border: 1.5px solid #a9c2ff; display: flex; align-items: center; justify-content: center; font: 700 15px/1 "JetBrains Mono", monospace; color: #ffffff; }
`,
  html(ctx) {
    const m = still(ctx, "map-heard@2x.png", IMG, CROP, M, { id: "s04-m" });
    const lines = R.map((r, i) => `<path pathLength="100" class="cl" id="s04-u${i}" d="M${m.X(r.x - r.hw)} ${m.Y(r.y + 19)}L${m.X(r.x + r.hw)} ${m.Y(r.y + 19)}"/>`).join("\n");
    const pills = R.map((r, i) => `<div class="cnt" id="s04-n${i}" style="left:${m.X(r.x + r.hw + 40)}px;top:${m.Y(r.y)}px">${r.n}</div>
<div class="pill" id="s04-p${i}" style="left:${m.X(r.x + (r.dx ?? 0))}px;top:${m.Y(r.y + 32)}px">${r.v.toUpperCase()}</div>`).join("\n");
    return `${ctx.fig(ctx.seg.fig, "NINE REGIONS · THE APP'S MAP, LIVE")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${lines}</svg>
${pills}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-m"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    k.camera($("#s04-m-cam"), S, T, { from: { scale: 1.04, x: 0, y: 6 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1, x: 0, y: 0 }, settle: 1.2 });
    const u = k.word(seg, "nine");
    for (let i = 0; i < 9; i++) k.draw([$(`#s04-u${i}`)], u + i * 0.09, 0.35, 0, "power2.out");
    const n = k.word(seg, "twenty-five");
    for (let i = 0; i < 9; i++) {
      tl.fromTo($(`#s04-n${i}`), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, n - 0.1 + i * 0.07);
    }
    const p = k.word(seg, "plays");
    for (let i = 0; i < 9; i++) {
      tl.fromTo($(`#s04-p${i}`), { opacity: 0, y: 8, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.35, ease: "power2.out" }, p - 0.1 + i * 0.07);
    }
  },
};
