// 07 · Fields. One paused state of the live app (10 Dec 2026, Around a cylinder at its
// defaults, paused at t* 30.02), seen through the app's own field tabs: Dye, then Velocity,
// Pressure and Vorticity on their words, each the real screen with its own legend. The list
// at right repeats each legend's title and range (speed 0 to 0.89, relative pressure ±0.24,
// vorticity ±28.79, read off the screens). On "probe" the probe's crosshair at (1.10, 0.50) is
// ringed and the real probe panel rises with its readings (speed 0.445, u 0.323, v −0.307,
// p −0.110, ω −4.497; page.tsx:93, fluid.ts:177).

import { still, halo, CALLOUT_CSS, PAGE } from "./_kit.mjs";

const TCROP = { x: 341, y: 210, w: 272, h: 34 };
const TM = { x: 110, y: 214, w: 354 };
const DCROP = { x: 322, y: 352, w: 930, h: 520 };
const DM = { x: 110, y: 290, w: 1040 };
const PCROP = { x: 1284, y: 268, w: 270, h: 344 };
const PM = { x: 1250, y: 300, w: 400 };
const VIEWS = ["fields-dye@2x.png", "fields-vel@2x.png", "fields-pres@2x.png", "fields-vort@2x.png"];

export default {
  id: "07",
  css: CALLOUT_CSS("s07") + `
#s07 .fv { opacity: 0; }
#s07 .li span i { font-style: normal; }
`,
  html(ctx) {
    const t = still(ctx, VIEWS[0], PAGE, TCROP, TM, { id: "s07-tabs", layers: VIEWS.slice(1).map((f, i) => [f, `fv v${i + 1}`]) });
    const d = still(ctx, VIEWS[0], PAGE, DCROP, DM, { id: "s07-dom", layers: VIEWS.slice(1).map((f, i) => [f, `fv v${i + 1}`]) });
    const p = still(ctx, VIEWS[3], PAGE, PCROP, PM, { id: "s07-probe" });
    const ring = { x: d.X(862), y: d.Y(597) };
    const box = [p.X(1296), p.Y(394), p.X(1416), p.Y(432)];
    const items = ["velocity: speed, 0 to 0.89", "pressure: relative, ±0.24", "vorticity: the local spin"];
    return `${ctx.fig(ctx.seg.fig, "FIELDS · ONE PAUSED STATE, FOUR VIEWS")}
${t.html}
${d.html}
${p.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${halo("s07-c1", "circle", `cx="${ring.x}" cy="${ring.y}" r="30"`)}
  ${halo("s07-c2", "path", `d="M${ring.x + 34} ${ring.y - 6}L${PM.x - 26} ${p.Y(412)}"`)}
  ${halo("s07-c3", "rect", `x="${box[0]}" y="${box[1]}" width="${box[2] - box[0]}" height="${box[3] - box[1]}" rx="8"`)}
</svg>
<div id="s07-list">
${items.map((x, i) => `<div class="li" id="s07-i${i + 1}" style="left:${PM.x - 10}px;top:${330 + i * 74}px"><b>${i + 1}</b><span>${x}</span></div>`).join("\n")}
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const tv = el.querySelectorAll("#s07-tabs .fv"), dv = el.querySelectorAll("#s07-dom .fv");
    const v = (scope, n) => (scope === "s07-tabs" ? tv : dv)[n - 1];
    k.rise([$("s07-tabs"), $("s07-dom")], S + 0.03, { y: 18, dur: 0.65, stagger: 0.1 });
    ["velocity", "pressure", "vorticity"].forEach((w, i) => {
      const t = k.word(seg, w) - 0.15;
      tl.fromTo([v("s07-tabs", i + 1), v("s07-dom", i + 1)], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, t);
      k.rise($(`s07-i${i + 1}`), t + 0.1, { y: 10, dur: 0.45 });
      if (i > 0) tl.fromTo($(`s07-i${i}`), { opacity: 1 }, { opacity: 0.45, duration: 0.3, ease: "none", immediateRender: false }, t + 0.1);
    });
    // "probe": the crosshair, then the panel with its readings
    const tp = k.word(seg, "probe") - 0.25;
    tl.fromTo($("s07-list"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, tp - 0.1);
    k.draw([$("s07-c1-h"), $("s07-c1")], tp, 0.4, 0, "power2.out");
    tl.fromTo($("s07-probe"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, tp + 0.15);
    k.draw([$("s07-c2-h"), $("s07-c2")], tp + 0.35, 0.4, 0, "power2.out");
    k.draw([$("s07-c3-h"), $("s07-c3")], k.word(seg, "read") - 0.1, 0.45, 0, "power2.inOut");
  },
  sfx(ctx) {
    return ["velocity", "pressure", "vorticity"].map((w) => ({ name: "tick", at: ctx.word(w) - 0.12, vol: 0.12 }));
  },
};
