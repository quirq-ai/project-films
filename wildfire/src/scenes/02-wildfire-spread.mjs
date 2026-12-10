// 02 · Wildfire Spread (the name and the promise). The cut crosses from the hook's last
// frame to the same frame as a still (hook frame 600, Day 2 00:00), which settles back into a
// ghost. The name draws its outline on "Wildfire" and fills; the promise sets on
// "fire-behaviour"; on "hour by hour" four real frames of the same run rise in a row, each
// with its clock and its "Area burned" (16:00 332 ac, 18:00 671, 20:00 1,005, 00:00 2,248).

import { mount } from "./_kit.mjs";

const CROP = { x: 100, y: 82, w: 1000, h: 580 }; // the hook's own crop and mount
const M = { x: 110, y: 212, w: 1120 };
const TH = [["t-0120.jpg", "16:00", "332 AC"], ["t-0240.jpg", "18:00", "671 AC"], ["t-0360.jpg", "20:00", "1,005 AC"], ["t-0600.jpg", "00:00", "2,248 AC"]];
const TW = 340, TG = 40, TX = Math.round((1920 - (4 * TW + 3 * TG)) / 2), TY = 650, THh = Math.round((TW * 580) / 1000);

export default {
  id: "02",
  css: `
#s02 .ghost { position: absolute; inset: 0; }
#s02 .wm { position: absolute; left: 0; right: 0; top: 236px; height: 220px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 184px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .dek { position: absolute; left: 0; right: 0; top: 486px; text-align: center; font: italic var(--serif-w) 44px/1.2 var(--serif); color: var(--ink2); }
#s02 .th { position: absolute; top: ${TY}px; width: ${TW}px; height: ${THh}px; }
#s02 .th .mount { position: absolute; left: 0; top: 0; width: ${TW}px; height: ${THh}px; }
#s02 .th img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
#s02 .th .tl { position: absolute; left: 0; right: 0; top: -40px; display: flex; justify-content: space-between; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s02 .th .tl b { font-weight: 600; color: var(--ink); }
`,
  html(ctx) {
    const g = mount(ctx, "h-0600@2x.jpg", CROP, M, { id: "s02-g" });
    const th = TH.map(([f, t, a], i) => `<div class="th" id="s02-t${i + 1}" style="left:${TX + i * (TW + TG)}px"><div class="tl"><b>${t}</b><span>${a}</span></div><div class="mount"><div class="shot"><img src="${ctx.capture(f)}" alt=""></div></div></div>`).join("\n");
    return `<div class="ghost" id="s02-ghost">${g.html}</div>
<div class="wm" id="s02-wm"><svg viewBox="0 0 1920 220"><text x="960" y="170" text-anchor="middle">Wildfire Spread</text></svg></div>
<div class="dek" id="s02-dek">A fire-behaviour model that maps a fire's spread, hour by hour.</div>
${th}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the hook's last frame, held, then settling back into a ghost
    tl.fromTo($("#s02-ghost"), { opacity: 1, scale: 1, transformOrigin: "35% 50%" }, { opacity: 0.1, scale: 1.05, duration: 1.4, ease: "power2.inOut" }, S + 0.05);
    tl.fromTo($("#s02-ghost"), { scale: 1.05 }, { scale: 1.08, duration: Math.max(0.2, T - 1.45), ease: "none", immediateRender: false }, S + 1.45);
    // the name: outline on "Wildfire", then the fill
    const w = k.word(seg, "Wildfire");
    const text = $("#s02-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, w - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, w + 0.6);
    tl.fromTo($("#s02-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, w - 0.35);
    // the promise
    k.rise($("#s02-dek"), k.word(seg, "fire-behaviour") - 0.15, { y: 14, dur: 0.8 });
    // hour by hour: four real frames of the same run
    const h = k.word(seg, "hour") - 0.12;
    [1, 2, 3, 4].forEach((n, i) => k.rise($(`#s02-t${n}`), h + i * 0.2, { y: 18, dur: 0.55 }));
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("Wildfire") - 0.3, vol: 0.14 }, { name: "tick", at: ctx.word("hour") - 0.05, vol: 0.14 }];
  },
};
