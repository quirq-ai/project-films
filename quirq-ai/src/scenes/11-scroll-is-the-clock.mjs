// 11 · Scroll is the clock (night). The recorded scroll (/what-is-quirq, LOCAL RUN, 11 Dec
// 2026, assets/captures/what-scroll.mp4, 1600 x 1000 at 30 fps): the hero holds, the page
// scrolls to the problem section (beat 1) and on to the unit section (beat 2). Beside it, the
// fractional beat is read live from the page's own scrollY, sampled in the page while it was
// recorded (beat = scrollY / 1000: the section centres were 500, 1500 and 2500 in a 1000 px
// window, components/scroll-runtime.tsx:78-93). The fourteen channels (choreo-tree.ts:45-60)
// arrive on "fourteen channels"; chroma and burst show the target values the sampler
// (choreography.ts:83-109, smoothstep) takes from the poses either side: hero is BASE (chroma
// 0.5, burst 0.56), consumption 0.015 and 0.19, delivery 0.95 and 0.66
// (choreo-tree.ts:84-150). The glass eases toward those targets (glass-form.tsx:91).

import { clip, CALLOUT_CSS } from "./_kit.mjs";

const VID = { w: 1600, h: 1000 };
const CROP = { x: 0, y: 0, w: 1600, h: 1000 };
const M = { x: 130, y: 214, w: 1040 };
const CH = [["x", "y", "z", "scale", "spin", "tiltX", "tiltZ"], ["chroma", "thickness", "distortion", "aniso", "rough", "ior", "burst"]];

