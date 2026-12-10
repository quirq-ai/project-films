// 02 · Technology Atlas. The same live page as 01, in the same mount, so the cross-fade only
// changes the column: the name lands on "Technology Atlas". On "curated" the camera goes down
// to the page's own footer, "Curated edition 01 · 150 breakthroughs · 402 documented and
// contextual links"; on "uncertain" it pans to the footer's note on dates ("Dates can mean
// earliest evidence, description, demonstration, or adoption. Ranges and uncertainty are
// shown deliberately."). The column adds two counts from the data: one source on each of the
// 150 entries, and the date confidence each entry carries (136 high, 13 medium, 1 low).

import { mount, CALLOUT_CSS } from "./_kit.mjs";

const CROP = { x: 0, y: 119, w: 1600, h: 881 };
const M = { x: 130, y: 178, w: 1200 };
// the footer's two texts (foot.boxes.json), padded
const FL = { x: 12, y: 969, w: 352, h: 25 };
const FR = { x: 1064, y: 969, w: 524, h: 25 };
const Z = 2.4;

export default {
  id: "02",
  css: CALLOUT_CSS("s02") + `
#s02 .cr { stroke: color-mix(in oklab, var(--link) 40%, white); stroke-width: 1.1; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
#s02 .ttl { position: absolute; left: 1384px; top: 192px; font: var(--display-w) 88px/1.24 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .ttl div { display: block; }
#s02 .rule { position: absolute; left: 1384px; top: 420px; width: 400px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
#s02 .row { left: 1384px; }
#s02 .row .v { font-size: 30px; }
`,
  html(ctx) {
    const s = M.w / CROP.w, h = Math.round(CROP.h * s);
    const mx = (x) => +((x - CROP.x) * s).toFixed(1), my = (y) => +((y - CROP.y) * s).toFixed(1);
    const clamp = (v, lo) => +Math.max(lo, Math.min(0, v)).toFixed(1);
    // zoomed on each footer text, the shot's bottom edge on the mount's
    const yz = clamp(h / 2 - Z * my(FL.y + FL.h / 2), h - Z * h);
    const cams = [
      { x: 0, y: 0, z: 1 },
      { x: clamp(40 - Z * mx(FL.x), M.w - Z * M.w), y: yz, z: Z },
      { x: clamp(M.w - 30 - Z * mx(FR.x + FR.w), M.w - Z * M.w), y: yz, z: Z },
    ];
    const box = (b, i) => `<rect pathLength="100" class="cr" id="s02-b${i}" x="${mx(b.x)}" y="${my(b.y)}" width="${(b.w * s).toFixed(1)}" height="${(b.h * s).toFixed(1)}" rx="3"/>`;
    const rings = `<svg class="callouts" viewBox="0 0 ${M.w} ${h}" width="${M.w}" height="${h}" style="position:absolute;left:0;top:0;overflow:visible">${box(FL, 0)}${box(FR, 1)}</svg>`;
    const m = mount(ctx, "home@2x.png", CROP, M, { id: "s02-m", extra: rings });
    return `${m.html.replace('class="cam"', `class="cam" data-cam='${JSON.stringify(cams)}'`)}
<div class="ttl" id="s02-ttl"><div id="s02-t1">Technology</div><div id="s02-t2">Atlas</div></div>
<div class="rule" id="s02-rule"></div>
<div class="row" id="s02-r1" style="top:452px"><div class="k">CURATED EDITION 01</div><div class="v">150 entries, one source each</div></div>
<div class="row" id="s02-r2" style="top:568px"><div class="k">DATE CONFIDENCE, PER ENTRY</div><div class="v"><b>136</b> high · <b>13</b> medium · <b>1</b> low</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const cam = $("#s02-m-cam");
    const [c0, c1, c2] = JSON.parse(cam.dataset.cam);
    const W = (w) => k.word(seg, w);
    // the name, on "Technology Atlas"
    k.rise($("#s02-t1"), S + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s02-t2"), Math.max(S + 0.25, W("Atlas:") - 0.2), { y: 16, dur: 0.7 });
    k.strike($("#s02-rule"), W("Atlas:") + 0.2, 0.6);
    // the camera: whole page, then the footer's left text, then its right
    const t1 = W("one") - 0.3, t2 = W("uncertain") - 0.55;
    tl.fromTo(cam, { x: c0.x, y: c0.y, scale: c0.z }, { x: c0.x, y: c0.y, scale: c0.z, duration: t1 - S, ease: "none" }, S);
    tl.fromTo(cam, { x: c0.x, y: c0.y, scale: c0.z }, { x: c1.x, y: c1.y, scale: c1.z, duration: 1.1, ease: "power3.inOut", immediateRender: false }, t1);
    tl.fromTo(cam, { x: c1.x, y: c1.y, scale: c1.z }, { x: c2.x, y: c2.y, scale: c2.z, duration: 1.0, ease: "power3.inOut", immediateRender: false }, t2);
    k.draw([$("#s02-b0")], W("curated") - 0.05, 0.5, 0, "power2.out");
    tl.fromTo($("#s02-b0"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, t2);
    k.draw([$("#s02-b1")], W("dates") - 0.25, 0.6, 0, "power2.out");
    k.rise($("#s02-r1"), W("curated") + 0.1, { y: 10, dur: 0.5 });
    k.rise($("#s02-r2"), W("uncertain") + 0.1, { y: 10, dur: 0.5 });
  },
};
