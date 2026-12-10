// 07 · Click a globe. A real recording of the live site (10 Dec 2026, 1600x1000 at 1.5x, no
// sign-in): the Products globe is clicked at (1298, 653) 2.30 s in; the orbit turns it to
// the front and its panel slides in. The clip starts 1.64 s in, so the tap lands on "Click a globe".
// Once the panel has settled the camera pushes in on it (inside the clip's own wrapper);
// the title is boxed on "Products" and the panel's own intro is underlined as the narrator
// says it: "Coworker is the workspace", "Swarm is the platform" (js/content.js). The HUD
// shows the panel's count, 03 items.

import { clip, overlay, two, CALLOUT_CSS } from "./_kit.mjs";

const VID = { w: 2400, h: 1500 };
const CROP = { x: 0, y: 90, w: 2400, h: 1320 };
const M = { x: 356, y: 216, w: 1207 };
const FROM = 1.64;
const CLICK = 2.3; // into the recording
const TAP = [1298, 653]; // page px
const PUSH = { s: 2.255, x: -1513.3, y: 85.5 }; // the panel's top fills the mount
// page px, measured on the settled panel (tools/geom.mjs)
const TITLE = [925, 88, 1060, 132];
const COWORKER = [1091, 185, 1272, 202];
const SWARM = [1280, 185, 1424, 202];

export default {
  id: "07",
  css: CALLOUT_CSS("s07"),
  html(ctx) {
    const m = clip(ctx, "click-hd.mp4", VID, CROP, M, { id: "s07-m", start: ctx.seg.start, dur: ctx.seg.dur, from: FROM });
    return `${ctx.fig(6, "CLICKING A GLOBE · LIVE, 10 DEC 2026")}
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "click-hd.mp4", VID, CROP, M, { id: "s07-m", start: ctx.seg.start, dur: ctx.seg.dur, from: FROM });
    // page px to screen px, before and after the push
    const local = (px, py) => [(px * 1.5 - CROP.x) * m.s, (py * 1.5 - CROP.y) * m.s];
    const at = (px, py) => { const [x, y] = local(px, py); return [+(M.x + x).toFixed(1), +(M.y + y).toFixed(1)]; };
    const pushed = (px, py) => { const [x, y] = local(px, py); return [+(M.x + PUSH.x + x * PUSH.s).toFixed(1), +(M.y + PUSH.y + y * PUSH.s).toFixed(1)]; };
    const [tx, ty] = at(...TAP);
    const box = (r, p) => { const [x0, y0] = pushed(r[0], r[1]), [x1, y1] = pushed(r[2], r[3]); return `x="${x0 - p}" y="${y0 - p}" width="${(x1 - x0 + 2 * p).toFixed(1)}" height="${(y1 - y0 + 2 * p).toFixed(1)}" rx="10"`; };
    const under = (r) => { const [x0] = pushed(r[0], r[3]), [x1, y1] = pushed(r[2], r[3]); return `d="M${x0} ${(y1 + 7).toFixed(1)}H${x1}"`; };
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
${two("circle", `cx="${tx}" cy="${ty}" r="26"`, "s07-tap")}
${two("rect", box(TITLE, 12), "s07-title")}
${two("path", under(COWORKER), "s07-u1")}
${two("path", under(SWARM), "s07-u2")}
</svg>`;
    return `${m.video}\n${overlay("s07-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const pair = (id) => [$(id + "-h"), $(id)];
    tl.fromTo([$("s07-m"), $("s07-m-vw")], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S);
    // the tap, in step with the recording
    const tap = S + 2.3 - 1.64;
    // the ring lands just before the click and is gone before the panel slides in (0.2 s on)
    k.draw(pair("s07-tap"), tap - 0.32, 0.25, 0, "power2.out");
    tl.fromTo(pair("s07-tap"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.45, duration: 0.3, ease: "power2.out", immediateRender: false }, tap);
    tl.fromTo(pair("s07-tap"), { opacity: 1 }, { opacity: 0, duration: 0.24, ease: "none", immediateRender: false }, tap + 0.02);
    // push in on the settled panel
    const p = k.word(seg, "Products") - 1.0;
    tl.fromTo($("s07-m-vcam"), { scale: 1, x: 0, y: 0 }, { scale: 2.255, x: -1513.3, y: 85.5, duration: 0.85, ease: "power2.inOut" }, p);
    k.draw(pair("s07-title"), k.word(seg, "Products") - 0.05, 0.55, 0, "power2.out");
    k.counter(k.word(seg, "Products"), "ITEMS", 3, 0.6);
    k.draw(pair("s07-u1"), k.word(seg, "Coworker") - 0.05, 0.9, 0, "power2.out");
    k.draw(pair("s07-u2"), k.word(seg, "Swarm") - 0.05, 0.8, 0, "power2.out");
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.seg.start + 2.3 - 1.64 - 0.02, vol: 0.2 }];
  },
};
