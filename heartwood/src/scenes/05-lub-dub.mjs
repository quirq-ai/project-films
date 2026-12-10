// 05 · Lub, dub. The live tree in the Heart mood (64 bpm), camera still, UI hidden: rings of
// light run out from the foot of the trunk on every beat. The foot of the trunk is ringed on
// "trunk"; the two ring strengths (main.js onMusic: kick 0.95 x 1, dub 0.5 x 0.62) draw as
// bars on "lub" and "dub".

import { clip, CLIP_CSS } from "./_clip.mjs";

const CROP = { x: 0, y: 40, w: 1280, h: 720 };
const M = { x: 130, y: 222, w: 1150 };
const HEART = [640, 489]; // the foot of the trunk, in capture pixels

export default {
  id: "05",
  css: `${CLIP_CSS}
#s05 .cap { left: 1352px; top: 236px; bottom: auto; width: 440px; }
#s05 .lab { left: 1352px; top: 600px; }
#s05 .bars { position: absolute; left: 1352px; top: 690px; width: 440px; }
#s05 .bars .hd { font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); margin-bottom: 18px; }
#s05 .bar { display: flex; align-items: center; gap: 16px; height: 40px; }
#s05 .bar b { width: 64px; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); }
#s05 .bar i { display: block; height: 14px; background: var(--link); transform-origin: 0 50%; }
#s05 .bar span { font: 400 20px/1 "JetBrains Mono", monospace; color: var(--ink2); }
`,
  html(ctx) {
    const c = clip(ctx, { id: "s05", file: "rings.mp4", CROP, M });
    return `${ctx.fig(2, "LUB, DUB · LIVE, 10 DEC 2026")}
<div class="cam" id="s05-cam">
  ${c.frame}
  ${ctx.cap("s05c", { big: "64", unit: "BPM", title: "Lub, dub", line: "A resting heart, in the Heart mood." })}
  <div class="callout-label lab" id="s05-lab">from the foot of the trunk</div>
  <div class="bars" id="s05-bars">
    <div class="hd">RING STRENGTH</div>
    <div class="bar" id="s05-lub"><b>LUB</b><i style="width:${Math.round(0.95 * 300)}px"></i><span>0.95</span></div>
    <div class="bar" id="s05-dub"><b>DUB</b><i style="width:${Math.round(0.31 * 300)}px"></i><span>0.31</span></div>
  </div>
</div>`;
  },
  extra(ctx) {
    const c = clip(ctx, { id: "s05", file: "rings.mp4", CROP, M });
    const [hx, hy] = [c.X(HEART[0]), c.Y(HEART[1])];
    const rx = Math.round(48 * c.s), ry = Math.round(16 * c.s);
    const lead = `M${hx + rx + 4} ${hy}L1336 ${hy}`;
    return `${c.video}
${c.over(`<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <g class="halo"><ellipse pathLength="100" id="s05-h1" cx="${hx}" cy="${hy}" rx="${rx}" ry="${ry}"/><path pathLength="100" id="s05-h2" d="${lead}"/></g>
  <ellipse pathLength="100" id="s05-c1" cx="${hx}" cy="${hy}" rx="${rx}" ry="${ry}"/><path pathLength="100" id="s05-l1" d="${lead}"/>
</svg>`)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const byId = (i) => document.getElementById(i);
    const cams = [$("#s05-cam"), byId("s05-vcam"), byId("s05-ocam")].filter(Boolean);
    tl.fromTo(cams, { scale: 1.035, y: 14 }, { scale: 1, y: 0, duration: 1.1, ease: "expo.out" }, S);
    tl.fromTo(cams, { scale: 1 }, { scale: 1.012, duration: T - 1.1, ease: "none", immediateRender: false }, S + 1.1);
    tl.fromTo($("#s05-frame"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S);
    tl.fromTo(byId("s05-win"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, S + 0.02);
    k.capBlock("s05c", S + 0.25);
    const tTrunk = k.word(seg, "trunk") - 0.2;
    k.draw([byId("s05-h1"), byId("s05-c1")], tTrunk, 0.55, 0, "power2.inOut");
    k.draw([byId("s05-h2"), byId("s05-l1")], tTrunk + 0.3, 0.45, 0, "power2.out");
    k.rise($("#s05-lab"), tTrunk + 0.55, { y: 10, dur: 0.5 });
    k.fade($("#s05-bars .hd"), k.word(seg, "strong") - 0.2, 0.4);
    for (const [w, id] of [["lub", "#s05-lub"], ["dub", "#s05-dub"]]) {
      const t = k.word(seg, w) - 0.12;
      tl.fromTo($(`${id} b`), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, t);
      tl.fromTo($(`${id} i`), { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power3.out" }, t);
      tl.fromTo($(`${id} span`), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, t + 0.3);
    }
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("lub") - 0.1, vol: 0.2 },
      { name: "tick", at: ctx.word("dub") - 0.1, vol: 0.14 },
    ];
  },
};
