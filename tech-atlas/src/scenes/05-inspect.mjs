// 05 · Inspect and expand. The live page with Electric Telegraph Networks clicked (10 Dec
// 2026): its neighborhood lit, its panel open. The node is ringed on "telegraph"; on "date"
// the camera goes to the panel, where DATE (the product's own text, "1830s", en dash, "1840s CE") and
// DATE CONFIDENCE ("High") are ringed; on "Double-click" it pulls back as the real second state
// takes over: the neighborhood at two hops, 51 nodes (the page's own count, ringed).

import { mount, CALLOUT_CSS } from "./_kit.mjs";

// the stage and the panel (1x capture pixels)
const CROP = { x: 0, y: 119, w: 1600, h: 843 };
const M = { x: 130, y: 214, w: 1180 };
// tele-1 / tele-2 .boxes.json, padded
const NODE = { x: 499.8, y: 553.8 };
const BOX = {
  date: { x: 1207, y: 309, w: 189, h: 58 },
  conf: { x: 1394, y: 369, w: 190, h: 42 },
  status: { x: 12, y: 924, w: 112, h: 28 },
};
const Z = 1.9;

export default {
  id: "05",
  css: CALLOUT_CSS("s05") + `
#s05 .cr { stroke: color-mix(in oklab, var(--link) 40%, white); fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
#s05 .cr.n { stroke-width: 2.2; }
#s05 .cr.z { stroke-width: 1.3; }
#s05 .row { left: 1366px; width: 444px; }
#s05 .row .v { font-size: 32px; }
#s05 .swap { position: relative; height: 38px; }
#s05 .swap .v { position: absolute; left: 0; top: 0; margin-top: 12px; }
`,
  html(ctx) {
    const s = M.w / CROP.w, h = Math.round(CROP.h * s);
    const mx = (x) => +((x - CROP.x) * s).toFixed(1), my = (y) => +((y - CROP.y) * s).toFixed(1);
    // zoomed on the panel: its right edge on the mount's, its top just under the kicker
    const zx = +(M.w - Z * M.w).toFixed(1), zy = +Math.max(h - Z * h, -Z * my(140)).toFixed(1);
    const rect = (id, b, cls) => `<rect pathLength="100" class="cr ${cls}" id="s05-${id}" x="${mx(b.x)}" y="${my(b.y)}" width="${(b.w * s).toFixed(1)}" height="${(b.h * s).toFixed(1)}" rx="5"/>`;
    const rings = `<svg class="callouts" viewBox="0 0 ${M.w} ${h}" width="${M.w}" height="${h}" style="position:absolute;left:0;top:0;overflow:visible">
<circle pathLength="100" class="cr n" id="s05-node" cx="${mx(NODE.x)}" cy="${my(NODE.y)}" r="15"/>
${rect("date", BOX.date, "z")}${rect("conf", BOX.conf, "z")}${rect("status", BOX.status, "n")}</svg>`;
    const m = mount(ctx, ["tele-1@2x.png", "tele-2@2x.png"], CROP, M, { id: "s05-m", extra: rings });
    return `${ctx.fig(ctx.seg.fig, "CLICK TO INSPECT, DOUBLE-CLICK TO EXPAND")}
${m.html.replace('class="cam"', `class="cam" data-z='${JSON.stringify({ x: zx, y: zy, z: Z })}'`)}
<div class="row" id="s05-r1" style="top:214px"><div class="k">SELECTED</div><div class="v">Electric Telegraph Networks</div></div>
<div class="row" id="s05-r2" style="top:316px"><div class="k">DATE</div><div class="v">1830s to 1840s CE</div></div>
<div class="row" id="s05-r3" style="top:418px"><div class="k">DATE CONFIDENCE</div><div class="v">high</div></div>
<div class="row" id="s05-r4" style="top:540px"><div class="k">NEIGHBORHOOD</div><div class="swap"><div class="v" id="s05-n1"><b>12</b> nodes · 1 hop</div><div class="v" id="s05-n2"><b>51</b> nodes · 2 hops</div></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const W = (w) => k.word(seg, w);
    const cam = $("#s05-m-cam");
    const z = JSON.parse(cam.dataset.z);
    tl.fromTo($("#s05-m"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    k.rise(el.querySelector(".fig"), S + 0.15, { y: 8, dur: 0.5 });
    // click: the node
    k.draw([$("#s05-node")], W("telegraph") - 0.1, 0.45, 0, "power2.out");
    k.rise($("#s05-r1"), W("telegraph"), { y: 10, dur: 0.5 });
    k.rise($("#s05-r4"), W("telegraph") + 0.3, { y: 10, dur: 0.5 });
    // the panel, close: the date and how sure it is
    const zin = W("date,") - 0.6, zout = W("Double-click,") - 0.35;
    tl.fromTo(cam, { x: 0, y: 0, scale: 1 }, { x: 0, y: 0, scale: 1, duration: zin - S, ease: "none" }, S);
    tl.fromTo(cam, { x: 0, y: 0, scale: 1 }, { x: z.x, y: z.y, scale: z.z, duration: 0.9, ease: "power3.inOut", immediateRender: false }, zin);
    k.draw([$("#s05-date")], W("date,") + 0.25, 0.5, 0, "power2.out");
    k.rise($("#s05-r2"), W("date,") + 0.2, { y: 10, dur: 0.5 });
    k.draw([$("#s05-conf")], W("sure") - 0.05, 0.5, 0, "power2.out");
    k.rise($("#s05-r3"), W("sure"), { y: 10, dur: 0.5 });
    // double-click: back out, two hops
    tl.fromTo([$("#s05-date"), $("#s05-conf")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, zout);
    tl.fromTo(cam, { x: z.x, y: z.y, scale: z.z }, { x: 0, y: 0, scale: 1, duration: 1.0, ease: "power3.inOut", immediateRender: false }, zout);
    tl.fromTo($("#s05-m .im1"), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.inOut" }, W("Double-click,") + 0.25);
    const f = W("fifty-one.");
    k.draw([$("#s05-status")], f - 0.3, 0.45, 0, "power2.out");
    tl.fromTo($("#s05-n1"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, f - 0.1);
    k.rise($("#s05-n2"), f - 0.05, { y: 10, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("telegraph") - 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("Double-click,") + 0.2, vol: 0.12 },
      { name: "tick", at: ctx.word("Double-click,") + 0.32, vol: 0.12 },
    ];
  },
};
