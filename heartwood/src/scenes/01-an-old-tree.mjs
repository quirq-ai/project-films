// 01 · An old tree. The live tree, the camera circling it and rings of light running out on
// the beat (orbit.mp4, recorded live on 10 Dec 2026, interface hidden). The HUD counts the
// splats up to 5,933,121 (lod-meta.json, the finest level) as the narrator says "5.9
// million"; on "heartbeat" the frame gives one small lub, dub.

import { clip, CLIP_CSS } from "./_clip.mjs";

const CROP = { x: 0, y: 100, w: 1280, h: 520 };
const M = { x: 200, y: 230, w: 1520 };

export default {
  id: "01",
  css: `${CLIP_CSS}`,
  html(ctx) {
    const c = clip(ctx, { id: "s01", file: "orbit.mp4", CROP, M });
    return `<div class="fig" id="s01-fig"><span>THE TREE</span><i></i><span>LIVE, 10 DEC 2026</span></div>
<div class="cam" id="s01-cam">${c.frame}</div>`;
  },
  extra(ctx) {
    return clip(ctx, { id: "s01", file: "orbit.mp4", CROP, M }).video;
  },
  motion(tl, S, T, k, seg, el) {
    const byId = (i) => document.getElementById(i);
    const cams = [el.querySelector("#s01-cam"), byId("s01-vcam")].filter(Boolean);
    tl.fromTo(cams, { scale: 1.03 }, { scale: 1, duration: T, ease: "power1.out" }, S);
    tl.fromTo(el.querySelector("#s01-frame"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, S);
    tl.fromTo(byId("s01-win"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.02);
    k.fade(el.querySelector("#s01-fig"), S + 0.5, 0.6);
    k.counter(k.word(seg, "5.9") - 0.05, "SPLATS", 5933121, 1.05);
    // a heartbeat: lub, dub
    const hb = k.word(seg, "heartbeat") + 0.05;
    const box = [el.querySelector("#s01-frame"), byId("s01-win")].filter(Boolean);
    tl.fromTo(box, { scale: 1 }, { scale: 1.014, duration: 0.09, ease: "power2.out", immediateRender: false }, hb);
    tl.to(box, { scale: 1, duration: 0.22, ease: "power2.in" }, hb + 0.09);
    tl.to(box, { scale: 1.007, duration: 0.08, ease: "power2.out" }, hb + 0.34);
    tl.to(box, { scale: 1, duration: 0.3, ease: "power2.inOut" }, hb + 0.42);
  },
};
