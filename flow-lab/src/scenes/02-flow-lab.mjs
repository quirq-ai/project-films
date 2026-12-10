// 02 · Flow Lab (the promise). The name and the promise beside the whole live app (10 Dec
// 2026, Around a cylinder at its defaults, Dye view, t* 29.92; the crop starts below the
// page heading, which joins Navier and Stokes with an en dash). Numbered boxes land on the
// words and a list keeps them: the app's own equation strip on "Navier-Stokes"
// (app/page.tsx:14 to :20), the live simulation on "watch", the stir hint on "stir", the
// viscosity and inlet speed sliders on "tune".

import { still, badge, CALLOUT_CSS, PAGE } from "./_kit.mjs";

const CROP = { x: 45, y: 198, w: 1510, h: 1047 };
const M = { x: 820, y: 205, w: 960 };

export default {
  id: "02",
  css: CALLOUT_CSS("s02") + `
#s02 .name { position: absolute; left: 112px; top: 226px; font: var(--display-w) 136px/1 var(--display); color: var(--ink); letter-spacing: -0.01em; white-space: nowrap; }
#s02 .promise { position: absolute; left: 120px; top: 400px; width: 640px; font: italic var(--serif-w) 38px/1.3 var(--serif); color: var(--ink2); }
#s02 .rule { position: absolute; left: 120px; top: 522px; width: 560px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
`,
  html(ctx) {
    const m = still(ctx, "app-dye@2x.png", PAGE, CROP, M, { id: "s02-m" });
    const { X, Y } = m;
    const box = (n, x0, y0, x1, y1) => {
      const r = [X(x0), Y(y0), X(x1), Y(y1)];
      return `<rect pathLength="100" class="ch" id="s02-c${n}-h" x="${r[0]}" y="${r[1]}" width="${r[2] - r[0]}" height="${r[3] - r[1]}" rx="8"/><rect pathLength="100" class="cp" id="s02-c${n}" x="${r[0]}" y="${r[1]}" width="${r[2] - r[0]}" height="${r[3] - r[1]}" rx="8"/>${badge(`s02-b${n}`, n, r[0], r[1])}`;
    };
    const ux0 = X(343), ux1 = X(514), uy = Y(926);
    const items = ["the equation it shows, term by term", "watch: the live simulation", "stir: drag across the fluid", "tune: viscosity and inlet speed"];
    return `${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${box(1, 508, 1083, 1080, 1170)}
  ${box(2, 352, 365, 1232, 828)}
  <path pathLength="100" class="ch" id="s02-c3-h" d="M${ux0} ${uy}L${ux1} ${uy}"/><path pathLength="100" class="cp" id="s02-c3" d="M${ux0} ${uy}L${ux1} ${uy}"/>${badge("s02-b3", 3, ux0 - 22, uy - 8)}
  ${box(4, 54, 648, 293, 814)}
</svg>
<div class="name" id="s02-name">Flow Lab</div>
<div class="promise" id="s02-promise">An interactive Navier-Stokes fluid simulation.</div>
<div class="rule" id="s02-rule"></div>
${items.map((t, i) => `<div class="li" id="s02-i${i + 1}" style="left:120px;top:${566 + i * 66}px"><b>${i + 1}</b><span>${t}</span></div>`).join("\n")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s02-m"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.02);
    const tf = k.word(seg, "Flow") - 0.2;
    tl.fromTo($("s02-name"), { opacity: 0, y: 30, clipPath: "inset(0 0 100% 0)" }, { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "power3.out" }, tf);
    k.rise($("s02-promise"), tf + 0.6, { y: 14, dur: 0.6 });
    k.strike($("s02-rule"), tf + 0.8, 0.8);
    const beats = [["Navier-Stokes", 1], ["watch", 2], ["stir", 3], ["tune", 4]];
    for (const [w, n] of beats) {
      const t = k.word(seg, w) - 0.12;
      k.draw([$(`s02-c${n}-h`), $(`s02-c${n}`)], t, n === 3 ? 0.35 : 0.55, 0, "power2.inOut");
      tl.fromTo($(`s02-b${n}`), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, t + 0.25);
      k.rise($(`s02-i${n}`), t + 0.15, { y: 10, dur: 0.45 });
    }
  },
};