export default {
  id: "11",
  css: CALLOUT_CSS("s11") + `
#s11 .col { position: absolute; left: 1250px; top: 206px; width: 560px; }
#s11 .lab { font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s11 .big { margin-top: 26px; height: 118px; font: var(--display-w) 128px/1 var(--display); color: var(--link); font-variant-numeric: tabular-nums; }
#s11 .trk { position: relative; height: 84px; margin-top: 12px; }
#s11 .trk .base { position: absolute; left: 20px; width: 500px; top: 22px; height: 2px; background: var(--ink2); }
#s11 .trk .tick { position: absolute; top: 13px; width: 2px; height: 20px; margin-left: -1px; background: var(--ink); }
#s11 .trk .pl { position: absolute; top: 40px; transform: translateX(-50%); font: italic var(--serif-w) 25px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s11 .trk .pl em { position: absolute; left: 0; top: 0; font-style: inherit; color: var(--link); opacity: 0; }
#s11 .trk .mk { position: absolute; top: 0; left: 20px; width: 0; height: 0; margin-left: -9px; border-left: 9px solid transparent; border-right: 9px solid transparent; border-top: 14px solid var(--link); }
#s11 .chs { margin-top: 38px; }
#s11 .grid { display: grid; grid-template-columns: 236px 324px; margin-top: 18px; }
#s11 .grid div { position: relative; font: 400 20px/37px "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s11 .grid .on { color: var(--link); }
#s11 .grid .on b { margin-left: 16px; font-weight: 500; color: var(--ink); font-variant-numeric: tabular-nums; }
#s11 .grid .bx { position: absolute; left: -12px; top: 1px; width: 300px; height: 35px; border: 2px solid var(--link); border-radius: 8px; transform-origin: 0 50%; }
`,
  html(ctx) {
    const m = clip(ctx, "what-scroll.mp4", VID, CROP, M, { id: "s11-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const names = [];
    for (let r = 0; r < 7; r++)
      for (let c = 0; c < 2; c++) {
        const n = CH[c][r];
        const on = n === "chroma" || n === "burst";
        names.push(`<div class="${on ? "on" : ""}" id="s11-n-${n}">${n}${on ? `<b id="s11-v-${n}">0.000</b>` : ""}${n === "chroma" ? `<i class="bx" id="s11-bx"></i>` : ""}</div>`);
      }
    const ticks = [0, 1, 2].map((i) => `<i class="tick" style="left:${20 + i * 250}px"></i>`).join("");
    const poses = ["hero", "consumption", "delivery"].map((p, i) => `<span class="pl" id="s11-p${i}" style="left:${20 + i * 250}px">${p}<em id="s11-lit${i}">${p}</em></span>`).join("");
    return `${ctx.fig(8, "/what-is-quirq · LOCAL RUN, 11 DEC 2026 · RECORDED SCROLL")}
${m.frame}
<div class="col" id="s11-col">
  <div class="lab">FRACTIONAL BEAT</div>
  <div class="big" id="s11-beat">0.00</div>
  <div class="trk"><i class="base"></i>${ticks}<i class="mk" id="s11-mk"></i>${poses}</div>
  <div class="chs" id="s11-chs">
    <div class="lab">14 CHANNELS · TARGETS FROM THE POSES</div>
    <div class="grid">${names.join("")}</div>
  </div>
</div>`;
  },
  extra(ctx) {
    const m = clip(ctx, "what-scroll.mp4", VID, CROP, M, { id: "s11-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return m.video;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo([document.getElementById("s11-m"), document.getElementById("s11-m-vw")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    // the page's scrollY while it was recorded: [ms, px, ms, px, ...] from the clip's start
    const SY = [42,0,601,0,642,3,681,8,721,11,761,15,801,18,842,20,881,25,921,31,961,38,1001,42,1042,46,1081,52,1121,56,1161,65,1201,70,1242,76,1281,83,1322,88,1361,94,1401,101,1442,107,1481,116,1521,122,1561,129,1601,134,1642,139,1681,149,1722,155,1761,164,1801,169,1842,174,1881,181,1922,188,1961,198,2001,204,2042,210,2081,218,2122,223,2161,231,2201,238,2242,244,2281,253,2321,259,2361,266,2401,271,2441,278,2481,288,2521,294,2561,303,2602,308,2642,313,2681,322,2721,328,2761,338,2801,344,2842,349,2881,357,2921,362,2961,372,3002,379,3042,385,3081,394,3121,399,3161,407,3201,414,3241,421,3281,430,3321,436,3361,444,3401,449,3442,455,3481,465,3521,472,3562,481,3601,486,3642,492,3681,500,3721,507,3761,517,3801,523,3841,529,3881,537,3921,542,3961,553,4001,559,4042,566,4081,574,4122,580,4161,587,4202,594,4242,601,4281,611,4322,617,4361,625,4401,630,4442,636,4481,647,4522,653,4562,662,4601,668,4642,673,4681,682,4722,689,4762,699,4802,705,4841,711,4881,719,4922,724,4961,734,5001,741,5041,747,5081,756,5121,762,5161,769,5201,776,5241,783,5281,793,5321,799,5361,807,5402,812,5442,818,5481,829,5521,835,5561,844,5602,850,5641,855,5681,864,5721,871,5762,881,5802,887,5842,893,5881,901,5922,906,5961,916,6002,923,6041,929,6081,938,6121,944,6162,951,6201,956,6242,960,6281,966,6321,969,6362,974,6401,977,6442,980,6481,983,6522,986,6562,988,6601,990,6641,992,6681,994,6722,995,6762,996,6800,997,6842,998,6881,998,6922,999,7001,999,7042,1000,7161,1000,7201,1077,7242,1150,7281,1251,7321,1314,7362,1401,7401,1455,7442,1506,7481,1575,7522,1617,7562,1675,7601,1710,7642,1743,7681,1786,7722,1813,7762,1848,7801,1868,7841,1887,7881,1911,7921,1925,7962,1943,8001,1954,8042,1963,8081,1974,8122,1980,8162,1987,8201,1990,8241,1993,8281,1996,8322,1998,8360,1999,8401,2000,10041,2000];
    const scrollAt = (ms) => {
      if (ms <= SY[0]) return SY[1];
      for (let i = 2; i < SY.length; i += 2) {
        if (ms <= SY[i]) {
          const t0 = SY[i - 2], y0 = SY[i - 1], t1 = SY[i], y1 = SY[i + 1];
          return y0 + ((y1 - y0) * (ms - t0)) / (t1 - t0);
        }
      }
      return SY[SY.length - 1];
    };
    // target values of the two channels shown, per pose (hero, consumption, delivery)
    const POSE = [{ chroma: 0.5, burst: 0.56 }, { chroma: 0.015, burst: 0.19 }, { chroma: 0.95, burst: 0.66 }];
    const smooth = (t) => t * t * (3 - 2 * t);
    const beatEl = $("#s11-beat"), mk = $("#s11-mk"), vc = $("#s11-v-chroma"), vb = $("#s11-v-burst");
    const render = (vt) => {
      const beat = Math.min(2, Math.max(0, scrollAt(vt * 1000) / 1000));
      const i = Math.min(Math.floor(beat), 1);
      const t = smooth(beat - i);
      const a = POSE[i], b = POSE[i + 1];
      beatEl.textContent = beat.toFixed(2);
      mk.style.left = (20 + beat * 250).toFixed(1) + "px";
      vc.textContent = (a.chroma + (b.chroma - a.chroma) * t).toFixed(3);
      vb.textContent = (a.burst + (b.burst - a.burst) * t).toFixed(3);
    };
    render(0);
    const o = { t: 0 };
    tl.fromTo(o, { t: 0 }, { t: T, duration: T, ease: "none", onUpdate: () => render(o.t) }, S);
    k.rise($("#s11-col"), S + 0.2, { y: 14, dur: 0.6 });
    // the channel list arrives on "fourteen channels"
    const ch = k.word(seg, "fourteen") - 0.1;
    tl.fromTo($("#s11-chs"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, ch);
    tl.fromTo(Array.from(el.querySelectorAll("#s11-chs .grid div")), { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out", stagger: 0.045 }, ch + 0.1);
    // the chroma row is boxed as the light drains, and the pose names light up as the glass reaches them
    k.strike($("#s11-bx"), k.word(seg, "drains") - 0.15, 0.5);
    k.fade($("#s11-lit1"), S + 6.5, 0.4);
    tl.fromTo($("#s11-lit1"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, S + 7.5);
    k.fade($("#s11-lit2"), S + 8.1, 0.4);
  },
};
