// 06 · Walk. The live app in walk mode (walk.mp4, 10 Dec 2026): W held, the walker's light
// moving over Bell Hollow at night, the round map in the corner, and at the border the new
// region's banner, GLASS over Glass Glade (app.pretty.js:4471, shown when the region under the
// walker changes, :5521 to :5523). The top strip (the app's name line and the scene credit,
// whose title carries an en dash) is cropped out; the close shows the credit. Three numbered
// callouts: the walker on "Walk", the map's region borders on "border" (the map lightens
// every pixel where the region changes, :3397), the banner on "names".

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";
import { CLIP } from "./_clips.mjs";

const C = CLIP.walk;
const CROP = { x: 0, y: 92, w: 1280, h: 708 };
const M = { x: 110, y: 222, w: 1168 };
// points on the recording (1280x800): the walker's light, the map, the banner
const ORB = { x: 640, y: 436 };
const MAP = { x: 1184, y: 704, r: 80 };
const BAN = { x0: 520, x1: 760, y0: 118, y1: 190 };
// the banner shows at clip time 5.9 and goes at 8.5 (2.6 s, app.pretty.js:4477); the clip
// starts at 1.4, so in the scene it is up from 4.5 to 7.1

const parts = (ctx) => clip(ctx, C.file, CROP, M, { id: "s06-m", start: ctx.seg.start + C.delay, dur: ctx.seg.dur - C.delay, mediaStart: C.ms });

export default {
  id: "06",
  css: CALLOUT_CSS("s06") + `
#s06-ov .bd circle { fill: rgba(5, 6, 12, 0.6); stroke: #a9c2ff; stroke-width: 2; }
#s06-ov .bd text { fill: #dce6ff; font: 600 17px "JetBrains Mono", monospace; }
#s06 .side { position: absolute; left: 1352px; top: 330px; width: 450px; }
#s06 .li { display: flex; gap: 16px; height: 128px; }
#s06 .li b { font: 600 19px/1.5 "JetBrains Mono", monospace; color: var(--link); width: 22px; flex: none; }
#s06 .li span { font: italic var(--serif-w) 31px/1.25 var(--serif); color: var(--ink); }
`,
  html(ctx) {
    const m = parts(ctx);
    const L = [
      ["1", "you, walking"],
      ["2", "the map draws<br>the borders"],
      ["3", "the region names<br>itself and its voice"],
    ];
    return `${ctx.fig(ctx.seg.fig, "WALK · LIVE, 10 DEC 2026")}
${m.frame}
<div class="side">${L.map(([n, t]) => `<div class="li" id="s06-i${n}"><b>${n}</b><span>${t}</span></div>`).join("\n")}</div>`;
  },
  extra(ctx) {
    const m = parts(ctx);
    const badge = (id, n, x, y) => `<g class="bd" id="${id}"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y + 6}" text-anchor="middle">${n}</text></g>`;
    const o = { x: m.X(ORB.x), y: m.Y(ORB.y) };
    const mp = { x: m.X(MAP.x), y: m.Y(MAP.y), r: Math.round(MAP.r * m.s) };
    const b = { x0: m.X(BAN.x0), x1: m.X(BAN.x1), y0: m.Y(BAN.y0), y1: m.Y(BAN.y1) };
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <circle pathLength="100" class="cl" id="s06-c1" cx="${o.x}" cy="${o.y}" r="30"/>${badge("s06-b1", 1, o.x + 30, o.y - 30)}
  <circle pathLength="100" class="cl" id="s06-c2" cx="${mp.x}" cy="${mp.y}" r="${mp.r}"/>${badge("s06-b2", 2, mp.x - mp.r * 0.72, mp.y - mp.r * 0.72)}
  <g id="s06-g3"><path pathLength="100" class="cl" id="s06-c3" d="M${b.x0 + 14} ${b.y0}H${b.x0}V${b.y1}H${b.x0 + 14}M${b.x1 - 14} ${b.y0}H${b.x1}V${b.y1}H${b.x1 - 14}"/></g>${badge("s06-b3", 3, b.x1 + 26, b.y0 + 4)}
</svg>`;
    return `${m.video}\n${overlay("s06-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s06-m"), $("s06-m-vw")], { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" }, S + 0.02);
    k.fade(el.querySelector(".fig"), S + 0.3, 0.5);
    const at = [k.word(seg, "walk"), k.word(seg, "border"), Math.max(k.word(seg, "names"), S + (5.9 - 1.4) + 0.05)];
    at.forEach((t, i) => {
      const n = i + 1;
      k.draw([$(`s06-c${n}`)], t, 0.55, 0, "power2.out");
      tl.fromTo($(`s06-b${n}`), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, t + 0.2);
      k.rise($(`s06-i${n}`), t + 0.1, { y: 12, dur: 0.45 });
    });
    // the runtime splits the two-part bracket into two paths to draw it, so fade their group
    tl.fromTo([$("s06-g3"), $("s06-b3")], { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, S + 6.3);
  },
};
